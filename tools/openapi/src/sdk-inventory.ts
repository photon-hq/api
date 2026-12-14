import { readFileSync, readdirSync } from "node:fs";
import { resolve } from "node:path";
import { sdkVersionsPath, versionsDirectory, type CatalogSelection, type SdkNotice } from "./contract-paths.js";
import { assert, isObject } from "./shared.js";

export interface SdkInventory {
  versions: string[];
  latest: string | null;
  notices: Record<string, SdkNotice>;
}

const datePattern = /^\d{4}-\d{2}-\d{2}$/;
export function noticeText(version: string, notice: SdkNotice): string {
  return notice.kind === "preview" ? "Preview API date: this entry point may have breaking changes in a minor release." :
    `Photon API ${version} retires on ${notice.retiresOn}. Pin a newer date.`;
}

export function sdkInventory(catalog: CatalogSelection): SdkInventory {
  return {
    versions: [...catalog.versions],
    latest: catalog.latest,
    notices: catalog.notices,
  };
}

export function readSdkNotice(value: unknown, version: string): SdkNotice {
  assert(isObject(value), `Invalid SDK notice for ${version}`);
  if (value.kind === "preview" && Object.keys(value).length === 1) return { kind: "preview" };
  assert(value.kind === "retirement" && Object.keys(value).length === 2 &&
    typeof value.retiresOn === "string" && datePattern.test(value.retiresOn),
    `Invalid SDK notice for ${version}`);
  return { kind: "retirement", retiresOn: value.retiresOn };
}

export function publicSdkInventory(root: string): SdkInventory {
  const inventory = readSdkInventory(JSON.parse(readFileSync(resolve(root, sdkVersionsPath), "utf8")));
  const directories = readdirSync(resolve(root, versionsDirectory), { withFileTypes: true })
    .filter((entry) => entry.isDirectory()).map((entry) => entry.name).sort();
  assert(JSON.stringify([...inventory.versions].sort()) === JSON.stringify(directories),
    "The public SDK version inventory must match the dated contract directories");
  return inventory;
}

export function readSdkInventory(value: unknown): SdkInventory {
  assert(isObject(value) && Array.isArray(value.versions) && value.versions.length > 0 &&
    value.versions.every((date): date is string => typeof date === "string" && datePattern.test(date)) &&
    new Set(value.versions).size === value.versions.length, "Expected distinct SDK API dates");
  const { versions, latest } = value;
  assert(latest === null || typeof latest === "string" && versions.includes(latest), "Expected the latest SDK date to be published");
  const notices = value.notices ?? {};
  assert(isObject(notices), "Invalid SDK notices");
  return {
    versions,
    latest,
    notices: Object.fromEntries(Object.entries(notices).map(([date, notice]) => {
      assert(versions.includes(date), `Unexpected SDK notice for ${date}`);
      return [date, readSdkNotice(notice, date)];
    })),
  };
}
