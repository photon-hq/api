// The User-Agent header, tested on the transport so no operation of the contract is involved.
import assert from "node:assert/strict";
import { once } from "node:events";
import { readFileSync } from "node:fs";
import { createServer, type IncomingMessage } from "node:http";
import type { AddressInfo } from "node:net";
import test from "node:test";
import { EventStreamError } from "../src/event-errors.js";
import { createPhotonFetch, type TransportOptions } from "../src/transport.js";
import { userAgentHeader } from "../src/user-agent.js";
import { VERSION } from "../src/version.generated.js";
import { Photon, type PhotonOptions } from "./entry.generated.js";

const { version } = JSON.parse(readFileSync(new URL("../../package.json", import.meta.url), "utf8")) as {
  version: string;
};
const NODE = `photon-api-ts/${version} (${process.platform}; ${process.arch}) node/${process.versions.node}`;

async function sentUserAgent(options: TransportOptions, init?: RequestInit): Promise<string | null> {
  let sent: string | null = null;
  const fetch = createPhotonFetch("2030-01-01", {
    retry: false,
    fetch: async (input, requestInit) => {
      sent = new Request(input, requestInit).headers.get("user-agent");
      return new Response(null, { status: 204 });
    },
    ...options,
  });
  await fetch("https://api.example.test/v1/thing", init);
  return sent;
}

test("the version is the one the build read from package.json", () => {
  assert.equal(VERSION, version);
});

test("Node, Bun and Deno send the SDK, platform and runtime tokens", () => {
  assert.equal(userAgentHeader(), NODE);
  const host = { platform: "darwin", arch: "arm64" };
  assert.equal(userAgentHeader(undefined, { process: { ...host, versions: { node: "24.11.0" } } }),
    `photon-api-ts/${version} (darwin; arm64) node/24.11.0`);
  assert.equal(userAgentHeader(undefined, { process: { ...host, versions: { node: "24.3.0", bun: "1.4.4" } } }),
    `photon-api-ts/${version} (darwin; arm64) bun/1.4.4`);
  assert.equal(userAgentHeader(undefined, { process: { ...host, versions: { node: "24.2.0", deno: "2.7.1" } } }),
    `photon-api-ts/${version} (darwin; arm64) deno/2.7.1`);
});

test("a runtime without process.versions sends the SDK token alone", () => {
  assert.equal(userAgentHeader(undefined, {}), `photon-api-ts/${version}`);
  assert.equal(userAgentHeader("myapp/1.2.3", { navigator: { userAgent: "Cloudflare-Workers" } }),
    `myapp/1.2.3 photon-api-ts/${version}`);
});

test("browsers and browser workers send no User-Agent", () => {
  assert.equal(userAgentHeader("myapp/1.2.3", { window: { document: {} }, navigator: { userAgent: "Mozilla/5.0" } }), undefined);
  assert.equal(userAgentHeader(undefined, { WorkerGlobalScope: class {}, navigator: { userAgent: "Mozilla/5.0" } }), undefined);
  assert.equal(userAgentHeader(undefined, {
    WorkerGlobalScope: class {},
    navigator: { userAgent: "Mozilla/5.0" },
    process: { versions: {} },
  }), undefined);
});

test("a Bun or Deno worker still sends its User-Agent", () => {
  const process = { platform: "linux", arch: "x64", versions: { node: "24.3.0", bun: "1.4.4" } };
  assert.equal(userAgentHeader(undefined, { WorkerGlobalScope: class {}, navigator: { userAgent: "Bun/1.4.4" }, process }),
    `photon-api-ts/${version} (linux; x64) bun/1.4.4`);
});

test("the caller's product tokens go in front, and a blank value adds nothing", () => {
  assert.equal(userAgentHeader("myapp/1.2.3"), `myapp/1.2.3 ${NODE}`);
  assert.equal(userAgentHeader(" myapp/1.2.3 (+https://example.test) "), `myapp/1.2.3 (+https://example.test) ${NODE}`);
  assert.equal(userAgentHeader(""), NODE);
  assert.equal(userAgentHeader("   "), NODE);
});

test("every request carries the User-Agent, with the caller's prefix in front", async () => {
  assert.equal(await sentUserAgent({}), NODE);
  assert.equal(await sentUserAgent({ userAgent: "myapp/1.2.3" }), `myapp/1.2.3 ${NODE}`);
});

test("a User-Agent the caller sets replaces the whole value", async () => {
  const explicit = "custom/9.9";
  assert.equal(await sentUserAgent({ userAgent: "myapp/1.2.3", headers: { "User-Agent": explicit } }), explicit);
  assert.equal(await sentUserAgent({ userAgent: "myapp/1.2.3", headers: async () => new Headers({ "user-agent": explicit }) }), explicit);
  assert.equal(await sentUserAgent({ userAgent: "myapp/1.2.3" }, { headers: { "User-Agent": explicit } }), explicit);
});

test("a custom fetch that sets the User-Agent wins, because it runs last", async () => {
  let sent: string | null = null;
  await sentUserAgent({
    userAgent: "myapp/1.2.3",
    fetch: async (input, init) => {
      const request = new Request(input, init);
      request.headers.set("user-agent", "photon-cli/3.2.0");
      sent = request.headers.get("user-agent");
      return new Response(null, { status: 204 });
    },
  });
  assert.equal(sent, "photon-cli/3.2.0");
});

test("a client created in a browser sends no User-Agent", async () => {
  const scope = globalThis as { window?: unknown };
  scope.window = { document: {} };
  try {
    assert.equal(await sentUserAgent({ userAgent: "myapp/1.2.3" }), null);
  } finally {
    delete scope.window;
  }
});

async function handshakeUserAgents(options: PhotonOptions): Promise<string[]> {
  const server = createServer();
  server.listen(0, "127.0.0.1");
  await once(server, "listening");
  const handshakes: IncomingMessage[] = [];
  server.on("upgrade", (request, socket) => {
    handshakes.push(request);
    socket.end("HTTP/1.1 400 Bad Request\r\nConnection: close\r\n\r\n");
  });
  try {
    const { port } = server.address() as AddressInfo;
    const photon = new Photon({ ...options, baseUrl: `http://127.0.0.1:${port}` });
    await assert.rejects(async () => {
      for await (const _ of photon.events.subscribe({ projectId: "fixture" }));
    }, (error) => error instanceof EventStreamError && error.kind === "connectFailed");
  } finally {
    server.close();
  }
  assert.equal(handshakes.length, 1);
  const { rawHeaders } = handshakes[0]!;
  return rawHeaders.filter((_, index) => index % 2 === 1 && rawHeaders[index - 1]!.toLowerCase() === "user-agent");
}

test("the event WebSocket handshake carries the same User-Agent as requests", async () => {
  assert.deepEqual(await handshakeUserAgents({}), [NODE]);
  assert.deepEqual(await handshakeUserAgents({ userAgent: "myapp/1.2.3" }), [`myapp/1.2.3 ${NODE}`]);
  assert.deepEqual(
    await handshakeUserAgents({ userAgent: "myapp/1.2.3", headers: { "User-Agent": "custom/9.9" } }),
    ["custom/9.9"],
  );
});

test("in Deno the event WebSocket handshake keeps only the runtime's User-Agent", async (t) => {
  const runtime = await handshakeUserAgents({});
  assert.deepEqual(runtime, [NODE]);
  Object.defineProperty(process.versions, "deno", { value: "2.9.9", configurable: true });
  t.after(() => { delete (process.versions as Record<string, string | undefined>).deno; });
  assert.deepEqual(await handshakeUserAgents({}), ["node"]);
  assert.deepEqual(await handshakeUserAgents({ headers: { "User-Agent": "custom/9.9" } }), ["node"]);
});

test("a subscription without process says it needs the Node.js WebSocket", async () => {
  const photon = new Photon({ baseUrl: "http://127.0.0.1:9" });
  const process = Object.getOwnPropertyDescriptor(globalThis, "process")!;
  delete (globalThis as { process?: unknown }).process;
  let failure: unknown;
  try {
    for await (const _ of photon.events.subscribe({ projectId: "fixture" }));
  } catch (error) {
    failure = error;
  } finally {
    Object.defineProperty(globalThis, "process", process);
  }
  assert.ok(failure instanceof EventStreamError);
  assert.equal(failure.kind, "connectFailed");
  assert.match(String(failure.cause), /require the Node\.js WebSocket/);
});
