import { assert, isObject, type JsonObject } from "./shared.js";

export const sdkLayout = {
  typescript: { parent: "packages/typescript/src", match: /^\d{4}-\d{2}-\d{2}$/ },
  python: { parent: "packages/python/src/photon_api", match: /^v\d{4}_\d{2}_\d{2}$/ },
  rust: { parent: "packages/rust/src", match: /^v\d{4}_\d{2}_\d{2}$/ },
  go: { parent: "packages/go", match: /^v\d{8}$/ },
} as const;

export type Language = keyof typeof sdkLayout;

export function sdkModule(language: Language, date: string): string {
  const name = language === "typescript" ? date : `v${date.replaceAll("-", language === "go" ? "" : "_")}`;
  if (!sdkLayout[language].match.test(name)) throw new Error(`Invalid SDK date: ${date}`);
  return name;
}

export function sdkDirectory(language: Language, date: string): string {
  return `${sdkLayout[language].parent}/${sdkModule(language, date)}`;
}

export function documentApiDate(document: JsonObject): string {
  assert(isObject(document.info) && typeof document.info.version === "string" &&
    sdkLayout.typescript.match.test(document.info.version), "SDK tooling requires a dated contract");
  return document.info.version;
}
