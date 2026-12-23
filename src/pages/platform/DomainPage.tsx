/**
 * Domain dossier pages: `/ai-engineering/data` and its siblings `/ai-engineering/{llm-evaluation,
 * rlhf,llm-systems,agents,rag}`, `/software-engineering`, `/gtm-revops`, `/software-services`,
 * `/experience`, and `/open-source`. AI engineering routes render inside AiEngineeringLayout.
 *
 * Renders each `DomainRecord` in full engineering depth:
 * - Breadcrumbs, PageHeader, and evidence level badge
 * - Sticky jump navigation across the domain sections
 * - "Numbers in the game" verifiable repository/test stat grid
 * - Concise 3-stage journey card ("How we started", "The grind", "What we achieved")
 * - Primary visual gallery artifact (`MediaGallery`)
 * - Structured table of skills (`skillsTable`: skill, category, tools, repository proof, trade-off, status)
 * - In-depth core domain benchmarks & harnesses table (`coreBenchmarks`: link, what it does, domain, category, metrics, trade-offs)
 * - 2–3 scalable proof-of-work solutions (`solutions`: What, How, Why, Where, For Whom, Impact, Trade-off, visuals, and architecture flow)
 * - Loom / YouTube walkthrough embed (`VideoEmbed`)
 * - Human & Agent Discovery card (`.md` twin, `/api/v1/search`, MCP tool call, POW workbenches, keywords)
 * - Child sub-domains ("In this section"), concise prose sections, experience/repo lists, evidence, related links, reading, and named gaps.
 *
 * Connects to:
 * - Routed in src/App.tsx under AiEngineeringLayout (`ai-engineering/*` dossiers) and SiteLayout
 *   (`software-engineering`, `gtm-revops`, `software-services`, `experience`, `open-source`).
 *   Every `domains[].path` is prerendered and listed in the sitemap via src/lib/publicRoutes.ts.
 * - Content from src/content (`getDomainByPath`, `childDomains`, `evidenceLevelLabels`,
 *   `domainSkillStatusLabels` from domains.ts; `experience`, `products`, `projects`, `person`,
 *   `pageUpdatedAt("domains")`) and src/lib/canonical.ts.
 * - Markdown twins `<path>.md` built from `renderDomainBody` in `buildPages()` in src/lib/agent/markdown.ts.
 */
import { Link, useLocation } from "react-router-dom";
import PageSEO from "../../components/site/PageSEO";
import ContactCta from "../../components/site/ContactCta";
import PageHeader from "../../components/editorial/PageHeader";
import Prose from "../../components/editorial/Prose";
import ReadingSurface from "../../components/editorial/ReadingSurface";
import {
  DomainCanvas,
  bandClass,
  heroBandClass,
  toneBandClass,
  type DomainKey,
} from "../../components/editorial/domainSurfaces";
import MediaFrame from "../../components/editorial/MediaFrame";
import SectionHeading from "../../components/editorial/SectionHeading";
import MediaGallery from "../../components/editorial/MediaGallery";
import VideoEmbed from "../../components/editorial/VideoEmbed";
import NotFoundPage from "../main/NotFoundPage";
import {
  aiEngToolGroups,
  childDomains,
  domainSkillStatusLabels,
  evidenceLevelLabels,
  experience,
  getDomainByPath,
  getRecordVisuals,
  pageUpdatedAt,
  toolLogoUrl,
  person,
  products,
  projects,
} from "../../content";
import type { DomainSkillRow } from "../../content";
import { canonicalUrl, personId, websiteId } from "../../lib/canonical";
import { softwareServicesFaqNode, softwareServicesNode } from "../../lib/structuredData";

/** Maps a domain dossier path to a primary visual record slug in `src/content/visuals.ts`. */
const DOMAIN_VISUAL_SLUG: Record<string, string> = {
  "/gtm-revops": "revenueroles",
  "/ai-engineering/data": "revenue-intelligence-engine",
  "/ai-engineering/llm-evaluation": "gtm-strato",
  "/ai-engineering/rlhf": "aiworks-leads",
  "/ai-engineering/llm-systems": "medvoice",
  "/ai-engineering/agents": "relationship-intelligence-engine",
  "/ai-engineering/rag": "mailu",
  "/software-engineering": "revenueroles",
  "/software-services": "praful-h",
  "/experience": "revenueroles",
  "/open-source": "gtm-strato",
};

/**
 * Link for evidence, related, benchmark, solution, and further-reading entries.
 * Absolute `http` URLs open in a new tab; site paths use a router `Link`.
 */
function CrumbLink({ href, children }: { href: string; children: string }) {
  if (href.startsWith("http")) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className="btn-action">
        {children}
      </a>
    );
  }
  return (
    <Link to={href} className="btn-action">
      {children}
    </Link>
  );
}

/** Small bordered status badge for a row in the domain skills table. */
function SkillStatusBadge({ status }: { status: DomainSkillRow["status"] }) {
  return (
    <span className="inline-block border border-rule px-2 py-0.5 font-mono text-xs text-ink-faint">
      {domainSkillStatusLabels[status]}
    </span>
  );
}

/** Domain dossier component, selected by pathname. Lazy-loaded by the domain routes in src/App.tsx. */
export default function DomainPage() {
  const { pathname } = useLocation();
  const page = getDomainByPath(pathname);
  if (!page) return <NotFoundPage />;

  const isAiMicrosite = page.path.startsWith("/ai-engineering");
  const crumbs = isAiMicrosite
    ? [{ name: "AI Engineering", path: "/ai-engineering" }]
    : [{ name: "Home", path: "/" }];
  const parts = page.path.split("/").filter(Boolean);
  let acc = "";
  for (const part of parts) {
    acc += `/${part}`;
    if (acc === "/ai-engineering") continue;
    const match = getDomainByPath(acc);
    crumbs.push({ name: match?.title ?? part, path: acc });
  }

  /** Topic children hang under /ai-engineering/; the data dossier is a sibling, not a parent. */
  const children =
    page.path === "/ai-engineering/data"
      ? childDomains("/ai-engineering").filter((child) => child.path !== page.path)
      : childDomains(page.path);
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${canonicalUrl(page.path)}#webpage`,
        url: canonicalUrl(page.path),
        name: page.h1,
        description: page.description,
        dateModified: pageUpdatedAt("domains"),
        isPartOf: { "@id": websiteId() },
        about: { "@id": personId() },
      },
      ...(page.path === "/software-services"
        ? [softwareServicesNode(), softwareServicesFaqNode()]
        : []),
      {
        "@type": "BreadcrumbList",
        itemListElement: crumbs.map((crumb, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: crumb.name,
          item: canonicalUrl(crumb.path),
        })),
      },
    ],
  };

  const repos = page.path === "/open-source" ? uniqueRepos() : [];
  const surfaceDomain: DomainKey = page.path === "/ai-engineering/agents" ? "agents" : "dossier";

  return (
    <>
      <PageSEO
        title={page.title}
        description={page.description}
        path={page.path}
        jsonLd={jsonLd}
      />
      <DomainCanvas domain={surfaceDomain}>
      <article className="site-shell page-section domain-page" data-domain={surfaceDomain}>
        <header className={heroBandClass(surfaceDomain)}>
        <nav aria-label="Breadcrumb" className="mb-5">
          <ol className="flex flex-wrap gap-x-2 gap-y-1 text-sm text-ink-muted">
            {crumbs.map((crumb, index) => (
              <li key={crumb.path} className="flex items-center gap-2">
                {index > 0 && <span aria-hidden="true">/</span>}
                {index === crumbs.length - 1 ? (
                  <span className="text-ink">{crumb.name}</span>
                ) : (
                  <Link to={crumb.path} className="btn-action">
                    {crumb.name}
                  </Link>
                )}
              </li>
            ))}
          </ol>
        </nav>
        <PageHeader
          label={page.label}
          title={page.h1}
          dek={page.dek}
          updated={pageUpdatedAt("domains")}
        />
        <p className="label">{evidenceLevelLabels[page.evidenceLevel]}</p>
        </header>

        <nav
          className="page-toc flex flex-wrap gap-2 text-sm"
          aria-label="Domain sections"
        >
          <a href="#domain-journey" className="px-2 py-1 text-ink-muted hover:text-ink">
            Journey &amp; numbers
          </a>
          <a href="#domain-skills" className="px-2 py-1 text-ink-muted hover:text-ink">
            Skills table ({page.skillsTable.length})
          </a>
          <a href="#domain-benchmarks" className="px-2 py-1 text-ink-muted hover:text-ink">
            Core benchmarks ({page.coreBenchmarks.length})
          </a>
          <a href="#domain-solutions" className="px-2 py-1 text-ink-muted hover:text-ink">
            Scalable POW solutions ({page.solutions.length})
          </a>
          <a href="#domain-walkthrough" className="px-2 py-1 text-ink-muted hover:text-ink">
            Video walkthrough
          </a>
          <a href="#domain-agent-access" className="px-2 py-1 text-ink-muted hover:text-ink">
            Agent &amp; human search
          </a>
          <a href="#domain-evidence" className="px-2 py-1 text-ink-muted hover:text-ink">
            Evidence &amp; gaps
          </a>
        </nav>

        {page.stats.length > 0 && (
          <section id="domain-stats" className={bandClass(surfaceDomain, "domain-stats")} aria-label="Numbers in the game">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {page.stats.map((stat) => (
                <div key={stat.label} className="border border-rule bg-paper-elevated p-4">
                  <p className="font-display text-2xl text-ink">{stat.value}</p>
                  <p className="mt-1 font-mono text-xs font-medium text-ink">{stat.label}</p>
                  <p className="mt-1.5 text-xs text-ink-muted leading-relaxed">{stat.context}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        <section id="domain-journey" className={bandClass(surfaceDomain, "domain-journey")}>
          <SectionHeading number="01" title="The journey: how we started, the grind, what we achieved" />
          <div className="grid gap-4 md:grid-cols-3">
            <div className="gtm-stage gtm-stage--business border p-5">
              <p className="font-mono text-xs text-ink-faint">01 · How we started</p>
              <p className="mt-2 text-sm text-ink-muted leading-relaxed">{page.journey.started}</p>
            </div>
            <div className="gtm-stage gtm-stage--discovery border p-5">
              <p className="font-mono text-xs text-ink-faint">02 · The grind</p>
              <p className="mt-2 text-sm text-ink-muted leading-relaxed">{page.journey.grind}</p>
            </div>
            <div className="gtm-stage gtm-stage--intel border p-5">
              <p className="font-mono text-xs text-ink-faint">03 · What we achieved</p>
              <p className="mt-2 text-sm text-ink leading-relaxed">{page.journey.achieved}</p>
            </div>
          </div>
        </section>

        {(() => {
          const visualSlug = DOMAIN_VISUAL_SLUG[page.path];
          const visuals = visualSlug ? getRecordVisuals(visualSlug) : undefined;
          if (!visuals || visuals.gallery.length === 0) return null;
          return (
            <section className={toneBandClass("slate")} aria-label={`${page.title} visual evidence`}>
              <MediaGallery
                items={visuals.gallery}
                heading="Primary system artifact"
                ariaLabel={`${page.title} primary system artifact`}
              />
            </section>
          );
        })()}

        {children.length > 0 && (
          <section className={toneBandClass("neutral")}>
            <SectionHeading title="In this section" />
            <ul className="copy-block copy-block--flush max-w-measure divide-y divide-rule">
              {children.map((child) => (
                <li key={child.path}>
                  <Link
                    to={child.path}
                    className="group flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
                  >
                    <span className="font-display text-lg text-ink group-hover:text-accent">
                      {child.title}
                    </span>
                    <span className="text-sm text-ink-muted sm:max-w-xs sm:text-right">
                      {child.dek}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        {page.path === "/ai-engineering/data" && (
          <section className={toneBandClass("blue")} aria-labelledby="ai-tools-visual-heading">
            <div className="flex flex-wrap items-end justify-between gap-4 border-b border-rule pb-3">
              <div>
                <p className="font-mono text-xs text-ink-faint">Visual directory</p>
                <h2
                  id="ai-tools-visual-heading"
                  className="mt-1 font-display text-2xl text-ink md:text-[1.75rem]"
                >
                  Skills &amp; tools (card view)
                </h2>
                <ReadingSurface variant="neutral" flush className="mt-2">
                  <p className="max-w-measure text-sm text-ink-muted">
                    Same card language as GTM Skills &amp; Tools. The full evidence table stays below.
                  </p>
                </ReadingSurface>
              </div>
              <Link to="/ai-engineering/skills" className="btn-primary">
                Open skills directory
              </Link>
            </div>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {aiEngToolGroups
                .flatMap((group) => group.items)
                .filter((item) => item.status === "shipped")
                .slice(0, 6)
                .map((item) => (
                  <li
                    key={item.name}
                    className="flex gap-3 border border-rule bg-paper-elevated p-4 transition-colors hover:border-ink-faint"
                  >
                    <img
                      src={toolLogoUrl(item.domain)}
                      alt=""
                      width={28}
                      height={28}
                      className="mt-0.5 h-7 w-7 shrink-0 rounded-sm bg-paper object-contain"
                      loading="lazy"
                      decoding="async"
                    />
                    <div className="min-w-0">
                      <p className="font-medium text-ink">{item.name}</p>
                      <p className="mt-1 text-sm leading-relaxed text-ink-muted">{item.note}</p>
                    </div>
                  </li>
                ))}
            </ul>
          </section>
        )}

        {page.skillsTable.length > 0 && (
          <section id="domain-skills" className={bandClass(surfaceDomain, "domain-skills")}>
            <SectionHeading number="02" title="Table of skills & engineering depth" />
            <ReadingSurface variant="neutral" flush className="mb-5">
              <p className="max-w-measure text-sm text-ink-muted">
                Every skill listed below names the category, tools, repository or role proof, and the
                engineering trade-off accepted in code.
              </p>
            </ReadingSurface>
            <div className="overflow-x-auto border border-rule">
              <table className="w-full border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-rule bg-paper-elevated">
                    <th scope="col" className="px-4 py-3 font-mono text-xs font-medium text-ink">
                      Skill / capability
                    </th>
                    <th scope="col" className="px-4 py-3 font-mono text-xs font-medium text-ink">
                      Category
                    </th>
                    <th scope="col" className="px-4 py-3 font-mono text-xs font-medium text-ink">
                      Tools &amp; stack
                    </th>
                    <th scope="col" className="px-4 py-3 font-mono text-xs font-medium text-ink">
                      Depth &amp; repository proof
                    </th>
                    <th scope="col" className="px-4 py-3 font-mono text-xs font-medium text-ink">
                      Engineering trade-off
                    </th>
                    <th scope="col" className="px-4 py-3 font-mono text-xs font-medium text-ink">
                      Status
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-rule">
                  {page.skillsTable.map((row) => (
                    <tr key={row.skill} className="align-top">
                      <th scope="row" className="px-4 py-3.5 font-medium text-ink">
                        {row.skill}
                      </th>
                      <td className="px-4 py-3.5 font-mono text-xs text-ink-faint">
                        {row.category}
                      </td>
                      <td className="px-4 py-3.5 font-mono text-xs text-ink-muted">{row.tools}</td>
                      <td className="px-4 py-3.5 text-ink-muted">{row.depthAndProof}</td>
                      <td className="px-4 py-3.5 text-ink-muted">{row.tradeoff}</td>
                      <td className="px-4 py-3.5 whitespace-nowrap">
                        <SkillStatusBadge status={row.status} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {page.coreBenchmarks.length > 0 && (
          <section id="domain-benchmarks" className={bandClass(surfaceDomain, "domain-benchmarks")}>
            <SectionHeading number="03" title="Core domain benchmarks, harnesses & specs" />
            <ReadingSurface variant="neutral" flush className="mb-5">
              <p className="max-w-measure text-sm text-ink-muted">
                Direct links to the evaluation benchmarks, scoring engines, or verification harnesses
                for this domain: what each does, its category, verifiable metrics, and trade-offs.
              </p>
            </ReadingSurface>
            <div className="overflow-x-auto border border-rule">
              <table className="w-full border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-rule bg-paper-elevated">
                    <th scope="col" className="px-4 py-3 font-mono text-xs font-medium text-ink">
                      Benchmark / harness
                    </th>
                    <th scope="col" className="px-4 py-3 font-mono text-xs font-medium text-ink">
                      What it does
                    </th>
                    <th scope="col" className="px-4 py-3 font-mono text-xs font-medium text-ink">
                      Domain &amp; category
                    </th>
                    <th scope="col" className="px-4 py-3 font-mono text-xs font-medium text-ink">
                      Numbers &amp; metrics
                    </th>
                    <th scope="col" className="px-4 py-3 font-mono text-xs font-medium text-ink">
                      Trade-off
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-rule">
                  {page.coreBenchmarks.map((b) => (
                    <tr key={b.name} className="align-top">
                      <th scope="row" className="px-4 py-3.5 font-medium text-ink">
                        <CrumbLink href={b.href}>{b.name}</CrumbLink>
                      </th>
                      <td className="px-4 py-3.5 text-ink-muted">{b.whatItDoes}</td>
                      <td className="px-4 py-3.5 font-mono text-xs text-ink-muted">
                        <span className="block text-ink">{b.domain}</span>
                        <span className="text-ink-faint">{b.category}</span>
                      </td>
                      <td className="px-4 py-3.5 font-mono text-xs text-ink">{b.metrics}</td>
                      <td className="px-4 py-3.5 text-ink-muted">{b.tradeoff}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {page.solutions.length > 0 && (
          <section id="domain-solutions" className={bandClass(surfaceDomain, "domain-solutions")}>
            <SectionHeading number="04" title="Scalable solutions & live proof of work" />
            <ReadingSurface variant="neutral" flush className="mb-6">
              <p className="max-w-measure text-sm text-ink-muted">
                In plain terms: what we built, how it works under the hood, why we built it, where it
                runs, who uses it, the verified impact, and the trade-offs we accepted.
              </p>
            </ReadingSurface>
            <ol className="space-y-12">
              {page.solutions.map((sol, idx) => {
                const visuals = sol.visualSlug ? getRecordVisuals(sol.visualSlug) : undefined;
                return (
                  <li
                    key={sol.slug}
                    id={`solution-${sol.slug}`}
                    className="scroll-mt-24 border-t border-rule pt-8"
                  >
                    <div className="flex flex-wrap items-baseline gap-3">
                      <span className="font-mono text-xs text-ink-faint">0{idx + 1}</span>
                      <h3 className="font-display text-2xl text-ink">{sol.title}</h3>
                      <span className="inline-block border border-rule px-2 py-0.5 font-mono text-xs text-ink-muted">
                        {sol.badge}
                      </span>
                    </div>

                    <div className="mt-5 grid gap-4 border border-rule bg-paper-elevated p-5 md:grid-cols-2 lg:grid-cols-3">
                      <div>
                        <h4 className="label mb-1">What we did</h4>
                        <p className="text-sm text-ink-muted leading-relaxed">{sol.what}</p>
                      </div>
                      <div>
                        <h4 className="label mb-1">How we built it</h4>
                        <p className="text-sm text-ink-muted leading-relaxed">{sol.how}</p>
                      </div>
                      <div>
                        <h4 className="label mb-1">Why it matters</h4>
                        <p className="text-sm text-ink-muted leading-relaxed">{sol.why}</p>
                      </div>
                      <div>
                        <h4 className="label mb-1">Where it lives</h4>
                        <p className="text-sm text-ink-muted leading-relaxed">{sol.where}</p>
                      </div>
                      <div>
                        <h4 className="label mb-1">For whom</h4>
                        <p className="text-sm text-ink-muted leading-relaxed">{sol.forWhom}</p>
                      </div>
                      <div>
                        <h4 className="label mb-1">Impact &amp; verified numbers</h4>
                        <p className="text-sm text-ink leading-relaxed">{sol.impact}</p>
                      </div>
                    </div>

                    <ReadingSurface variant="warm" flush className="mt-3">
                      <p className="text-sm text-ink-muted">
                        <span className="label mr-2">Trade-off</span>
                        {sol.tradeoff}
                      </p>
                    </ReadingSurface>

                    {visuals && (visuals.gallery.length > 0 || visuals.diagram) && (
                      <div className="mt-6 grid gap-6 lg:grid-cols-2">
                        {visuals.gallery.length > 0 && (
                          <MediaGallery
                            items={visuals.gallery}
                            heading="System screens & artifacts"
                            ariaLabel={`${sol.title} visual artifacts`}
                          />
                        )}
                        {visuals.diagram && (
                          <div>
                            <h4 className="label mb-3">Architecture &amp; data flow</h4>
                            <pre className="overflow-x-auto border border-rule bg-paper-elevated p-4 font-mono text-xs leading-relaxed text-ink">
                              {visuals.diagram}
                            </pre>
                          </div>
                        )}
                      </div>
                    )}

                    {sol.links.length > 0 && (
                      <nav
                        className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm"
                        aria-label={`${sol.title} links`}
                      >
                        {sol.links.map((link) => (
                          <CrumbLink key={`${link.href}-${link.label}`} href={link.href}>
                            {link.label}
                          </CrumbLink>
                        ))}
                      </nav>
                    )}
                  </li>
                );
              })}
            </ol>
          </section>
        )}

        <section
          id="domain-walkthrough"
          className={bandClass(surfaceDomain, "domain-walkthrough")}
          aria-labelledby="domain-video-heading"
        >
          <SectionHeading number="05" title="Video walkthrough (Loom / YouTube)" />
          <p id="domain-video-heading" className="sr-only">
            {page.walkthrough.title}
          </p>
          <VideoEmbed
            url={page.walkthrough.url}
            title={page.walkthrough.title}
            plannedTopics={page.walkthrough.plannedTopics}
            slot={page.walkthrough.slot}
          />
        </section>

        <section id="domain-agent-access" className={bandClass(surfaceDomain, "domain-agent-access")}>
          <SectionHeading number="06" title="How humans & AI agents find, search, and verify this domain" />
          <div className="border border-rule bg-paper-elevated p-5">
            <div className="grid gap-4 md:grid-cols-3">
              <div>
                <p className="label mb-1">Markdown twin (.md)</p>
                <a
                  href={page.agentAccess.markdownPath}
                  className="font-mono text-xs link-accent break-all"
                >
                  {page.agentAccess.markdownPath}
                </a>
                <p className="mt-1 text-xs text-ink-muted">
                  Or send <code>Accept: text/markdown</code> to <code>{page.path}</code>.
                </p>
              </div>
              <div>
                <p className="label mb-1">Lexical search API</p>
                <a
                  href={page.agentAccess.searchQuery}
                  className="font-mono text-xs link-accent break-all"
                >
                  GET {page.agentAccess.searchQuery}
                </a>
                <p className="mt-1 text-xs text-ink-muted">
                  Free, unauthenticated JSON API (60 req/60s draft-11 RateLimit).
                </p>
              </div>
              <div>
                <p className="label mb-1">Streamable HTTP MCP call</p>
                <code className="block font-mono text-xs text-ink break-all">
                  {page.agentAccess.mcpTool}
                </code>
                <p className="mt-1 text-xs text-ink-muted">
                  POST <code>/api/mcp</code> or <code>/api/mcp/docs</code> ·{" "}
                  <Link to="/developers" className="btn-action">
                    Developer docs
                  </Link>
                </p>
              </div>
            </div>

            {page.agentAccess.powRoutes.length > 0 && (
              <div className="mt-4 border-t border-rule pt-4">
                <p className="label mb-2">Interactive proof-of-work workbenches</p>
                <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
                  {page.agentAccess.powRoutes.map((route) => (
                    <li key={route.href}>
                      <CrumbLink href={route.href}>{route.label}</CrumbLink>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {page.agentAccess.keywords.length > 0 && (
              <div className="mt-4 border-t border-rule pt-4">
                <p className="label mb-2">Domain keywords &amp; search tokens</p>
                <div className="flex flex-wrap gap-1.5">
                  {page.agentAccess.keywords.map((kw) => (
                    <span
                      key={kw}
                      className="border border-rule bg-paper px-2 py-0.5 font-mono text-xs text-ink-muted"
                    >
                      {kw}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>

        {page.sections.map((section) => (
          <section key={section.heading} className={bandClass(surfaceDomain, "domain-prose")}>
            <h2 className="font-display text-2xl text-ink">{section.heading}</h2>
            <ReadingSurface variant="neutral" rail flush className="mt-4">
              <Prose>
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph} className="mt-4 first:mt-0">
                    {paragraph}
                  </p>
                ))}
              </Prose>
            </ReadingSurface>
            {section.diagram && (
              <MediaFrame aspect="auto" className="mt-4 overflow-hidden">
                <pre className="overflow-x-auto bg-paper-elevated p-4 font-mono text-xs leading-relaxed text-ink">
                  {section.diagram}
                </pre>
              </MediaFrame>
            )}
            {section.bullets && (
              <ReadingSurface variant="blue" flush className="mt-4">
                <ul className="list-disc space-y-2 pl-5 text-ink-muted">
                  {section.bullets.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </ReadingSurface>
            )}
          </section>
        ))}

        {page.path === "/experience" && (
          <section className={bandClass(surfaceDomain, "domain-prose")}>
            <SectionHeading title="Roles" />
            <ul className="grid list-none grid-cols-1 gap-5 md:grid-cols-2 md:gap-6">
              {experience.map((role) => (
                <li id={role.slug} key={role.slug} className="min-w-0 scroll-mt-24">
                  <ReadingSurface variant="neutral" rail flush>
                    <h3 className="font-display text-xl text-ink">{role.title}</h3>
                    <p className="meta-row mt-1">
                      <span>{role.organization}</span>
                      <span aria-hidden="true">·</span>
                      <span>{role.location}</span>
                    </p>
                    <p className="mt-3 text-ink-muted leading-relaxed">{role.narrative}</p>
                  </ReadingSurface>
                </li>
              ))}
            </ul>
          </section>
        )}

        {page.path === "/open-source" && (
          <section className={bandClass(surfaceDomain, "domain-prose")}>
            <SectionHeading title="Repositories already linked from this site" />
            <ul className="copy-block copy-block--flush max-w-measure divide-y divide-rule">
              {repos.map((repo) => (
                <li key={repo.href} className="py-4">
                  <a
                    href={repo.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-action font-medium"
                  >
                    {repo.label}
                  </a>
                  <p className="mt-1 text-sm text-ink-muted">{repo.note}</p>
                </li>
              ))}
            </ul>
          </section>
        )}

        <section id="domain-evidence" className={bandClass(surfaceDomain, "domain-evidence")}>
          <SectionHeading number="07" title="Evidence" />
          <ul className="copy-block copy-block--flush max-w-measure divide-y divide-rule">
            {page.evidence.map((item) => (
              <li key={`${item.href}-${item.label}`} className="py-4">
                <CrumbLink href={item.href}>{item.label}</CrumbLink>
                {item.note && <p className="mt-1 text-sm text-ink-muted">{item.note}</p>}
              </li>
            ))}
          </ul>
        </section>

        {page.related.length > 0 && (
          <section className={bandClass(surfaceDomain, "domain-prose")}>
            <SectionHeading title="Related" />
            <ul className="flex flex-wrap gap-x-5 gap-y-2">
              {page.related.map((item) => (
                <li key={item.href}>
                  <CrumbLink href={item.href}>{item.label}</CrumbLink>
                </li>
              ))}
            </ul>
          </section>
        )}

        {page.reading.length > 0 && (
          <section className={toneBandClass("neutral")}>
            <SectionHeading title="Further reading" />
            <ul className="max-w-measure space-y-3">
              {page.reading.map((item) => (
                <li key={item.href}>
                  <CrumbLink href={item.href}>{item.label}</CrumbLink>
                  {item.note && (
                    <ReadingSurface variant="neutral" flush className="mt-1">
                      <p className="text-sm text-ink-muted">{item.note}</p>
                    </ReadingSurface>
                  )}
                </li>
              ))}
            </ul>
          </section>
        )}

        {page.gaps.length > 0 && (
          <section className={toneBandClass("rose")}>
            <SectionHeading title="Gaps" />
            <ReadingSurface variant="rose" flush>
              <ul className="max-w-measure list-disc space-y-2 pl-5 text-ink-muted">
                {page.gaps.map((gap) => (
                  <li key={gap}>{gap}</li>
                ))}
              </ul>
            </ReadingSurface>
          </section>
        )}

        <ContactCta
          prompt={`For collaboration on ${inSentence(page.title)}, use contact, resume, or Calendly. Email ${person.email}.`}
        />
      </article>
      </DomainCanvas>
    </>
  );
}

/**
 * A title as it reads mid-sentence: only a leading capital followed by a lowercase letter is
 * lowered, so acronyms such as "AI", "LLM", and "GTM" keep their case.
 */
function inSentence(title: string): string {
  return /^[A-Z][a-z]/.test(title) ? title[0].toLowerCase() + title.slice(1) : title;
}

/** Repository links for `/open-source`: product GitHub URLs, then project GitHub links, then the profile, first occurrence wins. */
function uniqueRepos(): { href: string; label: string; note: string }[] {
  const rows: { href: string; label: string; note: string }[] = [];
  const seen = new Set<string>();
  const add = (href: string | undefined, label: string, note: string) => {
    if (!href || seen.has(href)) return;
    seen.add(href);
    rows.push({ href, label, note });
  };
  for (const product of products) {
    add(product.githubUrl, product.title, product.summary);
  }
  for (const project of projects) {
    add(project.links?.github, project.title, project.summary);
  }
  add(person.primaryProfiles.github, "GitHub profile", "ayushrai-hub");
  return rows;
}
