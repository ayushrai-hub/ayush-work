/**
 * `/developers`: developer documentation for the public REST API and MCP server.
 *
 * Renders `developerSections()` from src/lib/agent/developerDocs.ts, the same sections the
 * Markdown twin uses, so the HTML and `/developers.md` cannot drift. Backtick spans in those
 * paragraphs become `<code>` via `withCode`. A fixed resource list links the machine-readable
 * discovery files (OpenAPI, API catalog, MCP Server Card, AI Catalog, llms.txt, AGENTS.md, SKILL.md).
 *
 * Connects to:
 * - Routed in src/App.tsx as `developers`; prerendered via STATIC_PAGES in src/lib/publicRoutes.ts.
 * - Content from src/content (`pageUpdatedAt("developers")`) and src/lib/agent/developerDocs.ts
 *   (`DEVELOPER_TITLE`, `DEVELOPER_DESCRIPTION`, `developerSections`); components PageSEO,
 *   PageHeader, Prose, SectionHeading.
 * - Markdown twin `/developers.md` built in `buildPages()` in src/lib/agent/markdown.ts.
 */
import { Link } from "react-router-dom";
import PageHeader from "../../components/editorial/PageHeader";
import Prose from "../../components/editorial/Prose";
import ReadingSurface, {
  type ReadingSurfaceVariant,
} from "../../components/editorial/ReadingSurface";
import SectionHeading from "../../components/editorial/SectionHeading";
import PageSEO from "../../components/site/PageSEO";
import { pageUpdatedAt } from "../../content";
import {
  DEVELOPER_DESCRIPTION,
  DEVELOPER_TITLE,
  developerSections,
} from "../../lib/agent/developerDocs";

/** Splits on backticks and wraps every odd segment in `<code>`. An unmatched backtick codes the rest of the string. */
function withCode(text: string) {
  return text.split("`").map((part, index) =>
    index % 2 === 1 ? <code key={index}>{part}</code> : part,
  );
}

/** Discovery and agent files served by the site or API. Plain `<a>` links because they are not SPA routes. */
const RESOURCES = [
  { href: "/openapi.json", label: "OpenAPI spec" },
  { href: "/.well-known/api-catalog", label: "API catalog" },
  { href: "/.well-known/ard.json", label: "ARD catalog" },
  { href: "/api/mcp/server-card", label: "MCP Server Card" },
  { href: "/api/mcp/docs/server-card", label: "Docs MCP Server Card" },
  { href: "/plugin.json", label: "plugin.json" },
  { href: "/mcp.json", label: "mcp.json" },
  { href: "/.well-known/ai-catalog.json", label: "AI Catalog" },
  { href: "/auth.md", label: "auth.md" },
  { href: "/pricing", label: "Pricing (HTML)" },
  { href: "/pricing.md", label: "pricing.md" },
  { href: "/ask", label: "POST /ask (NLWeb-shaped)" },
  { href: "/?mode=agent", label: "Agent mode JSON" },
  { href: "/llms.txt", label: "llms.txt" },
  { href: "/.well-known/agent-card.json", label: "A2A agent card" },
  { href: "/.well-known/http-message-signatures-directory", label: "Signature directory" },
  { href: "/sandbox", label: "Sandbox docs (HTML)" },
  { href: "/sandbox.md", label: "sandbox.md" },
  { href: "/api/sandbox/v1/search", label: "Sandbox search" },
  { href: "/AGENTS.md", label: "AGENTS.md" },
  { href: "/SKILL.md", label: "SKILL.md" },
  { href: "/skill.md", label: "skill.md (alias)" },
  { href: "/developers/llms.txt", label: "developers/llms.txt" },
  { href: "/docs/llms.txt", label: "docs/llms.txt" },
  { href: "/api/llms.txt", label: "api/llms.txt" },
  { href: "https://github.com/ayushrai-hub/ayush-work", label: "GitHub repository (ayush-work)" },
  { href: "/developers.md", label: "This page as Markdown" },
] as const;

const DEV_TONES: ReadingSurfaceVariant[] = ["blue", "green", "slate", "warm", "violet"];

/** Developers page component. Lazy-loaded by the `developers` route in src/App.tsx. */
export default function DevelopersPage() {
  return (
    <>
      <PageSEO
        title="Ayush Rai API and MCP server"
        description={DEVELOPER_DESCRIPTION}
        path="/developers"
      />
      <div className="site-shell page-section">
        <PageHeader
          label="Developers"
          title={DEVELOPER_TITLE}
          dek="Read-only REST API and MCP server over the same content records as the website. Free, public, and keyless."
          updated={pageUpdatedAt("developers")}
          tone="blue"
        />
        {developerSections().map((section, index) => (
          <section key={section.heading} className="mt-10">
            <SectionHeading title={section.heading} />
            <ReadingSurface variant={DEV_TONES[index % DEV_TONES.length]} rail flush>
              <Prose>
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{withCode(paragraph)}</p>
                ))}
              </Prose>
            </ReadingSurface>
          </section>
        ))}
        <section className="mt-10">
          <SectionHeading title="Resources" />
          <ul className="flex flex-wrap gap-2">
            {RESOURCES.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="btn-action">
                  {item.label}
                </a>
              </li>
            ))}
            <li>
              <Link to="/" className="btn-action">
                Back to the site
              </Link>
            </li>
          </ul>
        </section>
      </div>
    </>
  );
}
