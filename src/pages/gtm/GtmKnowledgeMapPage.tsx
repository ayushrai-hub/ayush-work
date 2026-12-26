/**
 * `/gtm-knowledge-map`: dedicated standalone page for The GTM knowledge map.
 *
 * Presents all 12 GTM domains organized from business fundamentals (01) to technical
 * execution (12), backed by `src/content/domains/gtmKnowledgeMap.ts` and rendered through
 * `GtmKnowledgeMap`. Includes WebPage JSON-LD, a phase architecture summary, cross-links
 * to `/gtm`, `/skills-and-tools`, and `/gtm-revops`, and ContactCta.
 *
 * Connects to:
 * - Routed in src/App.tsx as `gtm-knowledge-map`; prerendered via STATIC_PAGES in
 *   src/lib/publicRoutes.ts.
 * - Linked from HomePage, GtmPage, SiteHeader ("More"), and SiteFooter.
 * - Markdown twin `/gtm-knowledge-map.md` built in `buildPages()` in src/lib/agent/markdown.ts.
 */
import { useState } from "react";
import { Link } from "react-router-dom";
import { Check, Copy, FileCode2, FileText } from "lucide-react";
import PageSEO from "../../components/site/PageSEO";
import ContactCta from "../../components/site/ContactCta";
import PageHeader from "../../components/editorial/PageHeader";
import ReadingSurface from "../../components/editorial/ReadingSurface";
import GtmKnowledgeMap from "../../components/gtm/GtmKnowledgeMap";
import {
  GTM_KNOWLEDGE_MAP_PATH,
  gtmKnowledgeDomains,
  gtmKnowledgeMapMeta,
  gtmKnowledgePhases,
  pageUpdatedAt,
  person,
  renderGtmKnowledgeMapBody,
} from "../../content";
import { canonicalUrl, personId, websiteId } from "../../lib/canonical";
import { gtmKnowledgeMapNode } from "../../lib/structuredData";

/** Dedicated GTM knowledge map page. Lazy-loaded by the `gtm-knowledge-map` route in src/App.tsx. */
export default function GtmKnowledgeMapPage() {
  const [copiedFormat, setCopiedFormat] = useState<"md" | "json" | null>(null);
  const totalTopics = gtmKnowledgeDomains.reduce((sum, d) => sum + d.topics.length, 0);
  const updated = pageUpdatedAt("gtm-knowledge-map");

  const copyPayload = async (format: "md" | "json") => {
    const text =
      format === "md"
        ? `# ${gtmKnowledgeMapMeta.title}\n\n${renderGtmKnowledgeMapBody("##")}\n`
        : JSON.stringify(
            {
              title: gtmKnowledgeMapMeta.title,
              subtitle: gtmKnowledgeMapMeta.subtitle,
              description: gtmKnowledgeMapMeta.dek,
              url: canonicalUrl(GTM_KNOWLEDGE_MAP_PATH),
              updated,
              domains: gtmKnowledgeDomains.map((d) => ({
                number: d.number,
                slug: d.slug,
                title: d.title,
                summary: d.summary,
                phase: d.phase,
                topics: d.topics,
              })),
            },
            null,
            2,
          );
    try {
      await navigator.clipboard.writeText(text);
      setCopiedFormat(format);
      window.setTimeout(() => setCopiedFormat((cur) => (cur === format ? null : cur)), 2000);
    } catch {
      // Clipboard may be unavailable in non-secure contexts; links below remain usable.
    }
  };

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${canonicalUrl(GTM_KNOWLEDGE_MAP_PATH)}#webpage`,
        url: canonicalUrl(GTM_KNOWLEDGE_MAP_PATH),
        name: gtmKnowledgeMapMeta.title,
        description: gtmKnowledgeMapMeta.description,
        dateModified: updated,
        isPartOf: { "@id": websiteId() },
        about: { "@id": personId() },
        mainEntity: { "@id": `${canonicalUrl(GTM_KNOWLEDGE_MAP_PATH)}#knowledge-map` },
      },
      gtmKnowledgeMapNode(),
    ],
  };

  return (
    <>
      <PageSEO
        title={gtmKnowledgeMapMeta.title}
        description={gtmKnowledgeMapMeta.description}
        path={GTM_KNOWLEDGE_MAP_PATH}
        jsonLd={jsonLd}
      />
      <article className="site-shell page-section">
        <PageHeader
          label={gtmKnowledgeMapMeta.subtitle}
          title={gtmKnowledgeMapMeta.title}
          dek={gtmKnowledgeMapMeta.dek}
          updated={updated}
        />

        {/* Four-phase progression overview */}
        <ReadingSurface variant="neutral" rail flush className="mt-8">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <p className="font-mono text-xs uppercase tracking-wider text-ink-faint">
              Four progressive layers · {gtmKnowledgeDomains.length} domains · {totalTopics} topics
            </p>
            <Link to="/gtm" className="btn-action text-xs">
              View full GTM engineering showcase →
            </Link>
          </div>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {gtmKnowledgePhases.map((phase) => (
              <div
                key={phase.id}
                className="border-l-2 border-rule pl-3"
              >
                <p className="font-mono text-xs text-ink-faint">{phase.range}</p>
                <p className="mt-0.5 text-sm font-semibold text-ink">{phase.label}</p>
                <p className="mt-1 text-xs leading-relaxed text-ink-muted">
                  {phase.description}
                </p>
              </div>
            ))}
          </div>
        </ReadingSurface>

        {/* Interactive 12-domain knowledge map */}
        <section className="mt-12" aria-label="12 GTM domains">
          <GtmKnowledgeMap idPrefix="gtm-map" showControls />
        </section>

        {/* Agent & machine-readable access strip */}
        <section
          className="mt-12 border border-rule bg-paper-elevated p-5"
          aria-labelledby="gtm-map-agent-access"
        >
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <p
                id="gtm-map-agent-access"
                className="font-mono text-xs uppercase tracking-wider text-ink-faint"
              >
                Agent &amp; LLM access
              </p>
              <p className="mt-1 text-sm text-ink-muted">
                Copy this map as clean Markdown or JSON, open its{" "}
                <code className="font-mono text-xs text-ink">.md</code> twin, or query it via{" "}
                <code className="font-mono text-xs text-ink">/api/v1/search</code> and MCP{" "}
                <code className="font-mono text-xs text-ink">get_page</code>.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => void copyPayload("md")}
                className="btn-action inline-flex items-center gap-1.5"
              >
                {copiedFormat === "md" ? (
                  <Check className="h-3.5 w-3.5" aria-hidden />
                ) : (
                  <Copy className="h-3.5 w-3.5" aria-hidden />
                )}
                <span>{copiedFormat === "md" ? "Copied Markdown" : "Copy Markdown"}</span>
              </button>
              <button
                type="button"
                onClick={() => void copyPayload("json")}
                className="btn-action inline-flex items-center gap-1.5"
              >
                {copiedFormat === "json" ? (
                  <Check className="h-3.5 w-3.5" aria-hidden />
                ) : (
                  <FileCode2 className="h-3.5 w-3.5" aria-hidden />
                )}
                <span>{copiedFormat === "json" ? "Copied JSON" : "Copy JSON"}</span>
              </button>
              <a
                href={`${GTM_KNOWLEDGE_MAP_PATH}.md`}
                className="btn-action inline-flex items-center gap-1.5"
              >
                <FileText className="h-3.5 w-3.5" aria-hidden />
                <span>.md twin</span>
              </a>
              <Link to={`${GTM_KNOWLEDGE_MAP_PATH}?agent=1`} className="btn-action">
                Agent view
              </Link>
            </div>
          </div>
        </section>

        {/* Related GTM destinations */}
        <nav
          className="mt-14 flex flex-wrap items-center gap-3 border-t border-rule pt-8"
          aria-label="Related GTM pages"
        >
          <Link to="/gtm" className="btn-primary">
            GTM engineering showcase →
          </Link>
          <Link to="/skills-and-tools" className="btn-action">
            Skills &amp; GTM tools
          </Link>
          <Link to="/gtm-revops" className="btn-action">
            GTM &amp; RevOps dossier
          </Link>
          <Link to="/pow/revops-engineering" className="btn-action">
            REVFLOW RevOps workbench
          </Link>
          <Link to="/" className="btn-action">
            Back to homepage
          </Link>
        </nav>

        <ContactCta
          prompt={`Building GTM systems, enrichment pipelines, or RevOps infrastructure across these domains? Reach out at ${person.email} or book a call.`}
        />
      </article>
    </>
  );
}
