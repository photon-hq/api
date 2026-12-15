import assert from "node:assert/strict";
import test from "node:test";
import { noticeText, readSdkInventory, sdkInventory } from "./sdk-inventory.js";

test("public SDK inventory preserves the catalog's notice data", () => {
  const output = sdkInventory({
    versions: ["2026-07-01", "2026-08-01", "2026-09-01", "2026-10-28"],
    documentVersion: "2026-09-01",
    latest: "2026-09-01",
    notices: {
      "2026-07-01": { kind: "retirement", retiresOn: "2027-01-15" },
      "2026-10-28": { kind: "preview" },
    },
  });
  assert.deepEqual(output, {
    versions: ["2026-07-01", "2026-08-01", "2026-09-01", "2026-10-28"],
    latest: "2026-09-01",
    notices: {
      "2026-07-01": { kind: "retirement", retiresOn: "2027-01-15" },
      "2026-10-28": { kind: "preview" },
    },
  });
  assert.deepEqual(readSdkInventory(JSON.parse(JSON.stringify(output))), output);
  assert.throws(() => readSdkInventory({ ...output, notices: { "2026-04-01": output.notices["2026-10-28"] } }),
    /Unexpected SDK notice/);
  assert.throws(() => readSdkInventory({ ...output, notices: { "2026-09-01": { kind: "retirement", retiresOn: "soon" } } }),
    /Invalid SDK notice/);
  assert.throws(() => readSdkInventory({ ...output, notices: { "2026-10-28": { kind: "preview", text: "Preview" } } }),
    /Invalid SDK notice/);
});

test("notice text is rendered from the typed data", () => {
  assert.equal(noticeText("2026-07-01", { kind: "retirement", retiresOn: "2027-01-15" }),
    "Photon API 2026-07-01 retires on 2027-01-15. Pin a newer date.");
  assert.equal(noticeText("2026-10-28", { kind: "preview" }),
    "Preview API date: this entry point may have breaking changes in a minor release.");
});
