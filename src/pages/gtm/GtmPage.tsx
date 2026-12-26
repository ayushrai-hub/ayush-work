/**
 * `/gtm`: flagship GTM engineering & revenue systems showcase.
 *
 * Renders `gtmPortfolio` top to bottom: positioning, the skill stack, a concise GTM systems
 * index, agentic depth, vision for precision GTM and autonomous
 * revenue systems, structured capability and technical skills tables, a Loom/YouTube walkthrough
 * embed (VideoEmbed), the evidence key, seven real GTM and revenue systems resolved from
 * products.ts and projects.ts with problem/solution/architecture/verifiable metrics/visual
 * galleries and architecture diagrams, autonomous agent workflows, the GTM infrastructure layer
 * map, current study topics, engineering lessons learned, reading resources, next builds, and
 * ContactCta. Emits WebPage JSON-LD.
 *
 * Connects to:
 * - Routed in src/App.tsx as `gtm`; prerendered via STATIC_PAGES in src/lib/publicRoutes.ts.
 * - Content from src/content (`gtmPortfolio`, `gtmProofs`, `gtmEvidenceLabels`,
 *   `gtmSkillLevelLabels`, `gtmReadingProgress`, `getRecordVisuals`, `formatUpdated`,
 *   `pageUpdatedAt("gtm")`, `person`) and src/lib/canonical.ts;
 *   components PageSEO, PageHeader, SectionHeading, ReadingSurface, MediaGallery, VideoEmbed, ContactCta.
 * - Markdown twin `/gtm.md` built from `renderGtmBody` in `buildPages()` in src/lib/agent/markdown.ts.
 */
import { Link } from "react-router-dom";
import PageSEO from "../../components/site/PageSEO";
import ContactCta from "../../components/site/ContactCta";
import PageHeader from "../../components/editorial/PageHeader";
import PortraitFrame from "../../components/editorial/PortraitFrame";
import SectionHeading from "../../components/editorial/SectionHeading";
import ReadingSurface from "../../components/editorial/ReadingSurface";
import VideoEmbed from "../../components/editorial/VideoEmbed";
import GtmKnowledgeMap from "../../components/gtm/GtmKnowledgeMap";
import { UniversalProjectCardView } from "../../components/domain/UniversalProjectShowcase";
import {
  GTM_KNOWLEDGE_MAP_PATH,
  formatUpdated,
  fromGtmProof,
  getRecordVisuals,
  gtmEvidenceLabels,
  gtmKnowledgeMapMeta,
  gtmPortfolio,
  gtmProofs,
  gtmReadingProgress,
  gtmSkillLevelLabels,
  pageUpdatedAt,
  person,
} from "../../content";
import type { GtmEvidence, GtmSkillLevel } from "../../content";
import { canonicalUrl, personId, websiteId } from "../../lib/canonical";

/** External link that opens in a new tab. `className` adds a modifier such as `sheet-action`. */
function ExternalLink({
  href,
  children,
  className = "",
}: {
  href: string;
  children: string;
  className?: string;
}) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={`btn-action ${className}`.trim()}>
      {children} ↗
    </a>
  );
}

/** Small bordered label for an evidence level. */
function EvidenceBadge({ evidence }: { evidence: GtmEvidence }) {
  return (
    <span className="inline-block border border-rule px-2 py-0.5 font-mono text-xs text-ink-muted">
      {gtmEvidenceLabels[evidence].label}
    </span>
  );
}

/** Small bordered label for a toolkit or capability status level. */
function SkillLevelBadge({ level }: { level: GtmSkillLevel }) {
  return (
    <span className="inline-block border border-rule px-2 py-0.5 font-mono text-xs text-ink-faint">
      {gtmSkillLevelLabels[level]}
    </span>
  );
}

/** GTM portfolio page. Lazy-loaded by the `gtm` route in src/App.tsx. */
export default function GtmPage() {
  const {
    vision,
    skillStack,
    agentMotions,
    capabilityMatrix,
    agentWorkflows,
    walkthrough,
    layers,
    toolkit,
    studying,
    lessonsLearned,
    resources,
    nextBuilds,
  } = gtmPortfolio;
  const proofs = gtmProofs();
  const reading = gtmReadingProgress();
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${canonicalUrl("/gtm")}#webpage`,
    url: canonicalUrl("/gtm"),
    name: gtmPortfolio.title,
    description: gtmPortfolio.description,
    dateModified: pageUpdatedAt("gtm"),
    isPartOf: { "@id": websiteId() },
    about: { "@id": personId() },
  };

  return (
    <>
      <PageSEO
        title="GTM engineering"
        description={gtmPortfolio.description}
        path="/gtm"
        jsonLd={jsonLd}
      />
      <article className="site-shell page-section">
        <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_17rem] lg:gap-12">
          <div className="min-w-0">
            <PageHeader
              label="AI Engineer × Revenue × GTM"
              title="GTM engineering"
              dek={gtmPortfolio.positioning}
              updated={pageUpdatedAt("gtm")}
            />
            <ReadingSurface variant="neutral" rail flush className="mt-6">
              <p className="font-mono text-xs tracking-wide text-ink-faint">
                About me · GTM Engineering
              </p>
              <p className="mt-2 max-w-measure text-sm leading-relaxed text-ink-muted sm:text-base">
                {person.positioning}
              </p>
            </ReadingSurface>
          </div>
          {person.portrait && (
            <PortraitFrame
              src={person.portrait}
              alt={`${person.name} — GTM Engineering`}
              width={736}
              height={920}
              loading="eager"
              caption={`${person.name} · GTM Engineering`}
              className="order-first w-44 sm:w-56 lg:order-none lg:w-full"
              imgClassName="aspect-[4/5] w-full object-cover object-[50%_20%]"
            />
          )}
        </div>

        <nav
          className="copy-block copy-block--flush mt-8 flex flex-wrap gap-2 text-sm"
          aria-label="GTM page sections"
        >
          <a href="#gtm-skill-stack" className="px-2 py-1 text-ink-muted hover:text-ink">
            Skill stack
          </a>
          <a href="#gtm-knowledge-map" className="px-2 py-1 text-ink-muted hover:text-ink">
            Knowledge map (12)
          </a>
          <a href="#gtm-system-index" className="px-2 py-1 text-ink-muted hover:text-ink">
            GTM systems
          </a>
          <a href="#gtm-motions" className="px-2 py-1 text-ink-muted hover:text-ink">
            Agentic depth
          </a>
          <a href="#gtm-vision" className="px-2 py-1 text-ink-muted hover:text-ink">
            Vision
          </a>
          <a href="#gtm-capabilities" className="px-2 py-1 text-ink-muted hover:text-ink">
            Capabilities table
          </a>
          <a href="#gtm-systems" className="px-2 py-1 text-ink-muted hover:text-ink">
            7 GTM systems ({proofs.length})
          </a>
          <a href="#gtm-agents" className="px-2 py-1 text-ink-muted hover:text-ink">
            Autonomous agents
          </a>
          <a href="#gtm-layers" className="px-2 py-1 text-ink-muted hover:text-ink">
            Infrastructure layers
          </a>
          <a href="#gtm-toolkit" className="px-2 py-1 text-ink-muted hover:text-ink">
            Technical stack table
          </a>
          <a href="#gtm-lessons" className="px-2 py-1 text-ink-muted hover:text-ink">
            Lessons &amp; research
          </a>
        </nav>

        <section id="gtm-skill-stack" className="mt-14 scroll-mt-24">
          <SectionHeading number="01" title="Skill stack" />
          <p className="copy-block copy-block--flush mb-6 text-sm">
            Eight domains. The systems table is the work you can open.
          </p>
          <div className="overflow-x-auto border border-rule">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-rule bg-paper-elevated">
                  <th scope="col" className="px-4 py-3 font-mono text-xs font-medium text-ink">
                    Domain
                  </th>
                  <th scope="col" className="px-4 py-3 font-mono text-xs font-medium text-ink">
                    Scope
                  </th>
                  <th scope="col" className="px-4 py-3 font-mono text-xs font-medium text-ink">
                    Tools
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-rule">
                {skillStack.map((row) => (
                  <tr key={row.domain} className="align-top">
                    <th scope="row" className="px-4 py-3.5 font-medium text-ink">
                      {row.domain}
                    </th>
                    <td className="px-4 py-3.5 text-ink-muted">{row.scope}</td>
                    <td className="px-4 py-3.5 font-mono text-xs text-ink-muted">{row.tools}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section id="gtm-knowledge-map" className="mt-16 scroll-mt-24">
          <SectionHeading
            number="02"
            title={gtmKnowledgeMapMeta.title}
            link={{ to: GTM_KNOWLEDGE_MAP_PATH, label: "Open dedicated page" }}
          />
          <p className="copy-block copy-block--flush mb-6 text-sm">
            <strong className="font-medium text-ink">{gtmKnowledgeMapMeta.subtitle}.</strong>{" "}
            {gtmKnowledgeMapMeta.dek}
          </p>
          <GtmKnowledgeMap idPrefix="gtm-page-map" />
        </section>

        <section id="gtm-system-index" className="mt-16 scroll-mt-24">
          <SectionHeading number="03" title="GTM systems" />
          <p className="copy-block copy-block--flush mb-6 text-sm">
            The GTM and revenue systems, one line each, with the place to open them.
          </p>
          <div className="overflow-x-auto border border-rule">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-rule bg-paper-elevated">
                  <th scope="col" className="px-4 py-3 font-mono text-xs font-medium text-ink">
                    System
                  </th>
                  <th scope="col" className="px-4 py-3 font-mono text-xs font-medium text-ink">
                    What it does
                  </th>
                  <th scope="col" className="px-4 py-3 font-mono text-xs font-medium text-ink">
                    Stage
                  </th>
                  <th scope="col" className="px-4 py-3 font-mono text-xs font-medium text-ink">
                    Links
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-rule">
                {proofs.map((proof) => (
                  <tr key={proof.slug} className="align-top">
                    <th scope="row" className="px-4 py-3.5 font-medium text-ink">
                      <a href={`#gtm-${proof.slug}`} className="btn-action">
                        {proof.title}
                      </a>
                    </th>
                    <td className="px-4 py-3.5 text-ink-muted">{proof.blurb}</td>
                    <td className="px-4 py-3.5 whitespace-nowrap">
                      <EvidenceBadge evidence={proof.evidence} />
                    </td>
                    <td className="px-4 py-3.5">
                      <span className="flex flex-wrap gap-x-3 gap-y-1">
                        <Link to={proof.href} className="sheet-action">
                          On this site
                        </Link>
                        {proof.githubUrl && (
                          <ExternalLink href={proof.githubUrl} className="sheet-action">
                            GitHub
                          </ExternalLink>
                        )}
                        {proof.demoUrl && (
                          <ExternalLink href={proof.demoUrl} className="sheet-action">
                            Live
                          </ExternalLink>
                        )}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section id="gtm-motions" className="mt-16 scroll-mt-24">
          <SectionHeading number="04" title="Agentic depth" />
          <p className="copy-block copy-block--flush mb-6 text-sm">
            What runs on its own, and the control that stays in code.
          </p>
          <div className="overflow-x-auto border border-rule">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-rule bg-paper-elevated">
                  <th scope="col" className="px-4 py-3 font-mono text-xs font-medium text-ink">
                    Motion
                  </th>
                  <th scope="col" className="px-4 py-3 font-mono text-xs font-medium text-ink">
                    Autonomous step
                  </th>
                  <th scope="col" className="px-4 py-3 font-mono text-xs font-medium text-ink">
                    Control
                  </th>
                  <th scope="col" className="px-4 py-3 font-mono text-xs font-medium text-ink">
                    System
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-rule">
                {agentMotions.map((row) => (
                  <tr key={row.motion} className="align-top">
                    <th scope="row" className="px-4 py-3.5 font-medium text-ink">
                      {row.motion}
                    </th>
                    <td className="px-4 py-3.5 text-ink-muted">{row.autonomous}</td>
                    <td className="px-4 py-3.5 text-ink-muted">{row.control}</td>
                    <td className="px-4 py-3.5">
                      {row.href.startsWith("http") ? (
                        <ExternalLink href={row.href} className="sheet-action">
                          {row.system}
                        </ExternalLink>
                      ) : (
                        <Link to={row.href} className="sheet-action">
                          {row.system}
                        </Link>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section id="gtm-vision" className="mt-14 scroll-mt-24">
          <SectionHeading number="05" title={vision.headline} />
          <ReadingSurface variant="warm" rail flush>
            <div className="max-w-measure space-y-4 text-ink-muted leading-relaxed">
              {vision.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </ReadingSurface>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {vision.pillars.map((pillar, idx) => (
              <div key={pillar.title} className="border border-rule bg-paper-elevated p-5">
                <p className="font-mono text-xs text-ink-faint">
                  0{idx + 1} · Architectural pillar
                </p>
                <h3 className="mt-2 font-display text-lg text-ink">{pillar.title}</h3>
                <p className="mt-2 text-sm text-ink-muted leading-relaxed">{pillar.statement}</p>
                <p className="mt-3 border-t border-rule pt-2.5 font-mono text-xs text-ink-faint">
                  {pillar.implementationDetail}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section id="gtm-capabilities" className="mt-16 scroll-mt-24">
          <SectionHeading number="06" title="GTM engineering capabilities" />
          <p className="copy-block copy-block--flush mb-6 text-sm">
            Structured view of my GTM engineering scope across discovery, entity resolution,
            field-level provenance, deterministic 100-point scoring, enrichment waterfalls, bounded
            agents, and CRM governance.
          </p>
          <div className="overflow-x-auto border border-rule">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-rule bg-paper-elevated">
                  <th scope="col" className="px-4 py-3 font-mono text-xs font-medium text-ink">
                    Capability domain
                  </th>
                  <th scope="col" className="px-4 py-3 font-mono text-xs font-medium text-ink">
                    Engineering focus
                  </th>
                  <th scope="col" className="px-4 py-3 font-mono text-xs font-medium text-ink">
                    Tools &amp; stack
                  </th>
                  <th scope="col" className="px-4 py-3 font-mono text-xs font-medium text-ink">
                    Repository proof
                  </th>
                  <th scope="col" className="px-4 py-3 font-mono text-xs font-medium text-ink">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-rule">
                {capabilityMatrix.map((row) => (
                  <tr key={row.domain} className="align-top">
                    <th scope="row" className="px-4 py-3.5 font-medium text-ink">
                      {row.domain}
                    </th>
                    <td className="px-4 py-3.5 text-ink-muted">{row.engineeringFocus}</td>
                    <td className="px-4 py-3.5 font-mono text-xs text-ink-muted">
                      {row.toolsAndStack}
                    </td>
                    <td className="px-4 py-3.5 text-ink-muted">{row.proofInRepo}</td>
                    <td className="px-4 py-3.5 whitespace-nowrap">
                      <SkillLevelBadge level={row.evidenceStatus} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="mt-16" aria-labelledby="gtm-walkthrough">
          <h2 id="gtm-walkthrough" className="font-display text-2xl text-ink">
            Walkthrough video
          </h2>
          <VideoEmbed
            url={walkthrough.loomUrl}
            title="GTM engineering walkthrough on Loom"
            plannedTopics={walkthrough.plannedTopics}
            slot="gtm-engineering-walkthrough"
          />
        </section>

        <section className="mt-16">
          <SectionHeading number="07" title="How to read the evidence" />
          <dl className="copy-block copy-block--flush max-w-measure space-y-3">
            {(Object.keys(gtmEvidenceLabels) as GtmEvidence[]).map((key) => (
              <div key={key} className="flex flex-wrap items-baseline gap-3">
                <dt>
                  <EvidenceBadge evidence={key} />
                </dt>
                <dd className="text-sm text-ink-muted">{gtmEvidenceLabels[key].meaning}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section id="gtm-systems" className="mt-16 scroll-mt-24">
          <SectionHeading number="08" title="Product and projects" />
          <p className="copy-block copy-block--flush mb-6 text-sm">
            Seven real GTM, revenue-data, and relationship-intelligence systems from public GitHub
            repositories. Cards use the site-wide Products &amp; Projects presentation; metrics and
            limits stay under each card.
          </p>
          <ol className="space-y-12">
            {proofs.map((proof, index) => {
              const visuals = getRecordVisuals(proof.slug);
              const card = fromGtmProof(proof, index);
              return (
                <li
                  key={proof.slug}
                  id={`gtm-${proof.slug}`}
                  className="scroll-mt-24 space-y-6 border-t border-rule pt-8"
                >
                  <UniversalProjectCardView project={card} index={index} />
                  <div className="flex flex-wrap items-center gap-2">
                    <EvidenceBadge evidence={proof.evidence} />
                    <span className="label">
                      {proof.kind === "product" ? "Product I am building" : "Project"}
                    </span>
                  </div>

                  {proof.verifiableMetrics && proof.verifiableMetrics.length > 0 && (
                    <div className="copy-block copy-block--flush max-w-measure">
                      <h4 className="label mb-2">Verifiable repository proof &amp; scale</h4>
                      <ul className="list-disc space-y-1 pl-5 text-sm text-ink">
                        {proof.verifiableMetrics.map((metric) => (
                          <li key={metric}>{metric}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div className="grid max-w-4xl gap-6 sm:grid-cols-2">
                    <div className="copy-block copy-block--green">
                      <h4 className="label mb-2">What it shows</h4>
                      <ul className="list-disc space-y-1.5 pl-5 text-sm text-ink-muted">
                        {proof.shows.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>
                    <div className="copy-block copy-block--warm">
                      <h4 className="label mb-2">Limits</h4>
                      <ul className="list-disc space-y-1.5 pl-5 text-sm text-ink-muted">
                        {proof.limits.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {visuals?.diagram ? (
                    <div>
                      <h4 className="label mb-3">Pipeline flow</h4>
                      <pre className="overflow-x-auto border border-rule bg-paper-elevated p-4 font-mono text-xs leading-relaxed text-ink">
                        {visuals.diagram}
                      </pre>
                    </div>
                  ) : null}
                </li>
              );
            })}
          </ol>
        </section>

        <section id="gtm-agents" className="mt-16 scroll-mt-24">
          <SectionHeading
            number="09"
            title="Autonomous agents and AI-driven revenue workflows"
            link={{ to: "/pow/agentic-ai", label: "Open ORBIT agent workbench" }}
          />
          <p className="copy-block copy-block--flush mb-6 text-sm">
            How I structure AI agents for revenue work: every agent has a bounded model task, a
            deterministic code guardrail that validates schemas and scores, and a human approval
            gate before any external write.
          </p>
          <div className="overflow-x-auto border border-rule">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-rule bg-paper-elevated">
                  <th scope="col" className="px-4 py-3 font-mono text-xs font-medium text-ink">
                    Agent / workflow
                  </th>
                  <th scope="col" className="px-4 py-3 font-mono text-xs font-medium text-ink">
                    Model role
                  </th>
                  <th scope="col" className="px-4 py-3 font-mono text-xs font-medium text-ink">
                    Deterministic guardrail
                  </th>
                  <th scope="col" className="px-4 py-3 font-mono text-xs font-medium text-ink">
                    Human approval gate
                  </th>
                  <th scope="col" className="px-4 py-3 font-mono text-xs font-medium text-ink">
                    Implementation
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-rule">
                {agentWorkflows.map((wf) => (
                  <tr key={wf.name} className="align-top">
                    <th scope="row" className="px-4 py-3.5 font-medium text-ink">
                      {wf.name}
                    </th>
                    <td className="px-4 py-3.5 text-ink-muted">{wf.roleOfModel}</td>
                    <td className="px-4 py-3.5 text-ink-muted">{wf.deterministicGuardrail}</td>
                    <td className="px-4 py-3.5 text-ink-muted">{wf.humanGate}</td>
                    <td className="px-4 py-3.5">
                      {wf.href.startsWith("http") ? (
                        <ExternalLink href={wf.href}>{wf.implementedIn}</ExternalLink>
                      ) : (
                        <Link to={wf.href} className="btn-action">
                          {wf.implementedIn}
                        </Link>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm">
            <Link to="/pow/revops-engineering" className="btn-action">
              REVFLOW revenue operations workbench →
            </Link>
            <Link to="/pow/fde" className="btn-action">
              RELAY forward-deployed account workflow →
            </Link>
            <Link to="/gtm-revops" className="btn-action">
              GTM &amp; RevOps dossier →
            </Link>
          </p>
        </section>

        <section id="gtm-layers" className="mt-16 scroll-mt-24">
          <SectionHeading number="10" title="GTM infrastructure layers: built and missing" />
          <div className="copy-block copy-block--flush max-w-measure divide-y divide-rule">
            {layers.map((layer) => (
              <div key={layer.name} className="py-6 first:pt-0 last:pb-0">
                <h3 className="font-display text-lg text-ink">{layer.name}</h3>
                <p className="mt-1 text-sm text-ink-muted">{layer.description}</p>
                <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-ink">
                  {layer.built.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <p className="mt-3 text-sm text-ink-muted">
                  <span className="label mr-2">Gap</span>
                  {layer.gap}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section id="gtm-toolkit" className="mt-16 scroll-mt-24">
          <SectionHeading number="11" title="What I already know" />
          <p className="copy-block copy-block--flush mb-6 text-sm">
            Levels: {Object.values(gtmSkillLevelLabels).join(" · ")}. A tool counts as in public
            code only when a linked repository uses it.
          </p>
          <div className="overflow-x-auto border border-rule">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-rule bg-paper-elevated">
                  <th scope="col" className="px-4 py-3 font-mono text-xs font-medium text-ink">
                    Category
                  </th>
                  <th scope="col" className="px-4 py-3 font-mono text-xs font-medium text-ink">
                    Tool / practice
                  </th>
                  <th scope="col" className="px-4 py-3 font-mono text-xs font-medium text-ink">
                    Evidence level
                  </th>
                  <th scope="col" className="px-4 py-3 font-mono text-xs font-medium text-ink">
                    Where it runs &amp; verification notes
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-rule">
                {toolkit.flatMap((group) =>
                  group.items.map((item, idx) => (
                    <tr key={`${group.heading}-${item.name}`} className="align-top">
                      <td className="px-4 py-3 font-mono text-xs text-ink-faint">
                        {idx === 0 ? group.heading : ""}
                      </td>
                      <th scope="row" className="px-4 py-3 font-medium text-ink">
                        {item.name}
                      </th>
                      <td className="px-4 py-3 whitespace-nowrap">
                        <SkillLevelBadge level={item.level} />
                      </td>
                      <td className="px-4 py-3 text-ink-muted">{item.note}</td>
                    </tr>
                  )),
                )}
              </tbody>
            </table>
          </div>
        </section>

        <section id="gtm-lessons" className="mt-16 scroll-mt-24">
          <SectionHeading number="12" title="Experiments and lessons learned" />
          <div className="grid gap-6 md:grid-cols-2">
            {lessonsLearned.map((lesson) => (
              <div key={lesson.title} className="border border-rule p-5">
                <h3 className="font-display text-lg text-ink">{lesson.title}</h3>
                <ReadingSurface variant="blue" flush className="mt-2">
                  <p className="text-sm text-ink-muted leading-relaxed">{lesson.detail}</p>
                </ReadingSurface>
                <p className="mt-3">
                  <a href={`#gtm-${lesson.sourceSlug}`} className="font-mono text-xs link-accent">
                    Source: {lesson.sourceSlug} ↑
                  </a>
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-16">
          <SectionHeading number="13" title="What I am studying now" />
          <p className="copy-block copy-block--flush">{studying.intro}</p>
          <div className="mt-6 grid max-w-4xl gap-x-10 gap-y-6 md:grid-cols-2">
            {studying.topics.map((topic) => (
              <div key={topic.topic} className="copy-block">
                <h3 className="font-medium text-ink">{topic.topic}</h3>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-ink-muted">
                  {topic.questions.map((question) => (
                    <li key={question}>{question}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-16">
          <SectionHeading number="14" title="Resources I am using" />
          <p className="copy-block copy-block--flush mb-6 text-sm">
            {reading.read} of {reading.total} read. {resources.note}
          </p>
          <div className="grid max-w-4xl gap-x-10 gap-y-6 md:grid-cols-2">
            {resources.groups.map((group) => (
              <div key={group.heading}>
                <h3 className="label mb-3">{group.heading}</h3>
                <ul className="space-y-2">
                  {group.items.map((item) => (
                    <li key={item.href}>
                      <ExternalLink href={item.href}>{item.label}</ExternalLink>
                      {item.completedOn && (
                        <span className="ml-2 inline-block whitespace-nowrap text-xs text-ink-faint">
                          Read <time dateTime={item.completedOn}>{formatUpdated(item.completedOn)}</time>
                        </span>
                      )}
                      {item.note && <p className="text-sm text-ink-muted">{item.note}</p>}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-16">
          <SectionHeading number="15" title="What I will build next" />
          <ol className="copy-block copy-block--flush max-w-measure list-decimal space-y-2 pl-5 text-ink-muted">
            {nextBuilds.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ol>
        </section>

        <ContactCta
          prompt={`Hiring for GTM engineering, RevOps engineering, or AI revenue systems? Use contact, resume, or Calendly. Email ${person.email}.`}
        />
      </article>
    </>
  );
}
