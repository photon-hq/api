import { execFileSync } from "node:child_process";
import { mkdtemp, readdir, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { resolve } from "node:path";
import { parseArgs } from "node:util";
import { datedContractPaths, versionCatalog, versionsDirectory, type SdkNotice } from "./contract-paths.js";
import { eventModelSpec, readEventContract } from "./event-contract.js";
import {
  pythonEventBindings, pythonEventSubscription, rustEventBindings, typescriptEventBindings,
} from "./generate-event-bindings.js";
import { writeRustLayout, writeRustRuntime } from "./generate-rust-layout.js";
import { generateRuntime } from "./generate-runtime.js";
import { HELD_BACK_RECORD, prepareOptionsFor, prepareSdk, readHeldBack } from "./prepare-sdk.js";
import { loadSdkConfig, validateSchemaTarget } from "./sdk-config.js";
import { noticeText, publicSdkInventory, readSdkInventory, sdkInventory } from "./sdk-inventory.js";
import { sdkDirectory, sdkLayout, sdkModule, type Language } from "./sdk-paths.js";
import { assert, PUBLIC_CONTRACT_PATH, readJson, repositoryRoot, sdkPackages, stableJson, writeAtomic } from "./shared.js";
import { loadSource, sourceMetadataSha256 } from "./source-metadata.js";

const { values } = parseArgs({ options: { only: { type: "string" }, check: { type: "boolean" } } });
const present = sdkPackages();
const languages = (Object.keys(sdkLayout) as Language[]).filter((language) =>
  present[language] && (!values.only || values.only === language));
assert(languages.length !== 0, `No SDK packages match ${values.only ?? "the checkout"}`);
assert(!values.check || languages.every((language): boolean => language === "go" || language === "rust"),
  "--check supports the Go and Rust generators; CI checks full regeneration with git diff");

const config = await loadSdkConfig();
const publicTree = config.schemaPath === PUBLIC_CONTRACT_PATH;
const fixture = process.env.PHOTON_SDK_FIXTURE_INVENTORY ? JSON.parse(process.env.PHOTON_SDK_FIXTURE_INVENTORY) : undefined;
const catalog = !publicTree && !fixture ? versionCatalog(repositoryRoot) : undefined;
const { versions: dates, notices } = publicTree ? publicSdkInventory(repositoryRoot) :
  catalog ? sdkInventory(catalog) : readSdkInventory(fixture);
const documentVersion = publicTree
  ? (await readJson<{ info: { version: string } }>(resolve(repositoryRoot, PUBLIC_CONTRACT_PATH))).info.version
  : catalog?.documentVersion ?? fixture.documentVersion;
assert(dates.includes(documentVersion), "The documentation date must be one of the build's dated contracts");
if (!values.check) await generateRuntime();

async function generateDate(date: string, rustRuntime: string, notice: SdkNotice | undefined): Promise<void> {
  const lane = publicTree ? "public" : config.environment;
  const paths = datedContractPaths(date, lane);
  const input = resolve(repositoryRoot, paths.directory);
  let eventSpec = "";
  if (config.contractsVersion) {
    const eventContract = await readEventContract(repositoryRoot, date, lane, config.contractsVersion);
    eventSpec = resolve(scratch, `${date}-events.json`);
    await writeAtomic(eventSpec, JSON.stringify(eventModelSpec(eventContract)));
    const bindings = {
      typescript: ["events.generated.ts", typescriptEventBindings],
      python: ["events_generated.py", pythonEventBindings],
      rust: ["events.generated.rs", rustEventBindings],
    } as const;
    for (const language of languages) {
      if (language === "go") continue;
      const [name, render] = bindings[language];
      const file = resolve(repositoryRoot, sdkDirectory(language, date), name);
      const source = render(eventContract);
      if (values.check) {
        assert(await readFile(file, "utf8") === source, `${file} needs regeneration`);
      } else {
        await writeAtomic(file, source);
      }
    }
    if (languages.includes("typescript")) {
      await writeAtomic(resolve(repositoryRoot, sdkDirectory("typescript", date), "config.generated.ts"),
        `// Generated from the dated contract. Do not edit.\nexport const API_VERSION = ${JSON.stringify(date)};\n`);
    }
    if (languages.includes("python")) {
      await writeAtomic(resolve(repositoryRoot, sdkDirectory("python", date), "event_subscription_generated.py"),
        pythonEventSubscription);
    }
  }
  if (!values.check) {
    const { source, metadata } = await loadSource(config, { date });
    const options = prepareOptionsFor(config);
    if (options.lane === "internal") options.heldBack = await readHeldBack(input);
    const { sdk, manifest } = prepareSdk(source, options);
    manifest.sourceMetadataSha256 = sourceMetadataSha256(metadata);
    validateSchemaTarget(sdk, config);
    const schemaJson = stableJson(sdk);
    const manifestJson = `${JSON.stringify(manifest, null, 2)}\n`;
    await writeAtomic(resolve(input, "sdk.json"), schemaJson);
    await writeAtomic(resolve(input, "rpc-manifest.json"), manifestJson);
    if (date === documentVersion) {
      await writeAtomic(resolve(repositoryRoot, "openapi/sdk.json"), schemaJson);
      await writeAtomic(resolve(repositoryRoot, "openapi/rpc-manifest.json"), manifestJson);
    }
  }

  const run = (command: string, args: string[]) => execFileSync(command, args, {
    cwd: repositoryRoot,
    stdio: "inherit",
    env: {
      ...process.env, PHOTON_SDK_DATE: date, PHOTON_SDK_INPUT_DIR: input, PHOTON_RUST_RUNTIME: rustRuntime,
      PHOTON_SDK_EVENT_SPEC: eventSpec,
      PHOTON_SDK_NOTICE: notice ? JSON.stringify(notice) : "",
      PHOTON_SDK_NOTICE_TEXT: notice ? noticeText(date, notice) : "",
    },
  });
  if (languages.includes("typescript")) {
    run("npm", ["run", "generate:typescript"]);
    if (eventSpec) run("npm", ["--prefix", "tools/openapi-generator", "run", "generate:events"]);
  }
  const facades = languages.filter((language) => language === "typescript" || language === "python");
  if (facades.length > 0) run(process.execPath, [
    resolve(import.meta.dirname, "generate-facades.js"), ...(facades.length === 1 ? ["--only", facades[0]!] : []),
  ]);
  if (languages.includes("python")) run("npm", ["run", "generate:python"]);
  if (languages.includes("go")) run("python3", ["tools/go-codegen/generate.py", ...(values.check ? ["--check"] : [])]);
  if (languages.includes("rust")) run("cargo", ["run", "--locked", "-p", "photon-rust-codegen", ...(values.check ? ["--", "--check"] : [])]);
}

const scratch = await mkdtemp(resolve(tmpdir(), "photon-sdk-generate-"));
const rustRuntime = resolve(scratch, "support.rs");
const rust = languages.includes("rust");
try {
  if (rust) await writeRustLayout({ dates, notices, documentVersion, check: !!values.check });
  for (const date of dates) await generateDate(date, rustRuntime, notices[date]);
  if (rust) await writeRustRuntime(rustRuntime, !!values.check);
} finally {
  await rm(scratch, { recursive: true, force: true });
}

for (const language of languages) {
  const { parent, match } = sdkLayout[language];
  const expected = dates.map((date) => sdkDirectory(language, date));
  for (const entry of await readdir(resolve(repositoryRoot, parent), { withFileTypes: true })) {
    if (!entry.isDirectory() || !match.test(entry.name) || expected.includes(`${parent}/${entry.name}`)) continue;
    assert(!values.check, `Unexpected retired version directory: ${parent}/${entry.name}`);
    await rm(resolve(repositoryRoot, parent, entry.name), { recursive: true });
  }
}

if (languages.includes("python")) {
  await writeAtomic(resolve(repositoryRoot, sdkLayout.python.parent, "_entry_point_generated.py"),
    `CLIENT_MODULE = "${sdkModule("python", documentVersion)}"\n`);
}

if (languages.includes("typescript")) {
  const path = resolve(repositoryRoot, "packages/typescript/package.json");
  const manifest = await readJson<Record<string, unknown>>(path);
  manifest.exports = Object.fromEntries(["", ...dates].map((date) => {
    const base = date ? `./dist/${date}` : "./dist";
    return [date ? `./${date}` : ".", { types: `${base}/index.d.ts`, import: `${base}/index.js` }];
  }));
  await writeAtomic(path, `${JSON.stringify(manifest, null, 2)}\n`);
  await writeAtomic(resolve(repositoryRoot, "packages/typescript/test/entry.generated.ts"),
    `// Generated SDK entry point for tests. Do not edit.\nexport * from "../src/${documentVersion}/index.js";\nexport { operationMediaTypes, sendMessageOperations } from "../src/${documentVersion}/rpc.generated.js";\nexport const TEST_API_VERSION = ${JSON.stringify(documentVersion)};\n`);
}

if (!values.check && languages.includes("rust")) {
  execFileSync("cargo", ["fmt", "--all"], { cwd: repositoryRoot, stdio: "inherit" });
}

if (!values.check && !publicTree && !values.only) {
  for (const entry of await readdir(resolve(repositoryRoot, versionsDirectory), { withFileTypes: true })) {
    if (!entry.isDirectory() || dates.includes(entry.name) || !sdkLayout.typescript.match.test(entry.name)) continue;
    for (const name of ["sdk.json", "rpc-manifest.json", HELD_BACK_RECORD]) {
      await rm(resolve(repositoryRoot, versionsDirectory, entry.name, name), { force: true });
    }
  }
}
