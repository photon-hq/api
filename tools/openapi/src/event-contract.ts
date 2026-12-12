import { resolve } from "node:path";
import { datedContractPaths } from "./contract-paths.js";
import { assert, readJson, type JsonObject, type JsonValue } from "./shared.js";

export interface EventVariant {
  source: string | { ref: string };
  ref: string;
  dataRef: string;
}

export interface EventContract {
  apiVersion: string;
  contractsVersion: string;
  schemaRevision: string;
  envelope: string;
  events: { type: string; ref: string; variants: EventVariant[] }[];
  $schema: string;
  $defs: Record<string, JsonObject>;
}

export function eventBindings(contract: EventContract) {
  return contract.events.map(({ type, ref, variants }) => {
    const reader = contract.$defs[ref.split("/").at(-1)!];
    assert(reader, `Missing reader for ${type}`);
    const openSource = Array.isArray(reader.anyOf) && reader.anyOf.some((branch) =>
      branch !== null && typeof branch === "object" && !Array.isArray(branch) && Array.isArray(branch.allOf));
    const bindings = variants.map(({ source, ref }) => ({
      model: ref.split("/").at(-1)!,
      source: typeof source === "string" ? source : null,
    }));
    assert(bindings.filter(({ source }) => source === null).length <= 1, `Multiple open source patterns for ${type}`);
    return { type, openSource, variants: bindings };
  });
}

export async function readEventContract(
  root: string,
  date: string,
  lane: Parameters<typeof datedContractPaths>[1],
  contractsVersion: string,
): Promise<EventContract> {
  const { events } = datedContractPaths(date, lane);
  const contract = await readJson<EventContract>(resolve(root, events));
  assert(contract.apiVersion === date, `Expected event contract date ${date} in ${events}`);
  assert(contract.contractsVersion === contractsVersion, `Refresh ${events} with the configured Contracts version`);
  assert(/^[0-9a-f]{64}$/.test(contract.schemaRevision), `Missing Contracts schema revision in ${events}`);
  return contract;
}

export function eventModelSpec(contract: EventContract): JsonObject {
  const defs: Record<string, JsonObject> = Object.create(null);
  function visit(ref: string): string {
    assert(/^#\/\$defs\/[A-Za-z0-9_]+$/.test(ref), `Event schema ref must be local: ${ref}`);
    const name = ref.slice("#/$defs/".length);
    if (!Object.hasOwn(defs, name)) {
      const schema = contract.$defs[name];
      assert(schema, `Missing event definition ${name}`);
      defs[name] = {};
      defs[name] = project(schema) as JsonObject;
    }
    return `#/components/schemas/${name}`;
  }

  function project(node: JsonValue): JsonValue {
    if (Array.isArray(node)) return node.map(project);
    if (node === null || typeof node !== "object") return node;
    return Object.fromEntries(Object.entries(node).map(([key, value]) => [
      key, key === "$ref" && typeof value === "string" ? visit(value) : project(value),
    ]));
  }

  for (const event of contract.events) {
    for (const variant of event.variants) visit(variant.ref);
  }
  return {
    openapi: "3.1.0",
    info: { title: "Photon Events", version: contract.apiVersion },
    paths: {},
    components: { schemas: defs },
    "x-photon-event-bindings": eventBindings(contract),
  };
}
