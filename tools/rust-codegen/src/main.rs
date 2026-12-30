use std::{
    env, fs,
    path::PathBuf,
    time::{SystemTime, UNIX_EPOCH},
};

use anyhow::{Context, Result, bail, ensure};
use spargen::{Build, CargoIntegration, Code, Diagnostic, Outcome, Report, Severity, Spec};

mod events;
mod file_upload;
mod idempotency;
mod layout;
mod share_models;

const SPEC_PATH: &str = "openapi/sdk.json";

fn repository_root() -> PathBuf {
    PathBuf::from(env!("CARGO_MANIFEST_DIR"))
        .join("../..")
        .canonicalize()
        .expect("repository root must exist")
}

fn generation_spec() -> Spec {
    Spec::new(SPEC_PATH)
        .uuid(false)
        .time(true)
        .error_body_cap(64 * 1024)
        .batch_cap(10_000)
        .carve(false)
        .named_path_params(true)
}

fn generation_build(output_path: &str) -> Build {
    generation_spec()
        .build(output_path)
        // This is an explicit one-shot generator, not a Cargo build script.
        .cargo(CargoIntegration::Off)
}

/// Accept the warnings for keywords the service enforces and the client leaves to it: validation
/// keywords (`W001`) and schema defaults (`W005`). Spargen applies no `default`, scalar or not,
/// so an absent field is not sent and the service applies its own default.
fn accepted_diagnostic(diagnostic: &Diagnostic) -> bool {
    diagnostic.severity == Severity::Warning
        && matches!(
            diagnostic.code,
            Code::ValidationKeywordIgnored | Code::SchemaDefaultNotApplied
        )
}

fn validate_report(report: &Report, expected: Outcome) -> Result<()> {
    let unexpected = report
        .diagnostics
        .iter()
        .filter(|diagnostic| !accepted_diagnostic(diagnostic))
        .map(|diagnostic| {
            format!(
                "{} at {}: {}",
                diagnostic.code.as_str(),
                diagnostic.pointer,
                diagnostic.message
            )
        })
        .collect::<Vec<_>>();
    ensure!(
        unexpected.is_empty(),
        "Spargen emitted diagnostics outside the audited allowlist:\n{}",
        unexpected.join("\n")
    );

    ensure!(
        report.outcome == expected,
        "unexpected Spargen outcome: expected {expected:?}, got {:?}",
        report.outcome
    );
    Ok(())
}

/// A directory this run creates under the system temporary directory and
/// removes when dropped. The name carries the process id and the time, and
/// `fs::create_dir` fails on any existing entry, symlinks included, so the
/// directory is new and belongs to this run.
struct Scratch(PathBuf);

impl Scratch {
    fn new() -> Result<Self> {
        let nanos = SystemTime::now().duration_since(UNIX_EPOCH)?.as_nanos();
        let directory = env::temp_dir().join(format!(
            "photon-rust-codegen-{}-{nanos}",
            std::process::id()
        ));
        fs::create_dir(&directory)
            .with_context(|| format!("failed to create {}", directory.display()))?;
        Ok(Self(directory))
    }
}

impl Drop for Scratch {
    fn drop(&mut self) {
        let _ = fs::remove_dir_all(&self.0);
    }
}

/// A scratch directory holding the `openapi/sdk.json` Spargen reads: the SDK
/// input with each file upload's Content-Type header parameter restored
/// (`file_upload::restore_content_type`). Spargen runs from this directory, so
/// the spec path it records in the generated header stays `openapi/sdk.json`,
/// and writes its output there too.
struct SpargenInput {
    scratch: Scratch,
    uploads: Vec<String>,
    idempotent_ops: Vec<String>,
}

impl SpargenInput {
    fn prepare(source: &std::path::Path) -> Result<Self> {
        let mut document: serde_json::Value = serde_json::from_str(
            &fs::read_to_string(source).with_context(|| format!("read {}", source.display()))?,
        )
        .context("the SDK input is not JSON")?;
        let idempotent_ops = idempotency::operations(&document)?;
        let uploads = file_upload::restore_content_type(&mut document)?;
        let input = Self {
            scratch: Scratch::new()?,
            uploads,
            idempotent_ops,
        };
        let spec = input.scratch.0.join(SPEC_PATH);
        fs::create_dir(spec.parent().context("the spec path has a directory")?)?;
        fs::write(&spec, serde_json::to_vec(&document)?)
            .context("failed to write Spargen's input")?;
        Ok(input)
    }

    /// Run `spargen` from the scratch directory, then return to the current one.
    fn run<T>(&self, spargen: impl FnOnce() -> T) -> Result<T> {
        let previous = env::current_dir()?;
        env::set_current_dir(&self.scratch.0).context("failed to enter Spargen's input")?;
        let result = spargen();
        env::set_current_dir(previous)?;
        Ok(result)
    }
}

/// Spargen suppresses `unexpected_cfgs` because it cannot know whether the crate
/// declares its `blocking` feature. packages/rust/Cargo.toml declares it, so
/// remove the suppression: an undeclared or misspelled feature then warns (and
/// fails Clippy's `-D warnings`) instead of silently compiling the code out.
fn remove_unexpected_cfgs_allowance(source: &str) -> Result<String> {
    let mut removed = 0;
    let output = source
        .split_inclusive('\n')
        .map(|line| {
            let trimmed = line.trim_start();
            if !trimmed.starts_with("#[allow(") || !trimmed.contains("unexpected_cfgs") {
                return line.to_owned();
            }
            removed += 1;
            line.replacen("unexpected_cfgs, ", "", 1)
                .replacen(", unexpected_cfgs", "", 1)
        })
        .collect::<String>();
    ensure!(
        removed > 0 && !output.contains("unexpected_cfgs"),
        "expected Spargen's unexpected_cfgs allowances in a supported form"
    );
    Ok(output)
}

const BACKEND_ACCESSOR: &str = "            pub fn backend(&self) -> &Arc<dyn HttpBackend> {
                &self.backend
            }
";

/// Spargen's `ClientCore` can read its backend but not replace it.
/// `Client::with_request_options` (packages/rust/src/lib.rs) derives a client
/// whose backend adds per-call headers, so give the core a setter beside the
/// accessor.
fn add_backend_setter(source: &str) -> Result<String> {
    ensure!(
        source.matches(BACKEND_ACCESSOR).count() == 1,
        "expected one ClientCore::backend accessor in Spargen's output"
    );
    Ok(source.replacen(
        BACKEND_ACCESSOR,
        &format!(
            "{BACKEND_ACCESSOR}            /// Replace the transport backend, keeping the base URL, configuration and credentials.
            pub fn set_backend(&mut self, backend: Arc<dyn HttpBackend>) {{
                self.backend = backend;
            }}
"
        ),
        1,
    ))
}

const CLIENT_ASSEMBLE: &str = "            fn assemble(
                http: reqwest::Client,
                backend: Arc<dyn HttpBackend>,
                base_url: &str,
            ) -> Result<Self, Error<Infallible>> {
                let base_url = Url::parse(base_url)";

fn wrap_assemble_backend(source: &str) -> Result<String> {
    ensure!(
        source.matches(CLIENT_ASSEMBLE).count() == 1,
        "expected one ClientCore::assemble in Spargen's output"
    );
    Ok(source.replacen(
        CLIENT_ASSEMBLE,
        "            fn assemble(
                http: reqwest::Client,
                backend: Arc<dyn HttpBackend>,
                base_url: &str,
            ) -> Result<Self, Error<Infallible>> {
                let backend = crate::client::wrap_idempotent_fallback(backend);
                let base_url = Url::parse(base_url)",
        1,
    ))
}

/// Generate the Rust client and post-process it in the scratch directory, and
/// return its source. Nothing is written to the committed client here, so a
/// step that fails leaves it unchanged.
fn generate(spec: &std::path::Path) -> Result<(Report, String, String)> {
    let input = SpargenInput::prepare(spec)?;
    let output = input.scratch.0.join("generated.rs");
    let output_path = output
        .to_str()
        .context("the scratch Rust output path is not valid UTF-8")?;
    let report = input.run(|| spargen::generate(&generation_build(output_path)))?;
    validate_report(&report, Outcome::Generated)?;
    // Compile each structurally equivalent model once; request models keep
    // their distinct types.
    let (source, stats) = share_models::share(&fs::read_to_string(&output)?)?;
    let native_constructor = "Self::with_client(reqwest::Client::new(), base_url)";
    ensure!(
        source.matches(native_constructor).count() == 2,
        "expected Spargen's two SDK-owned client constructors"
    );
    let source = source.replace(
        native_constructor,
        "Self::with_client(photon_sdk_core::__sdk::build_default_client(reqwest::Client::builder()).map_err(photon_sdk_core::Error::request_construction)?, base_url).map(photon_sdk_core::__sdk::SdkDefaultClient::with_sdk_user_agent)",
    );
    let source = file_upload::rewrite(&source, &input.uploads)?;
    let source = idempotency::rewrite(&source, &input.idempotent_ops)?;
    let source = wrap_assemble_backend(&source)?;
    let source = remove_unexpected_cfgs_allowance(&add_backend_setter(&source)?)?;
    println!(
        "shared {} of {} Rust model definitions in {} passes; kept {} request models distinct; shared {} of {} header definitions",
        stats.shared,
        stats.models,
        stats.passes,
        stats.request_types,
        stats.shared_headers,
        stats.headers
    );
    let (dated, runtime) = layout::split_runtime(&source)?;
    Ok((report, dated, runtime))
}

fn main() -> Result<()> {
    let check_only = match env::args().skip(1).collect::<Vec<_>>().as_slice() {
        [] => false,
        [argument] if argument == "--check" => true,
        _ => bail!("usage: photon-rust-codegen [--check]"),
    };

    env::set_current_dir(repository_root()).context("failed to enter repository root")?;
    let (date, directory) = layout::dated_output()?;
    let input = PathBuf::from(
        env::var_os("PHOTON_SDK_INPUT_DIR")
            .context("Rust generation requires PHOTON_SDK_INPUT_DIR")?,
    );
    ensure!(input.is_absolute(), "PHOTON_SDK_INPUT_DIR must be absolute");
    let runtime_path = PathBuf::from(
        env::var_os("PHOTON_RUST_RUNTIME")
            .context("Rust generation requires PHOTON_RUST_RUNTIME")?,
    );
    let (report, source, runtime) = generate(&input.join("sdk.json"))?;
    let (source, mut module) = layout::dated_client(source, &date)?;
    if !check_only {
        fs::create_dir_all(&directory)?;
    }
    if let Some(event_spec) = env::var_os("PHOTON_SDK_EVENT_SPEC").filter(|value| !value.is_empty())
    {
        events::write_models(&PathBuf::from(event_spec), &directory, check_only)?;
        module.push_str(
            "\n#[cfg(feature = \"event-models\")]\ninclude!(\"event_models.generated.rs\");\n\
            #[cfg(feature = \"event-models\")]\ninclude!(\"events.generated.rs\");\n",
        );
    }
    layout::write_or_check(&directory.join("generated.rs"), &source, check_only)?;
    layout::write_or_check(&directory.join("mod.rs"), &module, check_only)?;
    layout::merge_runtime(&runtime_path, &runtime)?;

    let accepted = |code| {
        report
            .diagnostics
            .iter()
            .filter(|diagnostic| diagnostic.code == code)
            .count()
    };
    let action = if check_only { "checked" } else { "generated" };
    println!(
        "{action} {} with {} accepted validation warnings and {} accepted default warnings",
        directory.display(),
        accepted(Code::ValidationKeywordIgnored),
        accepted(Code::SchemaDefaultNotApplied)
    );
    Ok(())
}

#[cfg(test)]
mod tests {
    use std::{
        collections::{BTreeMap, BTreeSet},
        fs,
    };

    use serde_json::Value;
    use spargen::{JsonPointer, Severity};
    use syn::{ImplItem, Item, Type};

    use super::*;

    const HTTP_METHODS: &[&str] = &[
        "get", "put", "post", "delete", "patch", "options", "head", "trace",
    ];

    fn diagnostic(code: Code, pointer: &str) -> Diagnostic {
        Diagnostic {
            code,
            severity: Severity::Warning,
            pointer: JsonPointer::from(pointer),
            span: None,
            message: code.title().to_owned(),
            remedy: None,
            interpretation: None,
        }
    }

    fn generated_syntax() -> syn::File {
        let source = fs::read_to_string(generated_path()).expect("generated Rust must exist");
        syn::parse_file(&source).expect("generated Rust must parse")
    }

    pub(crate) fn generated_path() -> PathBuf {
        let root = repository_root();
        let sdk: Value =
            serde_json::from_reader(fs::File::open(root.join(SPEC_PATH)).unwrap()).unwrap();
        let date = sdk["info"]["version"].as_str().unwrap().replace('-', "_");
        root.join(format!("packages/rust/src/v{date}/generated.rs"))
    }

    fn type_name(item: &syn::ItemImpl) -> Option<&syn::Ident> {
        let Type::Path(path) = item.self_ty.as_ref() else {
            return None;
        };
        path.path.segments.last().map(|segment| &segment.ident)
    }

    fn operation_count(document: &Value) -> usize {
        document["paths"]
            .as_object()
            .expect("normalized paths must be an object")
            .values()
            .filter_map(Value::as_object)
            .map(|path| {
                HTTP_METHODS
                    .iter()
                    .filter(|method| path.contains_key(**method))
                    .count()
            })
            .sum()
    }

    fn pascal_case(raw: &str) -> String {
        let mut words = Vec::new();
        let mut current = String::new();
        let mut previous_lowercase = false;
        let mut acronym_has_digit = false;
        let mut characters = raw.chars().peekable();

        while let Some(character) = characters.next() {
            if !character.is_ascii_alphanumeric() {
                if !current.is_empty() {
                    words.push(std::mem::take(&mut current));
                }
                previous_lowercase = false;
                acronym_has_digit = false;
                continue;
            }
            if character.is_ascii_uppercase() && !current.is_empty() {
                let starts_word = characters.peek().is_some_and(char::is_ascii_lowercase);
                if previous_lowercase || (acronym_has_digit && starts_word) {
                    words.push(std::mem::take(&mut current));
                    acronym_has_digit = false;
                }
            }
            if character.is_ascii_digit() {
                acronym_has_digit |= !previous_lowercase;
            } else {
                previous_lowercase = character.is_ascii_lowercase();
            }
            current.push(character.to_ascii_lowercase());
        }

        if !current.is_empty() {
            words.push(current);
        }

        words
            .into_iter()
            .map(|word| {
                let mut characters = word.chars();
                match characters.next() {
                    Some(first) => first.to_ascii_uppercase().to_string() + characters.as_str(),
                    None => String::new(),
                }
            })
            .collect()
    }

    fn success_variant(status: &str) -> Option<String> {
        if status == "2XX" {
            return Some("Status2xx".to_owned());
        }

        status
            .parse::<u16>()
            .ok()
            .filter(|status| (200..=299).contains(status))
            .map(|status| format!("Status{status}"))
    }

    fn alternate_success_responses(document: &Value) -> BTreeMap<String, BTreeSet<String>> {
        let mut responses = BTreeMap::new();
        let paths = document["paths"]
            .as_object()
            .expect("normalized paths must be an object");

        for path in paths.values().filter_map(Value::as_object) {
            for method in HTTP_METHODS {
                let Some(operation) = path.get(*method).and_then(Value::as_object) else {
                    continue;
                };
                let operation_id = operation["operationId"]
                    .as_str()
                    .expect("normalized operation must have an operationId");
                let variants = operation["responses"]
                    .as_object()
                    .expect("normalized operation responses must be an object")
                    .keys()
                    .filter_map(|status| success_variant(status))
                    .collect::<BTreeSet<_>>();

                if variants.len() > 1 {
                    let name = format!("{}Response", pascal_case(operation_id));
                    assert!(
                        responses.insert(name.clone(), variants).is_none(),
                        "duplicate generated response enum {name}"
                    );
                }
            }
        }

        responses
    }

    #[test]
    fn removes_only_the_unexpected_cfgs_allowance() {
        let source = "#[allow(dead_code, unexpected_cfgs, unused_imports)]\nmod a {}\n    #[allow(unexpected_cfgs, unused_imports)]\nmod b {}\n";
        assert_eq!(
            remove_unexpected_cfgs_allowance(source).unwrap(),
            "#[allow(dead_code, unused_imports)]\nmod a {}\n    #[allow(unused_imports)]\nmod b {}\n"
        );
        assert!(remove_unexpected_cfgs_allowance("mod a {}\n").is_err());
    }

    #[test]
    fn blocking_feature_is_declared_for_the_generated_client() {
        let manifest =
            fs::read_to_string(repository_root().join("packages/rust/Cargo.toml")).unwrap();
        assert!(manifest.contains("\nblocking = []\n"));
        let generated = fs::read_to_string(generated_path()).unwrap();
        assert!(generated.contains("feature = \"blocking\""));
        assert!(!generated.contains("unexpected_cfgs"));
    }

    #[test]
    fn spargen_inputs_and_output_are_locked() {
        let spec = generation_spec();
        assert_eq!(spec.path().as_str(), SPEC_PATH);

        let output = generated_path();
        let output = output.to_str().unwrap();
        let build = generation_build(output);
        assert_eq!(build.spec().path().as_str(), SPEC_PATH);
        assert_eq!(build.output().as_str(), output);
    }

    #[test]
    fn diagnostic_policy_accepts_only_the_decided_warnings() {
        assert!(accepted_diagnostic(&diagnostic(
            Code::ValidationKeywordIgnored,
            "/components/schemas/Example"
        )));
        assert!(accepted_diagnostic(&diagnostic(
            Code::SchemaDefaultNotApplied,
            "/components/schemas/Example/properties/items"
        )));
        assert!(!accepted_diagnostic(&diagnostic(
            Code::ServerInitiatedFlowIgnored,
            "/webhooks/example"
        )));
        assert!(!accepted_diagnostic(&diagnostic(
            Code::AlternativeMediaIgnored,
            "/paths/~1other/post/requestBody"
        )));
    }

    #[test]
    fn non_scalar_property_defaults_pass_the_audit() {
        let scratch = Scratch::new().unwrap();
        let spec = scratch.0.join("openapi.json");
        let document = serde_json::json!({
            "openapi": "3.1.0",
            "info": { "title": "Defaults", "version": "1.0.0" },
            "paths": {
                "/comments": {
                    "post": {
                        "operationId": "createComment",
                        "requestBody": {
                            "required": true,
                            "content": {
                                "application/json": {
                                    "schema": { "$ref": "#/components/schemas/CreateCommentRequest" }
                                }
                            }
                        },
                        "responses": { "204": { "description": "Created" } }
                    }
                }
            },
            "components": {
                "schemas": {
                    "CreateCommentRequest": {
                        "type": "object",
                        "required": ["body"],
                        "properties": {
                            "body": { "type": "string" },
                            "mentionedAccountIds": {
                                "type": "array",
                                "items": { "type": "string" },
                                "default": []
                            },
                            "parentCommentId": {
                                "anyOf": [{ "type": "string" }, { "type": "null" }],
                                "default": null
                            },
                            "queries": {
                                "type": "object",
                                "additionalProperties": {
                                    "type": "object",
                                    "properties": {
                                        "dimensions": {
                                            "type": "array",
                                            "items": { "type": "string" },
                                            "default": []
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
            }
        });
        fs::write(&spec, serde_json::to_vec(&document).unwrap()).unwrap();

        let report = spargen::check(&Spec::new(spec.to_str().unwrap()));
        let defaults = report
            .diagnostics
            .iter()
            .filter(|diagnostic| diagnostic.code == Code::SchemaDefaultNotApplied)
            .map(|diagnostic| diagnostic.pointer.as_str())
            .collect::<BTreeSet<_>>();
        assert_eq!(
            defaults,
            BTreeSet::from([
                "/components/schemas/CreateCommentRequest/properties/mentionedAccountIds",
                "/components/schemas/CreateCommentRequest/properties/parentCommentId",
                "/components/schemas/CreateCommentRequest/properties/queries/additionalProperties/properties/dimensions",
            ])
        );
        validate_report(&report, Outcome::Clean).unwrap();
    }

    #[test]
    fn support_audit_has_no_unapproved_diagnostics_or_omissions() {
        env::set_current_dir(repository_root()).unwrap();
        let input = SpargenInput::prepare(std::path::Path::new(SPEC_PATH)).unwrap();
        let report = input.run(|| spargen::check(&generation_spec())).unwrap();
        validate_report(&report, Outcome::Clean).unwrap();
    }

    #[test]
    fn generated_client_exposes_every_source_operation() {
        let config: Value = serde_json::from_str(
            &fs::read_to_string(repository_root().join("config/sdk.json")).unwrap(),
        )
        .unwrap();
        let environment = config["environment"].as_str().unwrap();
        let contract = match config.get("schemaPath") {
            None => {
                let sdk: Value = serde_json::from_str(
                    &fs::read_to_string(repository_root().join(SPEC_PATH)).unwrap(),
                )
                .unwrap();
                format!(
                    "openapi/versions/{}/{}.json",
                    sdk["info"]["version"].as_str().unwrap(),
                    environment,
                )
            }
            Some(path) if environment == "production" && path == "openapi/openapi.json" => {
                "openapi/openapi.json".to_owned()
            }
            Some(_) => panic!(
                "schemaPath is only allowed for the public projection (openapi/openapi.json)"
            ),
        };
        let contract = repository_root().join(contract);
        let document: Value =
            serde_json::from_str(&fs::read_to_string(&contract).unwrap()).unwrap();
        let held_back = contract.with_file_name("sdk-held-back.json");
        let held = if held_back.exists() {
            let record: Value =
                serde_json::from_str(&fs::read_to_string(held_back).unwrap()).unwrap();
            record["operations"].as_object().unwrap().len()
        } else {
            0
        };
        let expected = operation_count(&document) - held;
        let actual = generated_syntax()
            .items
            .iter()
            .filter_map(|item| match item {
                Item::Impl(item) if type_name(item).is_some_and(|name| name == "Client") => {
                    Some(item)
                }
                _ => None,
            })
            .flat_map(|item| &item.items)
            .filter(
                |item| matches!(item, ImplItem::Fn(function) if function.sig.asyncness.is_some()),
            )
            .count();
        assert_eq!(actual, expected);
    }

    #[test]
    fn alternate_success_operations_remain_typed() {
        let document: Value =
            serde_json::from_str(&fs::read_to_string(repository_root().join(SPEC_PATH)).unwrap())
                .unwrap();
        let expected = alternate_success_responses(&document);
        let enums = generated_syntax()
            .items
            .into_iter()
            .filter_map(|item| match item {
                Item::Enum(item) => Some((
                    item.ident.to_string(),
                    item.variants
                        .into_iter()
                        .map(|variant| variant.ident.to_string())
                        .collect::<BTreeSet<_>>(),
                )),
                _ => None,
            })
            .collect::<BTreeMap<_, _>>();
        let actual = expected
            .keys()
            .filter_map(|name| {
                enums
                    .get(name)
                    .map(|variants| (name.clone(), variants.clone()))
            })
            .collect::<BTreeMap<_, _>>();

        assert_eq!(actual, expected);
    }

    #[test]
    fn response_enum_names_follow_spargen_casing() {
        for (operation_id, expected) in [
            ("changePlan", "ChangePlanResponse"),
            ("updateTenDlcBrand", "UpdateTenDlcBrandResponse"),
            ("getURL", "GetUrlResponse"),
            (
                "createServiceIdentityM2MClient",
                "CreateServiceIdentityM2mClientResponse",
            ),
        ] {
            assert_eq!(format!("{}Response", pascal_case(operation_id)), expected);
        }
    }
}
