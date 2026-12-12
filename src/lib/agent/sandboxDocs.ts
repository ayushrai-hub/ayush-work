/**
 * Markdown twin body for `/sandbox` — sandbox API documentation.
 *
 * Connects to:
 * - markdown.ts buildPages; SandboxPage HTML twin
 */
import { person } from "../../content";

/** Absolute origin without a trailing slash. */
function origin() {
  return person.siteUrl.replace(/\/$/, "");
}

/** Full `/sandbox.md` body for agents and scanners verifying a sandbox surface. */
export function renderSandboxBody(): string {
  const base = origin();
  return `# Sandbox / test environment

HTML twin: ${base}/sandbox/

${person.name}'s public API is read-only. The sandbox alias lets agents exercise the same published records under a labeled test path without risk of mutation.

## How to reach it

- \`GET ${base}/api/sandbox\` — JSON index of sandbox endpoints (no token)
- \`GET ${base}/api/sandbox/v1/search?q=agents\`
- \`GET ${base}/api/sandbox/v1/projects\`
- \`GET ${base}/api/sandbox/v1/projects/{slug}\`
- \`GET ${base}/api/sandbox/v1/compare?slugs=overlay-text-box,expert-o\`

Successful responses under \`/api/sandbox/v1/*\` include \`X-Api-Environment: sandbox\`. Bodies match the corresponding \`/api/v1/*\` routes. There is no separate dataset and no write under this prefix.

## Verify

\`\`\`bash
curl -sI "${base}/api/sandbox/v1/search?q=agents" | grep -i x-api-environment
# X-Api-Environment: sandbox
\`\`\`

## Related

- Developers: ${base}/developers/
- Pricing (free): ${base}/pricing/
- OpenAPI: ${base}/openapi.json
- Agent guide: ${base}/AGENTS.md
`;
}
