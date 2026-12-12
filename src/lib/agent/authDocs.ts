/**
 * Markdown documentation for authentication and agent-auth discovery on this site.
 *
 * Concrete REST reads, MCP, and sandbox aliases stay public and keyless. Exact `GET /api/v1`
 * is a protected discovery entry that returns 401 + WWW-Authenticate so agents can walk
 * RFC 9728 → RFC 8414 → anonymous registration → optional public-read token (life.ayushrai pattern).
 *
 * Connects to:
 * - `surfaces.ts` emits `/auth.md` via `agentFiles()`.
 * - `agentAuth.ts` publishes the machine-readable PRM, AS metadata, and endpoints this prose describes.
 */
import { person } from "../../content";

/** Absolute origin without a trailing slash. */
function origin() {
  return person.siteUrl.replace(/\/$/, "");
}

/**
 * Full `/auth.md` body: discovery chain, anonymous method, optional public-read token, and keyless reads.
 * Opens with the `#` heading rather than YAML frontmatter.
 */
export function renderAuthMarkdown(): string {
  const base = origin();
  return `# Authentication

Agents that want the discovery walkthrough should follow this guide. Concrete portfolio reads (\`/api/v1/search\`, \`/api/v1/projects\`, MCP, and \`/api/sandbox/v1/*\`) need **no authentication**. Exact \`GET /api/v1\` answers with \`401\` and a \`WWW-Authenticate\` challenge that points at the protected-resource metadata.

The \`agent_auth\` block in the authorization-server metadata is the machine-readable copy of this page. If this prose and that block disagree, trust the metadata.

## Discover

Fetch the protected-resource metadata:

\`GET ${base}/.well-known/oauth-protected-resource\`

Read \`resource\`, \`authorization_servers\`, \`scopes_supported\`, and \`bearer_methods_supported\`. Then fetch the authorization server named there:

\`GET ${base}/.well-known/oauth-authorization-server\`

Read \`issuer\`, \`token_endpoint\`, \`revocation_endpoint\`, \`registration_endpoint\`, \`grant_types_supported\`, and the whole \`agent_auth\` object: \`skill\`, \`identity_endpoint\`, \`claim_endpoint\`, \`events_endpoint\`, \`identity_types_supported\`, and \`identity_assertion.assertion_types_supported\`.

A protected call without a bearer looks like this:

\`\`\`http
GET /api/v1 HTTP/1.1
Host: www.ayushrai.site
\`\`\`

\`\`\`http
HTTP/1.1 401 Unauthorized
WWW-Authenticate: Bearer resource_metadata="${base}/.well-known/oauth-protected-resource"
\`\`\`

| Resource | URL | Auth |
| --- | --- | --- |
| Protected resource metadata (RFC 9728) | ${base}/.well-known/oauth-protected-resource | None |
| Authorization server metadata (RFC 8414) | ${base}/.well-known/oauth-authorization-server | None |
| This document (\`agent_auth.skill\`) | ${base}/auth.md | None |
| Sandbox index | ${base}/api/sandbox | None |
| OpenAPI | ${base}/openapi.json | None |

## Pick a method

\`identity_types_supported\` lists \`anonymous\`, \`identity_assertion\`, and \`service_auth\`.

Use **anonymous**. This personal portfolio publishes public facts and does not run a private identity provider. \`identity_assertion\` would carry an id-jag (\`urn:ietf:params:oauth:token-type:id-jag\`) inside \`identity_assertion.assertion_types_supported\`, not as a top-level field. This site lists that shape and rejects non-anonymous registration, because it cannot verify assertions. \`service_auth\` is the same: there is no private client secret to accept.

## Register

\`POST\` the \`identity_endpoint\` (\`${base}/agent/identity\`) with the anonymous type:

\`\`\`http
POST /agent/identity HTTP/1.1
Host: www.ayushrai.site
Content-Type: application/json

{"type":"anonymous"}
\`\`\`

The success body tells you to continue at the token endpoint. It does not return a secret.

\`OPTIONS\` on \`identity_endpoint\`, \`claim_endpoint\`, and \`events_endpoint\` answers \`204\`.

### Self-serve client registration (RFC 7591)

OAuth clients that prefer dynamic client registration can \`POST\` to the \`registration_endpoint\` (\`${base}/oauth/register\`). Registration is free and needs no human approval. Only public clients are issued (\`token_endpoint_auth_method\` \`none\`, no \`client_secret\`).

## Claim

Anonymous access has no account to link, so the claim ceremony is a no-op. \`POST\` the \`claim_endpoint\` (\`${base}/agent/claim\`) and read that a claim is not required. Then exchange.

## Exchange

\`POST\` the token endpoint (\`${base}/oauth/token\`):

\`\`\`http
POST /oauth/token HTTP/1.1
Host: www.ayushrai.site
Content-Type: application/json

{"grant_type":"public"}
\`\`\`

\`\`\`json
{"access_token":"public-read","token_type":"Bearer","scope":"portfolio:read","expires_in":3600}
\`\`\`

\`public-read\` is not a secret. It only marks that you completed discovery. Concrete \`/api/v1/search\` and \`/api/v1/projects\` routes still answer without a token. Exact \`GET /api/v1\` is the discovery entry that challenges missing credentials.

## Use the API without a token

Prefer these for day-to-day reads (no \`Authorization\` header):

\`\`\`bash
curl "${base}/api/v1/search?q=open+framework"
curl "${base}/api/v1/projects/overlay-text-box"
curl "${base}/api/sandbox/v1/search?q=agents"
curl -X POST "${base}/api/mcp" -H "Content-Type: application/json" -H "Accept: application/json" \\
  -d '{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-06-18","capabilities":{},"clientInfo":{"name":"example","version":"0.0.1"}}}'
\`\`\`

Sandbox discovery: \`GET ${base}/api/sandbox\` lists the labeled alias endpoints. Responses under \`/api/sandbox/v1/*\` include \`X-Api-Environment: sandbox\`.

Rate limits still apply: 60 requests per 60 seconds per client address (see \`/developers\`).

## Errors

Exact \`GET /api/v1\` returns \`401\` with \`WWW-Authenticate\` when credentials are missing. Other public endpoints return the shared JSON error envelope \`{ "error": { "code", "message", "hint", "docs" } }\` for validation, not-found, method, and rate-limit failures. See \`/openapi.json\` and \`/developers\`.

## Revocation

\`POST\` \`${base}/oauth/revoke\` acknowledges disposal of a \`public-read\` marker. Nothing is stored server-side.

## Contact

Questions about access: ${person.email}. Phone ${person.phoneDisplay}.
`;
}
