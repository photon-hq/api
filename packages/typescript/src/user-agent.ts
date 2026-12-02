import { VERSION } from "./version.generated.js";

/** The globals the User-Agent depends on, as the runtime may or may not define them. */
export interface UserAgentScope {
  window?: { document?: unknown };
  WorkerGlobalScope?: unknown;
  navigator?: { userAgent?: unknown };
  process?: {
    platform?: unknown;
    arch?: unknown;
    versions?: Readonly<Record<string, string | undefined>>;
  };
}

/**
 * The User-Agent the client sends, in RFC 9110 product syntax: the caller's
 * product tokens first, then `photon-api-ts/<version> (<os>; <arch>)
 * <runtime>/<version>`. A runtime without `process` (Cloudflare Workers
 * without nodejs_compat) gets `photon-api-ts/<version>` alone. Undefined in a
 * web page or a browser worker, even one with a bundler's `process` shim:
 * browsers keep their own User-Agent, because Chromium drops one a script sets
 * and in Firefox it is not a CORS-safelisted header, so it would add a
 * preflight.
 */
export function userAgentHeader(
  product?: string,
  scope: UserAgentScope = globalThis as UserAgentScope,
): string | undefined {
  if (scope.window?.document !== undefined) return undefined;
  const host = scope.process;
  const versions = host?.versions;
  const runtime = versions?.bun !== undefined
    ? `bun/${versions.bun}`
    : versions?.deno !== undefined
      ? `deno/${versions.deno}`
      : versions?.node !== undefined ? `node/${versions.node}` : undefined;
  if (
    runtime === undefined &&
    typeof scope.WorkerGlobalScope === "function" &&
    scope.navigator?.userAgent !== "Cloudflare-Workers"
  ) return undefined;
  const sdk = runtime !== undefined && typeof host?.platform === "string" && typeof host.arch === "string"
    ? `photon-api-ts/${VERSION} (${host.platform}; ${host.arch}) ${runtime}`
    : `photon-api-ts/${VERSION}`;
  const caller = product?.trim();
  return caller ? `${caller} ${sdk}` : sdk;
}
