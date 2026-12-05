//! Operations that declare an `Idempotency-Key` header parameter.
//!
//! Spargen emits `support::send(&self.core, request)` for every operation. For
//! operations declaring `Idempotency-Key` (required or optional), [`rewrite`]
//! routes the send through `send_idempotent(&self.core, request)` so the
//! transport fills a random UUIDv4 once per call when the caller omits the key
//! and reuses that key across retries.

use std::ops::Range;

use anyhow::{Context, Result, bail, ensure};
use serde_json::Value;
use syn::spanned::Spanned;
use syn::{ImplItem, ImplItemFn, Item, ItemImpl, Type};

const HTTP_METHODS: &[&str] = &[
    "get", "put", "post", "delete", "patch", "options", "head", "trace",
];
const SUPPORT_SEND: &str = "support::send(&self.core, request)";
const IDEMPOTENT_SEND: &str = "send_idempotent(&self.core, request)";

fn resolve<'a>(document: &'a Value, mut value: &'a Value) -> Result<&'a Value> {
    for _ in 0..32 {
        let Some(reference) = value.get("$ref").and_then(Value::as_str) else {
            return Ok(value);
        };
        value = reference
            .strip_prefix('#')
            .and_then(|pointer| document.pointer(pointer))
            .with_context(|| format!("unresolved reference {reference}"))?;
    }
    bail!("reference chain is too long or circular")
}

fn has_idempotency_key(document: &Value, parameters: Option<&Vec<Value>>) -> Result<bool> {
    let Some(parameters) = parameters else {
        return Ok(false);
    };
    for entry in parameters {
        let parameter = resolve(document, entry)?;
        let is_header = parameter.get("in").and_then(Value::as_str) == Some("header");
        let is_key = parameter
            .get("name")
            .and_then(Value::as_str)
            .is_some_and(|name| name.eq_ignore_ascii_case("idempotency-key"));
        if is_header && is_key {
            return Ok(true);
        }
    }
    Ok(false)
}

/// The `operationId` of every operation in `document` that declares an
/// `Idempotency-Key` header parameter at the operation or path-item level.
pub fn operations(document: &Value) -> Result<Vec<String>> {
    let mut found = Vec::new();
    let paths = document["paths"]
        .as_object()
        .context("spec paths must be an object")?;
    for (path, item) in paths {
        let item = item
            .as_object()
            .with_context(|| format!("{path}: path item is not an object"))?;
        let path_has_key =
            has_idempotency_key(document, item.get("parameters").and_then(Value::as_array))?;
        for method in HTTP_METHODS {
            let Some(operation) = item.get(*method).and_then(Value::as_object) else {
                continue;
            };
            let op_has_key = has_idempotency_key(
                document,
                operation.get("parameters").and_then(Value::as_array),
            )?;
            if path_has_key || op_has_key {
                let operation_id = operation
                    .get("operationId")
                    .and_then(Value::as_str)
                    .with_context(|| format!("{method} {path} has no operationId"))?;
                found.push(operation_id.to_owned());
            }
        }
    }
    Ok(found)
}

fn name_key(name: &str) -> String {
    name.chars()
        .filter(char::is_ascii_alphanumeric)
        .map(|c| c.to_ascii_lowercase())
        .collect()
}

fn impl_of<'a>(items: &'a [Item], name: &str) -> Vec<&'a ItemImpl> {
    items
        .iter()
        .filter_map(|item| match item {
            Item::Impl(item)
                if item.trait_.is_none()
                    && matches!(item.self_ty.as_ref(), Type::Path(ty) if ty.path.is_ident(name)) =>
            {
                Some(item)
            }
            _ => None,
        })
        .collect()
}

fn method<'a>(impls: &[&'a ItemImpl], operation_id: &str) -> Result<&'a ImplItemFn> {
    let key = name_key(operation_id);
    let methods = impls
        .iter()
        .flat_map(|item| &item.items)
        .filter_map(|item| match item {
            ImplItem::Fn(method) if name_key(&method.sig.ident.to_string()) == key => Some(method),
            _ => None,
        })
        .collect::<Vec<_>>();
    match methods.as_slice() {
        [method] => Ok(*method),
        _ => bail!(
            "expected one Client method for {operation_id} in Spargen's output, found {}",
            methods.len()
        ),
    }
}

/// Route every operation in `operation_ids` through `send_idempotent`.
pub fn rewrite(source: &str, operation_ids: &[String]) -> Result<String> {
    if operation_ids.is_empty() {
        return Ok(source.to_owned());
    }
    let syntax = syn::parse_file(source).context("parse generated Rust for idempotency")?;
    let client = impl_of(&syntax.items, "Client");
    let mut edits: Vec<(Range<usize>, &str)> = Vec::with_capacity(operation_ids.len());
    for operation_id in operation_ids {
        let func = method(&client, operation_id)?;
        let span = func.block.span().byte_range();
        let body = &source[span.clone()];
        let matches = body.match_indices(SUPPORT_SEND).collect::<Vec<_>>();
        let [(offset, _)] = matches.as_slice() else {
            bail!(
                "{operation_id}: expected one `{SUPPORT_SEND}` in Client method, found {}",
                matches.len()
            );
        };
        let start = span.start + offset;
        edits.push((start..start + SUPPORT_SEND.len(), IDEMPOTENT_SEND));
    }
    edits.sort_by_key(|(range, _)| range.start);
    let mut output = String::with_capacity(source.len() + operation_ids.len() * 8);
    let mut previous = 0;
    for (range, replacement) in edits {
        ensure!(
            range.start >= previous && range.end <= source.len(),
            "invalid or overlapping Rust idempotency source spans"
        );
        output.push_str(&source[previous..range.start]);
        output.push_str(replacement);
        previous = range.end;
    }
    output.push_str(&source[previous..]);
    Ok(output)
}

#[cfg(test)]
mod tests {
    use serde_json::json;

    use super::*;

    #[test]
    fn finds_required_optional_referenced_and_path_level_idempotency_keys() {
        let document = json!({
            "paths": {
                "/v1/required": {
                    "post": {
                        "operationId": "createRequired",
                        "parameters": [{ "$ref": "#/components/parameters/RequiredKey" }]
                    }
                },
                "/v1/optional": {
                    "post": {
                        "operationId": "createOptional",
                        "parameters": [{
                            "name": "Idempotency-Key",
                            "in": "header",
                            "required": false,
                            "schema": { "type": "string" }
                        }]
                    },
                    "patch": {
                        "operationId": "updateUnkeyed",
                        "parameters": [{
                            "name": "X-Other",
                            "in": "header",
                            "required": false,
                            "schema": { "type": "string" }
                        }]
                    }
                },
                "/v1/path-level": {
                    "parameters": [{
                        "name": "idempotency-key",
                        "in": "header",
                        "required": false,
                        "schema": { "type": "string" }
                    }],
                    "post": { "operationId": "createPathKeyed" }
                }
            },
            "components": {
                "parameters": {
                    "RequiredKey": {
                        "name": "Idempotency-Key",
                        "in": "header",
                        "required": true,
                        "schema": { "type": "string" }
                    }
                }
            }
        });
        assert_eq!(
            operations(&document).unwrap(),
            vec![
                "createOptional".to_owned(),
                "createPathKeyed".to_owned(),
                "createRequired".to_owned(),
            ]
        );
    }

    #[test]
    fn rewrites_only_matching_async_client_methods() {
        let source = r#"
impl Client {
    pub async fn create_optional(&self) -> Result<(), ()> {
        let response = support::send(&self.core, request).await?;
        Ok(())
    }
    pub async fn update_unkeyed(&self) -> Result<(), ()> {
        let response = support::send(&self.core, request).await?;
        Ok(())
    }
}
"#;
        let rewritten = rewrite(source, &["createOptional".to_owned()]).unwrap();
        assert!(rewritten.contains(
            "pub async fn create_optional(&self) -> Result<(), ()> {
        let response = send_idempotent(&self.core, request).await?;"
        ));
        assert!(rewritten.contains(
            "pub async fn update_unkeyed(&self) -> Result<(), ()> {
        let response = support::send(&self.core, request).await?;"
        ));
    }
}
