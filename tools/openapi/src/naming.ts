/**
 * Public-lane naming gates.
 *
 * The public SDKs must take every type name from the contract. Three checks
 * enforce that, and none of them rename anything:
 *
 * - the contract check (contract-naming.ts): every nominal schema (object,
 *   enum, union, union member, intersection) that a public operation reaches
 *   is a `$ref` to a named component, and every such component name
 *   follows the convention. It is self-contained so that a service's CI can
 *   run the same rules on the document the service serves;
 * - the TypeScript and Rust checks: every generated type is a contract
 *   component, an operation-derived client type or fixed runtime API;
 * - the Python check (tools/python-codegen/check_naming.py) applies the same
 *   rule to datamodel-code-generator classes, mapped to their source pointers.
 *
 * Plain scalars (strings, numbers, booleans, null, `const`, scalar arrays and
 * free-form maps) are exempt: they need no type name.
 */

import { formatViolation, nameKey, publicOperations, type NamingViolation } from "./contract-naming.js";
import { isObject, pascalCase, type JsonObject } from "./shared.js";

export {
  checkContractNaming,
  componentNameProblems,
  formatViolation,
  nominalKind,
  SCHEMA_DOMAIN_NOUNS,
  type NamingViolation,
} from "./contract-naming.js";

/** Contract component names and operation-derived client type names. */
export function contractNames(document: JsonObject): { components: Map<string, string>; operations: Map<string, string> } {
  const components = new Map<string, string>();
  const schemas = isObject(document.components) && isObject(document.components.schemas) ? document.components.schemas : {};
  for (const name of Object.keys(schemas)) components.set(nameKey(name), name);
  const operations = new Map<string, string>();
  for (const { operationId } of publicOperations(document)) operations.set(nameKey(pascalCase(operationId)), operationId);
  return { components, operations };
}

/** The operation whose name prefixes `name` with one of `suffixes` exactly, if any. */
function operationFor(name: string, operations: Map<string, string>, suffixes: RegExp): string | undefined {
  const key = nameKey(name);
  for (const [prefix, operationId] of operations) {
    if (key.startsWith(prefix) && suffixes.test(key.slice(prefix.length))) return operationId;
  }
  return undefined;
}

/**
 * Operation-derived names (allowed: they come from the contract's operationId).
 * Hey API's union of success bodies is configured as `<Op>Result`
 * (tools/openapi-generator/openapi-ts.config.ts): its default `<Op>Response`
 * collides with contract components of that name.
 */
const TYPESCRIPT_OPERATION_SUFFIXES = /^(data|errors|error|responses|result|body|path|query|headers)$/;
const HOISTED_ROOT = /^(request|response(\d{3}|\dxx|default))[a-z]+$/;
const TYPESCRIPT_RUNTIME = new Set(["ClientOptions"]);

/**
 * TypeScript: exported names in Hey API's types.gen.ts and zod.gen.ts. Allowed:
 * contract components, spelled exactly (with Hey API's `Writable` read-only
 * split and zod's `z`/`ZodInput`/`ZodOutput` decoration; a case change such as
 * `Oauth` for `OAuth` fails as `component-case`), and
 * `<Op>Data/Errors/Responses/Result/…`.
 */
export function checkTypeScriptNaming(contract: JsonObject, files: { file: string; text: string }[]): NamingViolation[] {
  const { components, operations } = contractNames(contract);
  const exact = new Set(components.values());
  const violations: NamingViolation[] = [];
  const seen = new Set<string>();
  for (const { file, text } of files) {
    for (const [, name] of text.matchAll(/^export (?:declare )?(?:type|const|enum|interface|function|class) ([A-Za-z_$][\w$]*)/gm)) {
      if (TYPESCRIPT_RUNTIME.has(name!)) continue;
      // Component-derived names spell the component exactly (case-sensitive):
      // `<Component>`, `<Component>Writable`, and in zod.gen.ts `z<Component>`
      // and `<Component>ZodInput`/`ZodOutput`.
      const candidates = [name!];
      if (file.endsWith("zod.gen.ts")) {
        if (name!.startsWith("z")) candidates.push(name!.slice(1));
        if (/Zod(Input|Output)$/.test(name!)) candidates.push(name!.replace(/Zod(Input|Output)$/, ""));
      }
      for (const candidate of [...candidates]) if (candidate.endsWith("Writable")) candidates.push(candidate.slice(0, -"Writable".length));
      if (candidates.some((candidate) => exact.has(candidate))) continue;
      const key = `${file}:${name}`;
      // Same letters and digits as a component, spelled differently (case, `_`).
      const differentCase = candidates.map((candidate) => components.get(nameKey(candidate)))
        .find((component) => component !== undefined);
      if (differentCase !== undefined) {
        if (!seen.has(key)) {
          seen.add(key);
          violations.push({
            check: "typescript",
            rule: "component-case",
            name: name!,
            file,
            operations: [],
            message: `${name} changes the spelling of contract component ${differentCase}`,
          });
        }
        continue;
      }
      let base = name!;
      if (file.endsWith("zod.gen.ts")) base = base.replace(/^z(?=[A-Z])/, "").replace(/Zod(Input|Output)$/, "");
      const writable = base.endsWith("Writable");
      const unsplit = writable ? base.slice(0, -"Writable".length) : base;
      const operationId = operationFor(unsplit, operations, TYPESCRIPT_OPERATION_SUFFIXES);
      if (operationId !== undefined && !writable) continue;
      if (seen.has(key)) continue;
      seen.add(key);
      const hoistedOperation = operationFor(unsplit, operations, HOISTED_ROOT);
      const rule = hoistedOperation !== undefined ? "hoisted-root" : writable ? "writable-without-component" : "unnamed-type";
      violations.push({
        check: "typescript",
        rule,
        name: name!,
        file,
        operations: [hoistedOperation ?? operationId].filter((id): id is string => id !== undefined),
        message: rule === "hoisted-root"
          ? `${name} is an operation-media root name, not a contract component`
          : rule === "writable-without-component"
            ? `${name} is a read-only split of a type that is not a contract component`
            : `${name} is neither a contract component nor an operation-derived client type`,
      });
    }
  }
  return violations;
}

// Spargen names the headers of a `default` response `<Op>DefaultHeaders`.
const RUST_OPERATION_SUFFIXES = /^(params|path|error|response|(status(\d{3}|\dxx)|default)headers)$/;
const RUST_SCALAR = /^(String|bool|[iu](8|16|32|64|128)|f32|f64|DateTime|Date|serde_json::Value|bytes::Bytes|\(\)|uuid::Uuid)$/;
const RUST_RUNTIME = new Set(["Client"]);

/** `alias` is the right-hand side of a `pub type` (possibly empty when it spans lines). */
function rustRule(name: string, alias?: string): { rule: string; message: string } {
  // Spargen disambiguates colliding names with an 8-digit FNV hash of the JSON pointer.
  if ([...name.matchAll(/[0-9A-Fa-f]{8}$/g)].some(([run]) => /\d/.test(run) && /[A-Za-z]/.test(name.slice(0, -8)))) {
    return { rule: "hash-suffix", message: `${name} carries a pointer-hash suffix` };
  }
  if (/Variant\d+/.test(name)) return { rule: "variant-index", message: `${name} is named by union member position` };
  if (alias !== undefined && RUST_SCALAR.test(alias.trim())) {
    return { rule: "scalar-alias", message: `${name} is a per-position alias of ${alias.trim()}` };
  }
  if (alias !== undefined) {
    return { rule: "position-alias", message: `${name} is a per-position type alias${alias.trim() ? ` of ${alias.trim()}` : ""}` };
  }
  return { rule: "unnamed-type", message: `${name} is not a contract component` };
}

/**
 * Rust: items Spargen emits in generated.rs. `types` items must be contract
 * components, spelled exactly (`OauthClient` for `OAuthClient` fails as
 * `component-case`); top-level items must be operation-derived (`<Op>Params`,
 * `<Op>Path`, `<Op>Error`, `<Op>Response`, `<Op>Status<N>Headers`,
 * `<Op>DefaultHeaders`) or the client.
 * Spargen spells `<Op>` from the operationId with an acronym and its digit as
 * one word (`createServiceIdentityM2MClient` gives
 * `CreateServiceIdentityM2mClientResponse`), so a top-level item may differ in
 * case from the component of the same name, which `types` spells exactly. Hash
 * suffixes, `Variant{i}` names or variants, per-position scalar aliases and
 * `servers::Server{i}` fail.
 */
export function checkRustNaming(contract: JsonObject, source: string, file = "packages/rust/src/generated.rs"): NamingViolation[] {
  const { components, operations } = contractNames(contract);
  const violations: NamingViolation[] = [];
  const add = (name: string, rule: string, message: string, operationId?: string): void => {
    violations.push({ check: "rust", rule, name, file, operations: operationId ? [operationId] : [], message });
  };
  let module: string | undefined;
  let enumName: string | undefined;
  for (const line of source.split("\n")) {
    const opened = /^(?:pub )?mod (\w+) \{/.exec(line);
    if (opened) { module = opened[1]; continue; }
    if (line.startsWith("}")) { module = undefined; continue; }
    if (module === "types") {
      const reexport = /^ {4}pub use self::\w+ as (\w+);/.exec(line);
      const item = /^ {4}pub (struct|enum|type) (\w+)(?:\s*=\s*(.*?);?\s*$)?/.exec(line);
      const name = reexport?.[1] ?? item?.[2];
      if (name !== undefined) {
        enumName = item?.[1] === "enum" ? name : undefined;
        const component = components.get(nameKey(name));
        if (component === name) continue;
        if (component !== undefined) {
          add(name, "component-case", `${name} changes the spelling of contract component ${component}`);
          continue;
        }
        const { rule, message } = rustRule(name, item?.[1] === "type" ? (item[3] ?? "") : undefined);
        add(name, rule, message);
        continue;
      }
      const variant = /^ {8}(Variant\d+)\b/.exec(line);
      if (variant && enumName !== undefined) {
        add(`${enumName}::${variant[1]}`, "variant-index", `${enumName}::${variant[1]} is named by union member position`);
      }
      continue;
    }
    if (module === "servers") {
      const server = /^ {4}pub struct (Server\d+)\b/.exec(line);
      if (server) add(`servers::${server[1]}`, "server-index", `servers::${server[1]} is named by server position`);
      continue;
    }
    if (module !== undefined) continue;
    const top = /^pub (?:struct|enum|type|trait) (\w+)/.exec(line) ?? /^pub use self::\w+ as (\w+);/.exec(line);
    if (!top) continue;
    const name = top[1]!;
    if (RUST_RUNTIME.has(name)) continue;
    const component = components.get(nameKey(name));
    if (component === name) continue;
    if (operationFor(name, operations, RUST_OPERATION_SUFFIXES) !== undefined) continue;
    if (component !== undefined) {
      add(name, "component-case", `${name} changes the spelling of contract component ${component}`);
      continue;
    }
    const { rule, message } = rustRule(name);
    add(name, rule, message);
  }
  return violations;
}

/** Counts per check and rule, for summaries and baselines. */
export function countViolations(violations: NamingViolation[]): Record<string, number> {
  const counts: Record<string, number> = {};
  for (const { check, rule } of violations) counts[`${check}/${rule}`] = (counts[`${check}/${rule}`] ?? 0) + 1;
  return Object.fromEntries(Object.entries(counts).sort(([a], [b]) => a.localeCompare(b)));
}

/** Markdown report: per-rule counts, then the first `limit` violations of each rule. */
export function renderNamingReport(title: string, violations: NamingViolation[], limit = 20): string {
  const lines = [`## ${title}`, ""];
  if (!violations.length) return [...lines, "No naming violations.", ""].join("\n");
  const counts = countViolations(violations);
  lines.push(`${violations.length} naming violations.`, "", "| Check / rule | Count |", "| --- | ---: |");
  for (const [rule, count] of Object.entries(counts)) lines.push(`| \`${rule}\` | ${count} |`);
  for (const rule of Object.keys(counts)) {
    const matching = violations.filter((violation) => `${violation.check}/${violation.rule}` === rule);
    lines.push("", `### \`${rule}\``, "");
    for (const violation of matching.slice(0, limit)) lines.push(`- ${formatViolation(violation)}`);
    if (matching.length > limit) lines.push(`- … ${matching.length - limit} more (see the JSON report)`);
  }
  return `${lines.join("\n")}\n`;
}
