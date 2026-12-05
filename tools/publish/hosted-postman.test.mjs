import assert from "node:assert/strict";
import test from "node:test";
import { comparableCollection, compareVersions, hostedVersion, postmanApi, releaseCollection, retryAfterMs, updateCollection, withRetries } from "./hosted-postman.mjs";

const uid = `1-${"a".repeat(8)}-${"a".repeat(4)}-${"a".repeat(4)}-${"a".repeat(4)}-${"a".repeat(12)}`;
const id = uid.slice(2);
const workspaceId = "b".repeat(8) + "-" + "b".repeat(4) + "-" + "b".repeat(4) + "-" + "b".repeat(4) + "-" + "b".repeat(12);

test("release versions compare numerically", () => {
  assert.equal(compareVersions("0.10.0", "0.9.1"), 1);
  assert.equal(compareVersions("0.1.1", "0.1.1"), 0);
  assert.equal(compareVersions("0.1.0", "1.0.0"), -1);
  assert.throws(() => compareVersions("2026-09-26", "0.1.0"), /Not a release version/);
  assert.deepEqual(releaseCollection({ info: { name: "x" }, item: [] }, "0.2.0").info, {
    name: "x", version: "0.2.0", description: "Photon API 0.2.0. Generated from the OpenAPI contract in https://github.com/photon-hq/api.",
  });
  assert.match(releaseCollection({ info: { description: { content: "About.", type: "text/plain" } } }, "0.2.0").info.description, /^Photon API 0\.2\.0\. .*\n\nAbout\.$/s);
  assert.throws(() => releaseCollection({ info: {} }, "v0.2.0"), /Not a release version/);
});

test("the hosted collection never moves backwards and read-back must match", async () => {
  let hosted = { info: { _postman_id: id, description: "Photon API 0.3.0. Generated from the OpenAPI contract in https://github.com/photon-hq/api." }, item: [] };
  const api = async (path, { method = "GET", body } = {}) => {
    if (path.startsWith("/workspaces/")) return { workspace: { visibility: "public", collections: [{ id }] } };
    if (method === "PUT") { hosted = body.collection; return {}; }
    return { collection: hosted };
  };
  const desired = releaseCollection({ info: {}, item: [] }, "0.2.0");
  assert.equal(await updateCollection({ desired, uid, workspaceId, api }), "newer-release-preserved");
  hosted = { info: { _postman_id: id, version: "0.1.9" }, item: [] };
  assert.equal(await updateCollection({ desired, uid, workspaceId, api }), "updated-and-verified");
  assert.equal(await updateCollection({ desired, uid, workspaceId, api }), "already-current");
  hosted = { info: { _postman_id: id, description: desired.info.description }, item: [{ name: "edited" }] };
  await assert.rejects(updateCollection({ desired, uid, workspaceId, api }), /unexpected edits/);
});

test("a collection compares equal to Postman's stored copy of it", () => {
  const sent = releaseCollection({
    info: { name: "Photon API", description: { content: "", type: "text/plain" } },
    event: [],
    variable: [{ key: "baseUrl", value: "https://api.example.test", type: "string" }],
    item: [{
      name: "Accounts", description: "", item: [{
        id: "client-id", name: "Get the account", event: [],
        request: {
          name: "Get the account", method: "GET", body: {},
          description: { content: "Returns the account.", type: "text/plain" },
          header: [{ key: "Idempotency-Key", value: "k", disabled: false, description: { content: "(Required) Key.", type: "text/plain" } }],
          url: { host: ["{{baseUrl}}"], path: ["v1", "accounts", ":id"], query: [], variable: [{ key: "id", value: "1", type: "any" }] },
        },
        response: [{ name: "OK", code: 200, body: "{}", originalRequest: { method: "GET", body: {}, url: { host: ["{{baseUrl}}"], path: ["v1"], query: [] } } }],
      }],
    }],
  }, "0.2.0");
  const stored = {
    info: { _postman_id: "p", name: "Photon API", description: sent.info.description, createdAt: "t", updatedAt: "t", lastUpdatedBy: "1", uid: "1-p" },
    variable: [{ key: "baseUrl", value: "https://api.example.test", type: "string" }],
    item: [{
      name: "Accounts", id: "f", uid: "1-f", item: [{
        id: "r", uid: "1-r", createdAt: "t", updatedAt: "t", name: "Get the account",
        request: {
          method: "GET", description: "Returns the account.",
          header: [{ key: "Idempotency-Key", value: "k", description: "(Required) Key." }],
          url: { raw: "{{baseUrl}}/v1/accounts/:id", host: ["{{baseUrl}}"], path: ["v1", "accounts", ":id"], variable: [{ key: "id", value: "1" }] },
        },
        response: [{ id: "x", uid: "1-x", createdAt: "t", updatedAt: "t", responseTime: null, name: "OK", code: 200, body: "{}", originalRequest: { method: "GET", url: { raw: "{{baseUrl}}/v1", host: ["{{baseUrl}}"], path: ["v1"] } } }],
      }],
    }],
  };
  assert.deepEqual(comparableCollection(stored), comparableCollection(sent));
  assert.equal(hostedVersion(stored), "0.2.0");
  const edited = structuredClone(stored);
  edited.item[0].item[0].request.description = "Changed.";
  assert.notDeepEqual(comparableCollection(edited), comparableCollection(sent));
});

/**
 * A fetch stand-in for the Postman API. `failures` maps "METHOD /resource" to
 * responses or errors returned before the normal answer; a PUT replaces the
 * hosted collection even when its answer is a failure, as a server that
 * applied the update before the client timed out does.
 */
function fakePostman({ hosted, failures = {} }) {
  const calls = [];
  const fetcher = async (url, { method, body }) => {
    const request = `${method} /${new URL(url).pathname.split("/")[1]}`;
    calls.push(request);
    if (method === "PUT") hosted = JSON.parse(body).collection;
    const failure = failures[request]?.shift();
    if (failure instanceof Error) throw failure;
    if (failure) return failure;
    if (request === "GET /workspaces") return Response.json({ workspace: { visibility: "public", collections: [{ id }] } });
    return Response.json(method === "PUT" ? {} : { collection: hosted });
  };
  return { calls, api: postmanApi({ key: "k", fetcher }) };
}

const timeout = () => new DOMException("The operation was aborted due to timeout", "TimeoutError");
const status = (code, headers = {}) => new Response("{}", { status: code, headers });

async function publish(postman, desired, options = {}) {
  const waits = [];
  const result = await withRetries(() => updateCollection({ desired, uid, workspaceId, api: postman.api }),
    { wait: async (ms) => { waits.push(ms); }, random: () => 1, log: () => {}, ...options });
  return { result, waits };
}

test("a timed-out update is retried, and the retry reads the collection again before writing", async () => {
  const desired = releaseCollection({ info: {}, item: [] }, "0.2.0");
  const postman = fakePostman({ hosted: { info: { _postman_id: id, version: "0.1.0" }, item: [] }, failures: { "PUT /collections": [timeout()] } });
  assert.deepEqual(await publish(postman, desired), { result: "already-current", waits: [1000] });
  assert.deepEqual(postman.calls, ["GET /workspaces", "GET /collections", "PUT /collections", "GET /workspaces", "GET /collections"]);
});

test("network errors, 429 and 5xx are retried; 429 waits for Retry-After", async () => {
  const desired = releaseCollection({ info: {}, item: [] }, "0.2.0");
  const postman = fakePostman({ hosted: { info: { _postman_id: id, version: "0.1.0" }, item: [] }, failures: {
    "GET /workspaces": [new TypeError("fetch failed"), status(429, { "Retry-After": "7" })],
    "GET /collections": [status(503)],
  } });
  assert.deepEqual(await publish(postman, desired), { result: "updated-and-verified", waits: [1000, 7000, 4000] });
});

test("other 4xx responses and unexpected edits are never retried", async () => {
  const desired = releaseCollection({ info: {}, item: [] }, "0.2.0");
  for (const code of [400, 401, 403, 404]) {
    const postman = fakePostman({ hosted: { info: { _postman_id: id }, item: [] }, failures: { "GET /collections": [status(code)] } });
    await assert.rejects(publish(postman, desired), new RegExp(`Postman GET /collections failed: HTTP ${code}`));
    assert.deepEqual(postman.calls, ["GET /workspaces", "GET /collections"]);
  }
  const edited = fakePostman({ hosted: { info: { _postman_id: id, description: desired.info.description }, item: [{ name: "edited" }] } });
  await assert.rejects(publish(edited, desired), /unexpected edits/);
  assert.deepEqual(edited.calls, ["GET /workspaces", "GET /collections"]);
});

test("a failed response's body is cancelled before the error is thrown, and a failed cancel changes nothing", async () => {
  for (const code of [503, 404]) {
    const response = status(code);
    await assert.rejects(postmanApi({ key: "k", fetcher: async () => response })("/collections/c"), new RegExp(`HTTP ${code}`));
    assert.equal(response.bodyUsed, true);
  }
  const stuck = { ok: false, status: 429, headers: new Headers({ "Retry-After": "7" }), body: { cancel: async () => { throw new Error("cancel failed"); } } };
  await assert.rejects(postmanApi({ key: "k", fetcher: async () => stuck })("/collections/c"),
    (error) => error.message === "Postman GET /collections failed: HTTP 429" && error.transient === true && error.retryAfterMs === 7000);
});

test("retries stop after four attempts with capped, jittered backoff", async () => {
  const desired = releaseCollection({ info: {}, item: [] }, "0.2.0");
  const postman = fakePostman({ hosted: {}, failures: { "GET /workspaces": [status(502), status(502), status(502), status(502)] } });
  const waits = [];
  await assert.rejects(withRetries(() => updateCollection({ desired, uid, workspaceId, api: postman.api }),
    { wait: async (ms) => { waits.push(ms); }, random: () => 1, maxDelayMs: 3000, log: () => {} }), /HTTP 502/);
  assert.equal(postman.calls.length, 4);
  assert.deepEqual(waits, [1000, 2000, 3000]);
  const retryAfterWaits = [];
  await assert.rejects(withRetries(async () => { throw Object.assign(new Error("busy"), { transient: true, retryAfterMs: 120_000 }); },
    { wait: async (ms) => { retryAfterWaits.push(ms); }, random: () => 0.5, log: () => {} }), /busy/);
  assert.deepEqual(retryAfterWaits, [60_000, 60_000, 60_000], "Retry-After is honoured up to a minute");
});

test("the collection PUT gets a longer timeout than the GETs", async () => {
  const fetcher = (url, { signal }) => new Promise((resolveFetch, reject) => {
    const timer = setTimeout(() => resolveFetch(Response.json({})), 200);
    signal.addEventListener("abort", () => { clearTimeout(timer); reject(signal.reason); });
  });
  const api = postmanApi({ key: "k", fetcher, timeoutMs: 20, putTimeoutMs: 5000 });
  await assert.rejects(api(`/collections/${uid}`), (error) => error.transient && /^Postman GET \/collections failed: .*timeout/.test(error.message));
  assert.deepEqual(await api(`/collections/${uid}`, { method: "PUT", body: {} }), {});
});

test("Retry-After is read as seconds or as an HTTP date", () => {
  assert.equal(retryAfterMs("3"), 3000);
  assert.equal(retryAfterMs("Wed, 02 Dec 2026 10:43:40 GMT", Date.parse("2026-12-02T10:43:33Z")), 7000);
  assert.equal(retryAfterMs(null), undefined);
  assert.equal(retryAfterMs("soon"), undefined);
});
