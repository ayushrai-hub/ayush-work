/**
 * `/sandbox` — human and agent documentation for the public sandbox API alias.
 *
 * Ora and similar scanners look for a verifiable sandbox surface when AGENTS.md
 * mentions sandbox mode. This page documents `/api/sandbox/v1/*`, the
 * `X-Api-Environment: sandbox` header, and how it maps to the same read-only
 * public records (no separate dataset, no writes).
 *
 * Connects to:
 * - App.tsx route; prerendered via STATIC_PAGES
 * - Markdown twin via renderSandboxBody in sandboxDocs.ts
 * - Live endpoints under /api/sandbox/v1/*
 */
import { Link } from "react-router-dom";
import PageHeader from "../../components/editorial/PageHeader";
import Prose from "../../components/editorial/Prose";
import ReadingSurface from "../../components/editorial/ReadingSurface";
import SectionHeading from "../../components/editorial/SectionHeading";
import PageSEO from "../../components/site/PageSEO";
import { pageUpdatedAt, person } from "../../content";

const ENDPOINTS = [
  { href: "/api/sandbox/v1/search?q=agents", label: "GET /api/sandbox/v1/search" },
  { href: "/api/sandbox/v1/projects", label: "GET /api/sandbox/v1/projects" },
  { href: "/api/sandbox/v1/compare?slugs=overlay-text-box,expert-o", label: "GET /api/sandbox/v1/compare" },
] as const;

/** Sandbox environment documentation page. */
export default function SandboxPage() {
  return (
    <>
      <PageSEO
        title="Sandbox API"
        description="Test Ayush Rai's public read-only API through /api/sandbox/v1/* without mutating production data. Responses carry X-Api-Environment: sandbox."
        path="/sandbox"
      />
      <article className="site-shell page-section">
        <PageHeader
          label="Developers"
          title="Sandbox / test environment"
          dek="Exercise the public REST reads under /api/sandbox/v1/* with an explicit sandbox marker. Same published records. No writes. No separate dataset."
          updated={pageUpdatedAt("developers")}
          tone="violet"
        />

        <ReadingSurface variant="neutral" rail flush className="mt-8">
          <Prose>
            <p>
              {person.name}&apos;s API is already public and read-only. The sandbox alias exists so
              agents and integrators can target a clearly labeled test surface. Every successful
              sandbox response includes the header{" "}
              <code>X-Api-Environment: sandbox</code>. Bodies match the corresponding{" "}
              <code>/api/v1/*</code> routes.
            </p>
          </Prose>
        </ReadingSurface>

        <section className="mt-12">
          <SectionHeading title="Endpoints" />
          <ReadingSurface variant="blue" flush className="mt-6">
            <ul className="space-y-3">
              {ENDPOINTS.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="btn-action font-mono text-xs sm:text-sm">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
            <p className="copy-block copy-block--flush mt-4 text-sm">
              Project detail:{" "}
              <code className="font-mono text-xs">GET /api/sandbox/v1/projects/{"{slug}"}</code>.
              You can also pass <code className="font-mono text-xs">?environment=sandbox</code> on
              the live <code className="font-mono text-xs">/api/v1/*</code> paths where documented in
              OpenAPI.
            </p>
          </ReadingSurface>
        </section>

        <section className="mt-12">
          <SectionHeading title="Verify" />
          <ReadingSurface variant="green" flush>
            <Prose>
              <pre className="overflow-x-auto border border-rule bg-paper-elevated p-4 text-xs leading-relaxed">
{`curl -sI "https://www.ayushrai.site/api/sandbox/v1/search?q=agents" \\
  | grep -i x-api-environment
# X-Api-Environment: sandbox`}
              </pre>
              <p>
                Sandbox calls never create, update, or delete records. Contact email remains the only
                write surface and is not aliased under <code>/api/sandbox</code>.
              </p>
            </Prose>
          </ReadingSurface>
        </section>

        <nav className="mt-12 flex flex-wrap gap-2" aria-label="Sandbox related">
          <Link to="/developers" className="btn-action">
            Developers
          </Link>
          <Link to="/pricing" className="btn-action">
            Pricing
          </Link>
          <a href="/openapi.json" className="btn-action">
            OpenAPI
          </a>
          <a href="/AGENTS.md" className="btn-action">
            AGENTS.md
          </a>
          <a href="/sandbox.md" className="btn-action">
            sandbox.md
          </a>
        </nav>
      </article>
    </>
  );
}
