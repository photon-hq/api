// Contract-dependent client behavior is tested on the feature-coverage fixture
// (tools/conformance/fixtures/tests/typescript), so a schema sync cannot break it.
import assert from "node:assert/strict";
import test from "node:test";
import { API_VERSION, Photon, TEST_API_VERSION, type PhotonNamespaces } from "./entry.generated.js";

import { createPhotonFetch as versionedFetch, IDEMPOTENT_OPERATION_HEADER, idempotencyKeySent } from "../src/transport.js";
import { RpcInvoker } from "../src/client.js";
import { ApiVersionRetiredError, InvalidApiVersionError, TransportError } from "../src/errors.js";

const UUID_V4 = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;
const createPhotonFetch = versionedFetch.bind(undefined, TEST_API_VERSION);

test("the dated entry point exports its API date as a string literal", () => {
  const version: typeof TEST_API_VERSION = API_VERSION;
  assert.equal(version, TEST_API_VERSION);
});

for (const [status, code, ErrorType, reason] of [
  [400, "INVALID_API_VERSION", InvalidApiVersionError, "not supported"],
  [410, "RETIRED_API_VERSION", ApiVersionRetiredError, "retired"],
] as const) {
  test(`HTTP ${status} names the requested and supported API versions (${reason})`, async () => {
    const invoker = new RpcInvoker({}, {}, {}, { apiVersion: "2099-01-01" });
    for (const supportedVersions of [["2026-07-01", "2027-01-15"], undefined]) {
      const problem = { code, detail: "The version must match a catalog entry exactly.", supportedVersions };
      const response = Response.json(problem, { status, headers: { "Photon-Version": "2026-07-01" } });
      const call = invoker.data("fixture", () => ({ error: problem, response }), {}, undefined, undefined);
      await assert.rejects(call, (error: unknown) => {
        assert.ok(error instanceof ErrorType);
        assert.equal(error.message, `Photon rejected API version 2099-01-01 (${reason}).` +
          (supportedVersions ? " Supported: 2026-07-01, 2027-01-15." : "") +
          " Import the client from a supported dated entry point.");
        assert.equal(error.requested, "2099-01-01");
        assert.deepEqual(error.supportedVersions, supportedVersions ?? []);
        assert.ok(error.origin.kind === "http");
        assert.equal(error.origin.error.status, status);
        assert.equal(error.origin.error.body, problem);
        assert.equal(error.origin.error.message, problem.detail);
        return true;
      });
    }
  });
}

test("the public client exposes every generated namespace in data and raw modes", () => {
  const photon = new Photon();
  const namespaces: PhotonNamespaces = photon;
  for (const name of Object.keys(photon.raw) as Array<keyof PhotonNamespaces>) {
    assert.ok(namespaces[name], `Missing data namespace: ${name}`);
    assert.deepEqual(Object.keys(namespaces[name]), Object.keys(photon.raw[name]));
  }
});

test("transport auto-generates per-call UUIDv4 for idempotent operations and preserves caller keys", async () => {
  const seen: string[] = [];
  const photonFetch = createPhotonFetch({
    headers: { "PHOTON-VERSION": "different-client-version" },
    retry: { baseDelayMs: 1, maximumDelayMs: 1 },
    fetch: async (input, init) => {
      const request = new Request(input, init);
      assert.equal(request.headers.get(IDEMPOTENT_OPERATION_HEADER), null);
      assert.equal(request.headers.get("Photon-Version"), TEST_API_VERSION);
      seen.push(request.headers.get("idempotency-key") ?? "");
      if (seen.length === 1) return new Response(null, { status: 503, headers: { "Retry-After": "0" } });
      if (seen.length === 3) throw new Error("connection reset");
      if (seen.length === 5) return new Response(null, { status: 429, headers: { "Retry-After": "0" } });
      return new Response(null, { status: 204 });
    },
  });

  // Omitted key -> UUIDv4 generated once and reused across 503 retry.
  const r1 = await photonFetch("https://isolated.example/v1/items", {
    method: "POST",
    headers: { [IDEMPOTENT_OPERATION_HEADER]: "1" },
  });
  assert.equal(r1.status, 204);

  // Empty key -> fresh UUIDv4 generated once and reused across network error retry.
  const r2 = await photonFetch("https://isolated.example/v1/items", {
    method: "POST",
    headers: { [IDEMPOTENT_OPERATION_HEADER]: "1", "Idempotency-Key": "" },
  });
  assert.equal(r2.status, 204);

  // Caller-supplied key -> preserved verbatim across 429 retry.
  const r3 = await photonFetch("https://isolated.example/v1/items", {
    method: "POST",
    headers: { [IDEMPOTENT_OPERATION_HEADER]: "1", "Idempotency-Key": "caller-key-1" },
  });
  assert.equal(r3.status, 204);

  assert.equal(seen.length, 6);
  assert.match(seen[0]!, UUID_V4);
  assert.equal(seen[0], seen[1]);
  assert.match(seen[2]!, UUID_V4);
  assert.equal(seen[2], seen[3]);
  assert.notEqual(seen[0], seen[2]);
  assert.equal(seen[4], "caller-key-1");
  assert.equal(seen[5], "caller-key-1");

  // Dynamic header provider changing on retry does not replace the generated or first-attempt key.
  let providerCalls = 0;
  const dynamicSeen: Array<[string | null, string | null]> = [];
  const dynamicFetch = createPhotonFetch({
    headers: () => {
      providerCalls += 1;
      return providerCalls === 1
        ? { Authorization: "Bearer tok-1" }
        : { Authorization: "Bearer tok-2", "Idempotency-Key": "late-provider-key" };
    },
    retry: { baseDelayMs: 1, maximumDelayMs: 1 },
    fetch: async (input, init) => {
      const req = new Request(input, init);
      dynamicSeen.push([req.headers.get("idempotency-key"), req.headers.get("authorization")]);
      if (dynamicSeen.length === 1) return new Response(null, { status: 503, headers: { "Retry-After": "0" } });
      return new Response(null, { status: 204 });
    },
  });
  await dynamicFetch("https://isolated.example/v1/items", {
    method: "POST",
    headers: { [IDEMPOTENT_OPERATION_HEADER]: "1" },
  });
  assert.equal(dynamicSeen.length, 2);
  assert.match(dynamicSeen[0]![0] ?? "", UUID_V4);
  assert.equal(dynamicSeen[0]![0], dynamicSeen[1]![0]);
  assert.deepEqual([dynamicSeen[0]![1], dynamicSeen[1]![1]], ["Bearer tok-1", "Bearer tok-2"]);
});

test("transport retries keyless PUT and DELETE but not unkeyed POST or PATCH", async () => {
  for (const method of ["PUT", "DELETE"] as const) {
    for (const failure of [503, 429, "network"] as const) {
      let attempts = 0;
      const photonFetch = createPhotonFetch({
        retry: { baseDelayMs: 1, maximumDelayMs: 1 },
        fetch: async (input, init) => {
          attempts += 1;
          const request = new Request(input, init);
          assert.equal(request.headers.get("idempotency-key"), null);
          if (attempts === 1) {
            if (failure === "network") throw new Error("reset");
            return new Response(null, { status: failure, headers: { "Retry-After": "0" } });
          }
          return new Response(null, { status: 204 });
        },
      });
      const response = await photonFetch("https://isolated.example/v1/resource", { method });
      assert.equal(response.status, 204);
      assert.equal(attempts, 2);
    }
  }

  for (const method of ["POST", "PATCH"] as const) {
    let statusAttempts = 0;
    const statusFetch = createPhotonFetch({
      retry: { baseDelayMs: 1, maximumDelayMs: 1 },
      fetch: async (input, init) => {
        statusAttempts += 1;
        assert.equal(new Request(input, init).headers.get("idempotency-key"), null);
        return new Response(null, { status: 503, headers: { "Retry-After": "0" } });
      },
    });
    const response = await statusFetch("https://isolated.example/v1/resource", { method });
    assert.equal(response.status, 503);
    assert.equal(statusAttempts, 1);

    let netAttempts = 0;
    const netFetch = createPhotonFetch({
      retry: { baseDelayMs: 1, maximumDelayMs: 1 },
      fetch: async () => {
        netAttempts += 1;
        throw new Error("reset");
      },
    });
    await assert.rejects(netFetch("https://isolated.example/v1/resource", { method }), TransportError);
    assert.equal(netAttempts, 1);
  }
});

test("transport retries a keyed 409 IDEMPOTENCY_REQUEST_IN_PROGRESS with the same key and nothing else", async () => {
  const problem = (code: string) =>
    new Response(JSON.stringify({ code }), {
      status: 409,
      headers: { "Content-Type": "application/problem+json", "Retry-After": "0" },
    });
  const seen: Array<string | null> = [];
  let replies: Response[] = [];
  const photonFetch = createPhotonFetch({
    retry: { baseDelayMs: 1, maximumDelayMs: 1 },
    fetch: async (input, init) => {
      seen.push(new Request(input, init).headers.get("idempotency-key"));
      return replies.shift() ?? new Response(null, { status: 204 });
    },
  });
  const keyed = { method: "POST", headers: { [IDEMPOTENT_OPERATION_HEADER]: "1", "Idempotency-Key": "key-1" } };

  replies = [problem("IDEMPOTENCY_REQUEST_IN_PROGRESS")];
  const retried = await photonFetch("https://isolated.example/v1/items", keyed);
  assert.equal(retried.status, 204);
  assert.deepEqual(seen, ["key-1", "key-1"]);
  assert.equal(idempotencyKeySent(retried), "key-1");

  seen.length = 0;
  replies = [problem("IDEMPOTENCY_KEY_REUSED")];
  const reused = await photonFetch("https://isolated.example/v1/items", keyed);
  assert.equal(reused.status, 409);
  assert.equal(((await reused.json()) as { code: string }).code, "IDEMPOTENCY_KEY_REUSED");
  assert.deepEqual(seen, ["key-1"]);

  seen.length = 0;
  replies = [problem("IDEMPOTENCY_REQUEST_IN_PROGRESS")];
  const unkeyed = await photonFetch("https://isolated.example/v1/items", { method: "PUT" });
  assert.equal(unkeyed.status, 409);
  assert.deepEqual(seen, [null]);
  assert.equal(idempotencyKeySent(unkeyed), undefined);
});

test("transport errors carry the Idempotency-Key that was sent", async () => {
  const photonFetch = createPhotonFetch({
    retry: { maxAttempts: 2, baseDelayMs: 1, maximumDelayMs: 1 },
    fetch: async () => {
      throw new Error("connection reset");
    },
  });
  await assert.rejects(
    photonFetch("https://isolated.example/v1/items", {
      method: "POST",
      headers: { [IDEMPOTENT_OPERATION_HEADER]: "1", "Idempotency-Key": "key-2" },
    }),
    (error: unknown) => error instanceof TransportError && error.idempotencyKey === "key-2",
  );
});

test("transport errors keep the latest response's Photon-Version without inventing an echo", async () => {
  const cases: [echoes: (string | null)[], expected: string | undefined][] = [
    [[], undefined],
    [["2099-01-01"], "2099-01-01"],
    [["2099-01-01", "2099-02-01"], "2099-02-01"],
    [["2099-01-01", null], undefined],
  ];
  for (const [echoes, expected] of cases) {
    let attempts = 0;
    const photonFetch = createPhotonFetch({
      retry: { maxAttempts: echoes.length + 1, baseDelayMs: 1, maximumDelayMs: 1 },
      fetch: async () => {
        const echo = echoes[attempts++];
        if (echo === undefined) throw new Error("connection reset");
        const headers = new Headers({ "Retry-After": "0" });
        if (echo !== null) headers.set("pHoToN-vErSiOn", echo);
        return new Response(null, { status: 503, headers });
      },
    });
    await assert.rejects(
      photonFetch("https://isolated.example/v1/items"),
      (error: unknown) => error instanceof TransportError && error.photonVersion === expected,
    );
    assert.equal(attempts, echoes.length + 1);
  }
});

test("a configured 409 status still retries only a keyed IDEMPOTENCY_REQUEST_IN_PROGRESS", async () => {
  let calls = 0;
  const photonFetch = createPhotonFetch({
    retry: { statuses: [409, 503], baseDelayMs: 1, maximumDelayMs: 1 },
    fetch: async () => {
      calls += 1;
      return Response.json({ code: "WIDGET_CONFLICT" }, { status: 409, headers: { "Retry-After": "0" } });
    },
  });
  const keyed = await photonFetch("https://isolated.example/v1/items", {
    method: "POST",
    headers: { [IDEMPOTENT_OPERATION_HEADER]: "1", "Idempotency-Key": "key-3" },
  });
  const unkeyed = await photonFetch("https://isolated.example/v1/items/1", { method: "PUT" });
  assert.equal(keyed.status, 409);
  assert.equal(unkeyed.status, 409);
  assert.equal(calls, 2);
});
