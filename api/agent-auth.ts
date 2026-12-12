/**
 * Serverless entry for agent-auth discovery surfaces and the sandbox index.
 *
 * Host rewrites point `/api/v1`, `/api/sandbox`, `/agent/*`, and `/oauth/*` here with a
 * `?path=` query that restores the public pathname (Vercel/Netlify rewrite destinations lose it).
 *
 * Connects to:
 * - vercel.json / netlify.toml rewrites.
 * - src/lib/agent/agentAuth.ts via agentApiResponse / dispatchAgentApi.
 */
import { agentApiResponse } from "../src/lib/agent/http";
import { clientKeyFrom } from "../src/lib/agent/rateLimit";

/** Headers as a Web Headers object or a Node record. */
type HeaderBag = Headers | Record<string, string | string[] | undefined> | undefined;

/** Reads one header from either shape. */
function headerValue(headers: HeaderBag, name: string): string | undefined {
  if (!headers) return undefined;
  if (typeof (headers as Headers).get === "function") return (headers as Headers).get(name) ?? undefined;
  const record = headers as Record<string, string | string[] | undefined>;
  const value = record[name] ?? record[name.toLowerCase()];
  return Array.isArray(value) ? value[0] : value;
}

/** Node response subset this adapter writes. */
type NodeResponse = {
  status: (code: number) => NodeResponse;
  setHeader: (name: string, value: string) => void;
  end: (body?: string) => void;
};

/** True when the second argument is a writable Node response. */
function isNodeResponse(value: unknown): value is NodeResponse {
  if (!value || typeof value !== "object") return false;
  const candidate = value as Partial<NodeResponse>;
  return typeof candidate.status === "function" && typeof candidate.setHeader === "function" && typeof candidate.end === "function";
}

/**
 * Public pathname from rewrite `?path=`, or from the URL when the client hit the function
 * under an already-correct `/api/v1`, `/api/sandbox`, `/agent/…`, or `/oauth/…` path.
 */
function publicPath(url: URL, query?: Record<string, string | string[] | undefined>): string {
  const fromQuery =
    url.searchParams.get("path") ??
    (typeof query?.path === "string" ? query.path : Array.isArray(query?.path) ? query.path[0] : undefined);
  if (fromQuery && fromQuery.startsWith("/")) {
    return fromQuery.replace(/\/+$/, "") || "/";
  }
  const clean = url.pathname.replace(/\/+$/, "") || "/";
  if (
    clean === "/api/v1" ||
    clean === "/api/sandbox" ||
    clean.startsWith("/agent/") ||
    clean.startsWith("/oauth/")
  ) {
    return clean;
  }
  return "/api/v1";
}

/** Default export for Vercel Node and Netlify Web. */
export default async function handler(request: unknown, response?: unknown) {
  if (typeof Request !== "undefined" && request instanceof Request) {
    const url = new URL(request.url);
    const text = request.method === "POST" ? await request.text() : "";
    const result = agentApiResponse({
      pathname: publicPath(url),
      method: request.method,
      params: url.searchParams,
      origin: request.headers.get("origin"),
      clientKey: clientKeyFrom(request.headers),
      body: text,
    });
    return new Response(result.body, { status: result.status, headers: result.headers });
  }

  const node = request as {
    method?: string;
    url?: string;
    query?: Record<string, string | string[] | undefined>;
    headers?: HeaderBag;
    body?: unknown;
  };
  const url = new URL(node.url || "/api/agent-auth", "https://www.ayushrai.site");
  const body =
    typeof node.body === "string"
      ? node.body
      : node.body != null
        ? JSON.stringify(node.body)
        : "";
  const result = agentApiResponse({
    pathname: publicPath(url, node.query),
    method: node.method || "GET",
    params: url.searchParams,
    origin: headerValue(node.headers, "origin"),
    clientKey: clientKeyFrom(node.headers as Headers | Record<string, string | undefined>),
    body,
  });

  if (isNodeResponse(response)) {
    for (const [key, value] of Object.entries(result.headers)) response.setHeader(key, value);
    response.status(result.status).end(result.body ?? undefined);
    return;
  }
  return new Response(result.body, { status: result.status, headers: result.headers });
}
