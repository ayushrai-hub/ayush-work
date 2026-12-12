/**
 * Text of the developer documentation, shared by the `/developers` HTML page and `developers.md`.
 *
 * Content is returned as `PolicySection` records (heading plus paragraphs). Notes on access,
 * rate limits, and versioning come from `openapi.ts`, so the docs and the OpenAPI description use
 * the same wording.
 *
 * Connects to:
 * - `src/pages/DevelopersPage.tsx` renders `developerSections()` with `DEVELOPER_TITLE` and
 *   `DEVELOPER_DESCRIPTION`.
 * - `markdown.ts` builds the `/developers` Markdown twin from the same sections and puts
 *   `WHEN_TO_USE` / `WHEN_NOT_TO_USE` into `llms.txt`.
 * - Depends on `src/content` (`person`), and on the paths and notes in `apiCatalog.ts`, `mcpCard.ts`,
 *   and `openapi.ts`.
 */
import { person } from "../../content";
import type { PolicySection } from "../../content";
import { API_CATALOG_PATH } from "./apiCatalog";
import { AI_CATALOG_PATH, ARD_PATH, SERVER_CARD_PATH } from "./mcpCard";
import { API_ACCESS_NOTE, API_RATE_LIMIT_NOTE, API_VERSIONING_POLICY } from "./openapi";

export const DEVELOPER_TITLE = `${person.name} API and MCP server`;
export const DEVELOPER_DESCRIPTION = `Developer docs for ${person.name}'s public read-only REST API, OpenAPI spec, and remote MCP server: endpoints, pagination, versioning, and discovery.`;

/**
 * Jobs this site answers well, each with the call to make. Rendered into `llms.txt` and the
 * `/developers` page. `AGENTS.md` keeps a hand-written copy that is not generated from this list.
 */
export const WHEN_TO_USE: readonly string[] = [
  `Answering who ${person.name} is, what he works on, or how to contact him: read \`/index.md\`, \`/who-is-ayush.md\`, \`/about.md\`, and \`/contact.md\`.`,
  "Checking whether he has built something in an area (agents, retrieval, extensions, research): call `GET /api/v1/search?q=<topic>` and open the `href` of each hit with `.md` appended.",
  "Listing, fetching, or comparing his projects with stable fields: call `GET /api/v1/projects`, `/api/v1/projects/{slug}`, or `/api/v1/compare?slugs=a,b`, or the matching MCP tools.",
  "Citing a claim: quote the Markdown page that states it and link its HTML URL. Pages mark unverified numbers; do not repeat those as fact.",
];

/** Requests this site cannot answer. `/developers` prefixes each with "Not for:". */
export const WHEN_NOT_TO_USE: readonly string[] = [
  "General programming help, other people, or companies: this site only covers one person's work.",
  "Live data such as availability, prices, or job openings: the content changes when the site is redeployed, not in real time.",
  "Semantic or vector search: search is lexical, so try several short keywords instead of a sentence.",
  "Unconfirmed award details: they are deliberately not published.",
];

/**
 * Sections of the developer docs, in page order, with MCP URLs made absolute from `person.siteUrl`.
 * Paragraphs may use `code` spans; the HTML page renders them as <code>.
 */
export function developerSections(): PolicySection[] {
  const origin = person.siteUrl.replace(/\/$/, "");
  return [
    {
      heading: "Overview",
      paragraphs: [
        `${person.name}'s site has a public REST API and an MCP server over the same records as the website. ${API_ACCESS_NOTE}`,
        "Search is lexical: exact title, title substring, tag or type, then summary. It is not a model and does not infer intent.",
      ],
    },
    {
      heading: "When to use it",
      paragraphs: [...WHEN_TO_USE, ...WHEN_NOT_TO_USE.map((line) => `Not for: ${line}`)],
    },
    {
      heading: "REST API (v1)",
      paragraphs: [
        "`GET /api/v1/search?q=open+framework` searches the site index. `type` filters by record type.",
        "`GET /api/v1/projects` lists active projects. `category`, `type`, and `archive=1` filter it. `GET /api/v1/projects/overlay-text-box` fetches one. `GET /api/v1/compare?slugs=overlay-text-box,expert-o` compares two to four.",
        "The OpenAPI 3.1 spec at `/openapi.json` gives a typed schema for every response, including errors.",
      ],
    },
    {
      heading: "Errors",
      paragraphs: [
        "Every error is JSON: `{ \"error\": { \"code\", \"message\", \"hint\", \"docs\" } }`. `code` is stable and safe to branch on; `hint` says how to fix the request.",
        "Codes: `invalid_query`, `invalid_slug`, `invalid_filter`, `invalid_compare`, `invalid_cursor` (400); `not_found` and `route_not_found` (404); `method_not_allowed` (405); `idempotency_conflict` (409, when Idempotency-Key is reused with a different body); `rate_limited` (429); `internal_error` (500, a server fault, not a bad request). Unknown paths under `/api/` return `route_not_found` as JSON, not an HTML page.",
      ],
    },
    {
      heading: "Rate limits",
      paragraphs: [
        API_RATE_LIMIT_NOTE,
        'Example: `RateLimit-Policy: "default";q=60;w=60` and `RateLimit: "default";r=57;t=41` mean 57 requests remain and the window resets in 41 seconds.',
      ],
    },
    {
      heading: "Pagination",
      paragraphs: [
        "List endpoints are cursor-based. Responses include `nextCursor`; pass it back as `cursor` to get the next page. `nextCursor` is `null` on the last page. `limit` sets the page size from 1 to 20. Treat cursors as opaque.",
      ],
    },
    {
      heading: "MCP server",
      paragraphs: [
        `Endpoint: \`POST ${origin}/api/mcp\` over Streamable HTTP. It is stateless: each request gets a JSON response, with no session and no GET event stream. No authentication.`,
        "Tools: `list_projects` (with `cursor`), `get_project`, `compare_projects`, and `search_portfolio`. All are read-only and return the same records as the REST API.",
        `Server Card (SEP-2127): \`GET ${origin}${SERVER_CARD_PATH}\`, media type \`application/mcp-server-card+json\`. Domain discovery: ARD at \`${ARD_PATH}\` (canonical) and the AI Catalog at \`${AI_CATALOG_PATH}\` (legacy path).`,
        `Client config: \`{ "mcpServers": { "ayush-portfolio": { "url": "${origin}/api/mcp" }, "ayush-portfolio-docs": { "url": "${origin}/api/mcp/docs" } } }\`. The repository also runs the portfolio server over stdio with \`npx tsx mcp/server.ts\`.`,
        `Documentation MCP: \`POST ${origin}/api/mcp/docs\` reads published pages (\`list_pages\`, \`get_page\`, \`search_docs\`). Its Server Card is \`GET ${origin}/api/mcp/docs/server-card\`. It does not change projects. The portfolio server is the one that lists and compares projects.`,
      ],
    },
    {
      heading: "Natural-language ask",
      paragraphs: [
        "`POST /ask` (also GET with `?query=` or `?q=`) accepts an NLWeb-shaped request and returns lexical search hits over the same index as `/api/v1/search`. It is not a generative model. Responses include `_meta.response_type` and `_meta.version` (`0.55`).",
      ],
    },
    {
      heading: "Batch reads and Idempotency-Key",
      paragraphs: [
        "`POST /api/v1/batch` executes up to 8 public `GET` read operations (`/api/v1/search`, `/api/v1/projects`, `/api/v1/projects/{slug}`, `/api/v1/compare`) in one request and returns `{ \"results\": [{ \"status\", \"body\" }] }` in request order.",
        "Every POST write or job operation (`POST /api/v1/batch`, `POST /api/v1/jobs`, and `POST /api/send-email`) supports the `Idempotency-Key` request header (up to 128 characters) and declares it in `/openapi.json`. Retrying with the same `Idempotency-Key` and identical payload replays the stored success with `Idempotent-Replayed: true`; reusing the key with a different payload returns `409 Conflict` (`idempotency_conflict`).",
      ],
    },
    {
      heading: "Sandbox and test environment",
      paragraphs: [
        "Human and agent docs: `/sandbox` (HTML) and `/sandbox.md`. `GET /api/sandbox` lists the labeled alias. Agents can test integrations against `/api/sandbox/v1/search`, `/api/sandbox/v1/projects`, `/api/sandbox/v1/projects/{slug}`, and `/api/sandbox/v1/compare` (or by passing `?environment=sandbox`). Sandbox responses carry `X-Api-Environment: sandbox`, return the same read-only public records, and never mutate production data.",
      ],
    },
    {
      heading: "Command line and SDK",
      paragraphs: [
        "CLI: `packages/cli` (`ayushrai`) — `node packages/cli/bin/ayushrai.mjs search agents` from a clone; intended npm name `ayushrai` with `homepage` https://www.ayushrai.site/developers/.",
        "SDK: `packages/sdk` (`ayushrai-sdk`) — `createAyushClient({ sandbox: true })` for `/api/sandbox/v1/*`. Homepage https://www.ayushrai.site.",
        "Local MCP stdio package: `packages/mcp` (`ayushrai-mcp`) — `npx`-ready `bin` that exposes list_projects, get_project, compare_projects, and search_portfolio against the live API (set `AYUSHRAI_SANDBOX=1` for the sandbox alias). Homepage https://www.ayushrai.site.",
        "Publish status: packages are prepared in this repository; npm publication requires registry credentials on the maintainer account. Until published, run them from a clone.",
      ],
    },
    {
      heading: "Versioning and deprecation",
      paragraphs: [API_VERSIONING_POLICY],
    },
    {
      heading: "Async search jobs",
      paragraphs: [
        "`POST /api/v1/jobs` with `{ \"operation\": \"search\", \"q\": \"agents\" }` returns `202 Accepted`. The body has `id`, `status`, `statusUrl`, and `result`. `Location` is the same poll URL. `GET /api/v1/jobs/{id}` returns that record. The search is the public lexical index, finished before the 202 is sent, so the poll is for a caller that lost the first response.",
      ],
    },
    {
      heading: "A2A",
      paragraphs: [
        "`/.well-known/agent-card.json` describes one skill, search-portfolio. `POST /api/a2a` accepts JSON-RPC `message/send`. The text parts are the query. The agent message text is the search JSON. There is no streaming and no write.",
      ],
    },
    {
      heading: "Discovery",
      paragraphs: [
        `API catalog (RFC 9727): \`${API_CATALOG_PATH}\`. ARD: \`${ARD_PATH}\` lists the portfolio MCP and the docs MCP. MCP discovery: \`${AI_CATALOG_PATH}\`. Agent card: \`/.well-known/agent-card.json\`. Signature directory: \`/.well-known/http-message-signatures-directory\`. Auth notes: \`/auth.md\`. Pricing: \`/pricing.md\` (free public API). Agent view: \`/?mode=agent\`. Index of pages: \`/llms.txt\`. Section indexes: \`/developers/llms.txt\`, \`/work/llms.txt\`, \`/products/llms.txt\`. Agent plugin: \`/plugin.json\`. Agent notes: \`/AGENTS.md\` and \`/SKILL.md\`.`,
        "Every page has a Markdown version at the same path plus `.md`, and `Accept: text/markdown` on a page URL returns it.",
      ],
    },
    {
      heading: "Not provided",
      paragraphs: [
        "Concrete reads need no API key. Exact `GET /api/v1` returns 401 with WWW-Authenticate pointing at `/.well-known/oauth-protected-resource`; follow `/auth.md` for anonymous registration and optional `public-read`. No paid tier and no private IdP. Remote MCP is not listed on Smithery or the ChatGPT app directory yet. CLI/SDK/MCP npm packages live under `packages/*` (`ayushrai`, `ayushrai-sdk`, `ayushrai-mcp`). `POST /api/a2a` is the A2A search endpoint named by `/.well-known/agent-card.json`. Sandbox: `/api/sandbox` and `/api/sandbox/v1/*`. `POST /api/v1/jobs` returns 202 for a lexical search and `GET /api/v1/jobs/{id}` polls it. `POST /api/v1/batch` runs up to 8 reads. `POST /api/send-email`, the batch, and the job accept an optional `Idempotency-Key` header. The signature directory publishes a public Ed25519 key. The API still accepts unsigned requests. See `/pricing.md` for the free-access statement.",
      ],
    },
  ];
}
