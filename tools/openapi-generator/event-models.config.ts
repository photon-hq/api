import { defineConfig } from "@hey-api/openapi-ts";
import { prepareInput, typeResolvers, zodResolvers } from "./zod-resolvers.ts";

const { PHOTON_SDK_DATE: date, PHOTON_SDK_EVENT_SPEC: input } = process.env;
if (!date || !/^\d{4}-\d{2}-\d{2}$/.test(date) || !input) {
  throw new Error("Event type generation requires a dated event model spec");
}

export default defineConfig({
  input,
  parser: { transforms: { readWrite: false }, patch: { input: prepareInput } },
  output: {
    path: `../../packages/typescript/src/${date}/event-models`,
    entryFile: false,
    importFileExtension: ".js",
    tsConfigPath: "../../packages/typescript/tsconfig.json",
  },
  plugins: [
    { name: "@hey-api/typescript", $resolvers: typeResolvers, definitions: { case: "preserve" } },
    { name: "zod", $resolvers: zodResolvers, compatibilityVersion: 4, definitions: { case: "preserve" } },
  ],
});
