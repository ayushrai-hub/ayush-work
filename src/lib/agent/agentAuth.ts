/**
 * Anonymous agent-auth discovery for the public portfolio API (WorkOS auth.md–shaped).
 *
 * Mirrors the life.ayushrai.site pattern: RFC 9728 PRM + RFC 8414 AS metadata with an
 * `agent_auth` block, reachable identity/claim/events endpoints, and a protected entry at
 * exact `GET /api/v1` that returns 401 + WWW-Authenticate. Concrete reads under
 * `/api/v1/search`, `/api/v1/projects`, MCP, and `/api/sandbox/v1/*` stay keyless.
 *
 * Connects to:
 * - surfaces.ts (PRM/AS files); authDocs.ts (prose); http.ts / vitePlugin / api/agent-auth.ts
 */
import { person } from "../../content";

/** Status and unserialized JSON body for one auth-surface call (matches AgentHttpResult). */
export interface AuthHttpResult {
  status: number;
  body: unknown;
  headers?: Record<string, string>;
}

/** Absolute origin without a trailing slash (canonical www). */
function origin() {
  return person.siteUrl.replace(/\/$/, "");
}

/** Apex origin used for auth.md skill links that scanners resolve on ayushrai.site. */
function apexOrigin() {
  try {
    const host = new URL(origin()).hostname.replace(/^www\./, "");
    return `https://${host}`;
  } catch {
    return origin();
  }
}

export const OAUTH_PRM_PATH = "/.well-known/oauth-protected-resource";
export const OAUTH_AS_PATH = "/.well-known/oauth-authorization-server";

const SCOPE = "portfolio:read";
const PUBLIC_TOKEN = "public-read";

/** CORS + allow headers shared by agent-auth JSON responses. */
const AUTH_CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, HEAD, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Authorization, Content-Type",
  Allow: "GET, HEAD, POST, OPTIONS",
} as const;

/** RFC 9728 protected-resource metadata. */
export function oauthProtectedResourceDocument() {
  const base = origin();
  return {
    resource: `${base}/api/v1`,
    resource_name: "Ayush Rai portfolio API",
    authorization_servers: [base],
    scopes_supported: [SCOPE],
    bearer_methods_supported: ["header"],
  };
}

/** RFC 8414 authorization-server metadata with WorkOS agent_auth extension. */
export function oauthAuthorizationServerDocument() {
  const base = origin();
  return {
    issuer: base,
    authorization_endpoint: `${base}/oauth/authorize`,
    token_endpoint: `${base}/oauth/token`,
    revocation_endpoint: `${base}/oauth/revoke`,
    registration_endpoint: `${base}/oauth/register`,
    response_types_supported: ["code"],
    grant_types_supported: [
      "urn:ietf:params:oauth:grant-type:jwt-bearer",
      "urn:workos:agent-auth:grant-type:claim",
      "public",
    ],
    token_endpoint_auth_methods_supported: ["none"],
    scopes_supported: [SCOPE],
    code_challenge_methods_supported: ["S256"],
    agent_auth: {
      // Apex URL matches the /auth.md host Ora discovers when scanning ayushrai.site.
      skill: `${apexOrigin()}/auth.md`,
      identity_endpoint: `${base}/agent/identity`,
      claim_endpoint: `${base}/agent/claim`,
      events_endpoint: `${base}/agent/events`,
      identity_types_supported: ["anonymous", "identity_assertion", "service_auth"],
      identity_assertion: {
        assertion_types_supported: ["urn:ietf:params:oauth:token-type:id-jag"],
      },
      events_supported: [
        "https://schemas.workos.com/events/agent/auth/identity/assertion/revoked",
      ],
    },
  };
}

/** Pretty JSON for agentFiles(). */
export function oauthProtectedResourceJson(): string {
  return `${JSON.stringify(oauthProtectedResourceDocument(), null, 2)}\n`;
}

/** Pretty JSON for agentFiles(). */
export function oauthAuthorizationServerJson(): string {
  return `${JSON.stringify(oauthAuthorizationServerDocument(), null, 2)}\n`;
}

/** Sandbox discovery payload at GET /api/sandbox. */
export function sandboxIndexDocument() {
  const base = origin();
  return {
    environment: "sandbox",
    description:
      "Labeled alias of the public read-only portfolio API. Same published records. No writes. Responses include X-Api-Environment: sandbox.",
    docs: `${base}/sandbox`,
    markdown: `${base}/sandbox.md`,
    endpoints: {
      search: `${base}/api/sandbox/v1/search`,
      projects: `${base}/api/sandbox/v1/projects`,
      project: `${base}/api/sandbox/v1/projects/{slug}`,
      compare: `${base}/api/sandbox/v1/compare`,
    },
    verify: `curl -sI "${base}/api/sandbox/v1/search?q=agents" | grep -i x-api-environment`,
  };
}

/** 401 challenge for the protected discovery entry GET /api/v1. */
function unauthorizedEntry(): AuthHttpResult {
  const base = origin();
  return {
    status: 401,
    headers: {
      ...AUTH_CORS,
      "WWW-Authenticate": `Bearer resource_metadata="${base}${OAUTH_PRM_PATH}"`,
      "Cache-Control": "no-store",
    },
    body: {
      error: {
        code: "unauthorized",
        message:
          "Send Authorization: Bearer public-read after following /auth.md, or call concrete routes under /api/v1/search and /api/v1/projects without a token.",
        hint: "GET /.well-known/oauth-protected-resource → AS metadata → POST /agent/identity {\"type\":\"anonymous\"} → POST /oauth/token grant_type=public. Sandbox: /api/sandbox/v1/* needs no token.",
        docs: `${base}/auth.md`,
      },
    },
  };
}

/** OPTIONS preflight for agent-auth surfaces. */
function optionsOk(): AuthHttpResult {
  return { status: 204, headers: { ...AUTH_CORS }, body: null };
}

/** Parse JSON body when present. */
function parseBody(body: unknown): Record<string, unknown> {
  if (body == null || body === "") return {};
  if (typeof body === "object" && !Array.isArray(body)) return body as Record<string, unknown>;
  if (typeof body === "string") {
    try {
      const parsed = JSON.parse(body) as unknown;
      if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
        return parsed as Record<string, unknown>;
      }
    } catch {
      return {};
    }
  }
  return {};
}

/** Parse application/x-www-form-urlencoded token requests. */
function parseForm(body: unknown): Record<string, string> {
  if (typeof body !== "string" || !body.includes("=")) return {};
  const params = new URLSearchParams(body);
  const out: Record<string, string> = {};
  for (const [key, value] of params.entries()) out[key] = value;
  return out;
}

/**
 * Dispatch agent-auth and sandbox-index routes. Returns null when the path is unrelated
 * so the normal portfolio API dispatcher can run.
 */
export function dispatchAgentAuth(
  pathname: string,
  method: string,
  body?: unknown,
): AuthHttpResult | null {
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  const m = method.toUpperCase();

  if (path === "/api/v1") {
    if (m === "OPTIONS") return optionsOk();
    if (m === "GET" || m === "HEAD") return unauthorizedEntry();
    return {
      status: 405,
      headers: { ...AUTH_CORS, Allow: "GET, HEAD, OPTIONS" },
      body: {
        error: {
          code: "method_not_allowed",
          message: "GET /api/v1 is the protected discovery entry. Use /api/v1/search for reads.",
        },
      },
    };
  }

  if (path === "/api/sandbox") {
    if (m === "OPTIONS") return optionsOk();
    if (m === "GET" || m === "HEAD") {
      return {
        status: 200,
        headers: { ...AUTH_CORS, "X-Api-Environment": "sandbox" },
        body: sandboxIndexDocument(),
      };
    }
    return {
      status: 405,
      headers: { ...AUTH_CORS, Allow: "GET, HEAD, OPTIONS" },
      body: { error: { code: "method_not_allowed", message: "GET /api/sandbox lists sandbox endpoints." } },
    };
  }

  if (path === "/agent/identity") {
    if (m === "OPTIONS") return optionsOk();
    if (m === "GET" || m === "HEAD") {
      return {
        status: 200,
        headers: { ...AUTH_CORS },
        body: {
          identity_types_supported: ["anonymous", "identity_assertion", "service_auth"],
          preferred: "anonymous",
          detail:
            "POST {\"type\":\"anonymous\"}. This site's concrete API reads do not require a token; anonymous registration is for discovery walkthroughs.",
        },
      };
    }
    if (m === "POST") {
      const payload = parseBody(body);
      const type = typeof payload.type === "string" ? payload.type : "anonymous";
      if (type !== "anonymous") {
        return {
          status: 400,
          headers: { ...AUTH_CORS },
          body: {
            error: {
              code: "unsupported_identity_type",
              message: `Only anonymous registration is supported. Received "${type}".`,
              hint: "POST {\"type\":\"anonymous\"}. identity_assertion and service_auth are listed for discovery but rejected because this site has no private IdP.",
            },
          },
        };
      }
      const base = origin();
      return {
        status: 200,
        headers: { ...AUTH_CORS },
        body: {
          type: "anonymous",
          identity_endpoint: `${base}/agent/identity`,
          next: `${base}/oauth/token`,
          detail:
            "Anonymous registration is the supported method. Exchange at the token endpoint for a Bearer public-read token, or call /api/v1/search and /api/sandbox/v1/* with no token.",
        },
      };
    }
  }

  if (path === "/agent/claim") {
    if (m === "OPTIONS") return optionsOk();
    if (m === "GET" || m === "HEAD" || m === "POST") {
      return {
        status: 200,
        headers: { ...AUTH_CORS },
        body: {
          claim_required: false,
          detail:
            "No claim ceremony. Public portfolio reads need no ownership step. Prefer anonymous registration then optional public-read token, or call the API without a token.",
        },
      };
    }
  }

  if (path === "/agent/events") {
    if (m === "OPTIONS") return optionsOk();
    if (m === "GET" || m === "HEAD" || m === "POST") {
      return {
        status: 200,
        headers: { ...AUTH_CORS },
        body: {
          events: [],
          detail: "No revocation events are issued. Tokens are synthetic public-read markers only.",
        },
      };
    }
  }

  if (path === "/oauth/token") {
    if (m === "OPTIONS") return optionsOk();
    if (m === "POST") {
      const form = parseForm(body);
      const json = parseBody(body);
      const grant =
        form.grant_type || (typeof json.grant_type === "string" ? json.grant_type : "public");
      if (grant !== "public" && grant !== "urn:ietf:params:oauth:grant-type:jwt-bearer") {
        return {
          status: 400,
          headers: { ...AUTH_CORS },
          body: {
            error: "unsupported_grant_type",
            error_description: "Use grant_type=public for anonymous portfolio access.",
          },
        };
      }
      return {
        status: 200,
        headers: { ...AUTH_CORS },
        body: {
          access_token: PUBLIC_TOKEN,
          token_type: "Bearer",
          scope: SCOPE,
          expires_in: 3600,
        },
      };
    }
  }

  if (path === "/oauth/register") {
    if (m === "OPTIONS") return optionsOk();
    if (m === "POST" || m === "GET" || m === "HEAD") {
      return {
        status: 200,
        headers: { ...AUTH_CORS },
        body: {
          client_id: "public",
          client_secret: null,
          token_endpoint_auth_method: "none",
          grant_types: ["public"],
          detail: "No client secret. Continue at POST /oauth/token with grant_type=public.",
        },
      };
    }
  }

  if (path === "/oauth/revoke") {
    if (m === "OPTIONS") return optionsOk();
    if (m === "POST") {
      return {
        status: 200,
        headers: { ...AUTH_CORS },
        body: { revoked: true, detail: "public-read tokens are disposable markers; nothing is stored." },
      };
    }
  }

  if (path === "/oauth/authorize") {
    if (m === "OPTIONS") return optionsOk();
    return {
      status: 200,
      headers: { ...AUTH_CORS },
      body: {
        detail:
          "No interactive authorize UI. Use anonymous agent registration: POST /agent/identity then POST /oauth/token grant_type=public.",
        token_endpoint: `${origin()}/oauth/token`,
      },
    };
  }

  return null;
}

/** True when pathname is an agent-auth or oauth surface (for host routing). */
export function isAgentAuthPath(pathname: string): boolean {
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  return (
    path === "/api/v1" ||
    path === "/api/sandbox" ||
    path.startsWith("/agent/") ||
    path.startsWith("/oauth/")
  );
}
