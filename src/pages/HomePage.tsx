/**
 * `/`: homepage with the intro, domain hubs, "Go deeper" links, the role selector, and a
 * sequence of summary sections (now, work, products, research, journey, writing, principles, contact).
 *
 * Role view: `?audience=` is parsed by `parseAudience` (unknown values fall back to "general").
 * The audience picks the order of the summary sections from `HOME_SECTION_ORDER` (section
 * numbers follow that order) and re-ranks `selectedWork` with `rankWorkForAudience`. It only
 * reorders existing content. Any non-empty `audience` param sets `noIndex` so reordered variants
 * are not indexed. PageSEO is rendered with `personSchema`, which emits the site's
 * WebSite/Person/ProfilePage JSON-LD.
 *
 * Connects to:
 * - Routed in src/App.tsx as the index route; prerendered via STATIC_PAGES ("/") in src/lib/publicRoutes.ts.
 * - Content from src/content (`person`, `now`, `selectedWork`, `featuredProducts`, `research`,
 *   `ideas`, `writing`, `principles`, `homeDomains`, product label maps, `formatUpdated`,
 *   `pageUpdatedAt("home")`) and src/lib/agent/audiences.ts; components PageSEO, SectionHeading,
 *   WorkRow, Prose, UpdatedMeta, RoleSelector.
 * - Markdown twin `/index.md` (path "/") built in `buildPages()` in src/lib/agent/markdown.ts.
 *   The role view does not change that Markdown.
 */
import { Fragment } from "react";
import { Link, useSearchParams } from "react-router-dom";
import PageSEO from "../components/site/PageSEO";
import SectionHeading from "../components/editorial/SectionHeading";
import WorkRow from "../components/editorial/WorkRow";
import Prose from "../components/editorial/Prose";
import MediaGallery from "../components/editorial/MediaGallery";
import RoleSelector from "../components/site/RoleSelector";
import {
  featuredProducts,
  formatUpdated,
  getRecordVisuals,
  gtmEvidenceLabels,
  gtmPortfolio,
  gtmProofs,
  homeDomains,
  howIWork,
  ideas,
  now,
  pageUpdatedAt,
  person,
  practice,
  principles,
  productCategoryLabels,
  productStageLabels,
  research,
  selectedWork,
  writing,
} from "../content";
import UpdatedMeta from "../components/editorial/UpdatedMeta";
import {
  HOME_SECTION_ORDER,
  parseAudience,
  rankWorkForAudience,
  type HomeSectionId,
} from "../lib/agent/audiences";

/** Homepage component. Lazy-loaded by the index route in src/App.tsx. */
export default function HomePage() {
  const [params] = useSearchParams();
  const audience = parseAudience(params.get("audience"));
  const rankedWork = rankWorkForAudience(audience, selectedWork);
  const sectionOrder = HOME_SECTION_ORDER[audience];
  /** Two-digit heading number for a section, from its position in the audience's order. */
  const sectionNumber = (id: HomeSectionId) =>
    String(sectionOrder.indexOf(id) + 1).padStart(2, "0");

  // The principles section is skipped if `principles` is empty.
  const pullQuote = principles[0];

  return (
    <>
      <PageSEO
        description={person.tagline}
        path="/"
        personSchema
        noIndex={Boolean(params.get("audience"))}
      />

      <section className="site-shell page-section pt-16 md:pt-24">
        <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_14rem] lg:gap-16">
          <div>
            <h1 className="font-display text-5xl sm:text-6xl md:text-7xl font-semibold tracking-tight text-ink">
              {person.name}
            </h1>
            <p className="mt-4 font-mono text-sm tracking-wide text-ink-muted">
              {person.roleTitle}
            </p>
            <p className="mt-3 max-w-measure text-base leading-relaxed text-ink">
              I work across four practices: AI agents, autonomous systems, GTM and product, and full-stack applications.
            </p>
            <p className="mt-6 max-w-measure text-xl md:text-2xl font-display text-ink leading-snug">
              {person.tagline}
            </p>
            <Prose className="mt-6">
              <p>{person.positioning}</p>
            </Prose>
            <p className="meta-row mt-6">
              <span>{person.location}</span>
            </p>
            <UpdatedMeta
              date={pageUpdatedAt("home")}
              label="Info updated"
              className="mt-3"
            />
            <nav
              className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm"
              aria-label="Primary links"
            >
              <a
                href={person.primaryProfiles.github}
                target="_blank"
                rel="noopener noreferrer"
                className="link-underline"
              >
                GitHub
              </a>
              <a
                href={person.primaryProfiles.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="link-underline"
              >
                LinkedIn
              </a>
              <a
                href={`mailto:${person.email}`}
                className="link-underline"
              >
                Email
              </a>
              <a
                href={person.primaryProfiles.cal}
                target="_blank"
                rel="noopener noreferrer"
                className="link-underline"
              >
                Calendly
              </a>
              <a
                href={person.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="link-underline"
              >
                Resume
              </a>
            </nav>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/gtm" className="btn-primary">
                GTM Engineering
              </Link>
              <Link to="/work" className="btn-secondary">
                Work
              </Link>
              <Link to="/contact" className="btn-secondary">
                Contact
              </Link>
              <Link to="/about" className="btn-ghost">
                About
              </Link>
              <a href="#go-deeper" className="btn-ghost">
                Domains
              </a>
            </div>
          </div>
          {person.portrait && (
            <figure className="order-first w-28 sm:w-36 lg:order-none lg:w-full lg:pt-2">
              <img
                src={person.portrait}
                alt={`${person.name}`}
                width={448}
                height={560}
                className="aspect-[4/5] w-full object-cover object-top grayscale-[15%] contrast-[1.02]"
                loading="eager"
                decoding="async"
              />
              <figcaption className="mt-2 font-mono text-xs text-ink-faint">
                {person.location}
              </figcaption>
            </figure>
          )}
        </div>
      </section>

      <section id="practices" className="site-shell page-section border-t border-rule scroll-mt-20">
        <SectionHeading title="Four practices" />
        <div className="grid gap-4 sm:grid-cols-2">
          {practice.pillars.map((item, index) => (
            <Link key={item.href} to={item.href} className="panel block">
              <p className="font-mono text-xs text-ink-faint">
                {String(index + 1).padStart(2, "0")}
              </p>
              <h2 className="mt-2 font-display text-2xl text-ink">{item.title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted">{item.summary}</p>
            </Link>
          ))}
        </div>
      </section>

      <section id="work-done" className="site-shell page-section border-t border-rule scroll-mt-20">
        <SectionHeading title="What I've done" />
        <ul className="max-w-measure space-y-5 text-base leading-relaxed text-ink">
          {practice.did.map((item) => (
            <li key={item} className="leading-relaxed">{item}</li>
          ))}
        </ul>
      </section>

      <section id="work-now" className="site-shell page-section border-t border-rule scroll-mt-20">
        <SectionHeading title="What I'm doing" link={{ to: "/now", label: "Now page" }} />
        <ul className="max-w-measure space-y-5 text-base leading-relaxed text-ink">
          {practice.doing.map((item) => (
            <li key={item} className="leading-relaxed">{item}</li>
          ))}
        </ul>
      </section>

      <section id="direction" className="site-shell page-section border-t border-rule scroll-mt-20">
        <SectionHeading title="Where this goes" />
        <ul className="max-w-measure space-y-5 text-base leading-relaxed text-ink">
          {practice.aspirations.map((item) => (
            <li key={item} className="leading-relaxed">{item}</li>
          ))}
        </ul>
      </section>

      <section id="how-i-work" className="site-shell page-section border-t border-rule scroll-mt-20">
        <SectionHeading
          title="How I learn, build & work with teams"
          link={{ to: "/how-i-work", label: "Read full operating manual" }}
        />
        <Prose>
          <p>{howIWork.universalBuilderSummary}</p>
        </Prose>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          <div className="panel">
            <p className="font-mono text-xs text-ink-faint">01 · Rapid learning</p>
            <h3 className="mt-2 font-display text-lg text-ink">Learn fast, implement accurately</h3>
            <p className="mt-2 text-sm text-ink-muted leading-relaxed">
              Primary docs first, thin vertical slice in hours, then tests and rubrics so startup
              speed never turns into silent bugs.
            </p>
          </div>
          <div className="panel">
            <p className="font-mono text-xs text-ink-faint">02 · Reading &amp; craft</p>
            <h3 className="mt-2 font-display text-lg text-ink">Books, blogs, bottlenecks &amp; UX</h3>
            <p className="mt-2 text-sm text-ink-muted leading-relaxed">
              I read books, engineering blogs, and specs to connect business bottlenecks directly to
              clean user experiences.
            </p>
          </div>
          <div className="panel">
            <p className="font-mono text-xs text-ink-faint">03 · Team &amp; agency</p>
            <h3 className="mt-2 font-display text-lg text-ink">High agency, zero-ego feedback</h3>
            <p className="mt-2 text-sm text-ink-muted leading-relaxed">
              Direct critique is debugging signal. I own ambiguity, iterate in tight loops, and keep
              the people around me unblocked.
            </p>
          </div>
        </div>
        <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm">
          <Link to="/how-i-work" className="link-accent">
            Full learning &amp; teamwork guide
          </Link>
          <Link to="/how-i-work#live-work-images" className="link-accent">
            Live work snapshots
          </Link>
          <Link to="/how-i-work#live-work-videos" className="link-accent">
            Videos &amp; walkthroughs
          </Link>
        </div>
      </section>

      <section
        id="revenue-gtm-systems"
        className="site-shell page-section border-t border-rule scroll-mt-20"
      >
        <SectionHeading
          title="Revenue, GTM & Autonomous Agent Systems"
          link={{ to: "/gtm", label: "Open full GTM engineering showcase" }}
        />
        <Prose>
          <p>{gtmPortfolio.positioning}</p>
        </Prose>
        <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
          <ol className="divide-y divide-rule border-y border-rule">
            {gtmProofs().slice(0, 5).map((proof) => (
              <li key={proof.slug} className="py-4">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <Link
                    to={proof.href}
                    className="font-display text-lg text-ink hover:text-accent"
                  >
                    {proof.title}
                  </Link>
                  <span className="border border-rule px-2 py-0.5 font-mono text-xs text-ink-muted">
                    {gtmEvidenceLabels[proof.evidence].label}
                  </span>
                </div>
                <p className="mt-1 text-sm text-ink-muted">{proof.summary}</p>
                <p className="mt-2 font-mono text-xs text-ink-faint">
                  {proof.stack.join(" · ")}
                </p>
              </li>
            ))}
          </ol>
          <div className="space-y-6">
            {getRecordVisuals("revenue-intelligence-engine") && (
              <MediaGallery
                items={getRecordVisuals("revenue-intelligence-engine")!.gallery}
                heading="Revenue Intelligence Engine · 6-stage GTM operator console"
                ariaLabel="Revenue Intelligence Engine workflow screenshots"
              />
            )}
            <div className="border border-rule bg-paper-elevated p-4 text-sm">
              <p className="font-medium text-ink">
                Precision GTM architecture &amp; interactive workbenches
              </p>
              <p className="mt-1.5 text-ink-muted">
                Inspect deterministic 100-point scoring, field-level provenance, and human approval
                gates across the GTM showcase and interactive proof-of-work labs.
              </p>
              <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2">
                <Link to="/gtm" className="link-accent">
                  /gtm showcase
                </Link>
                <Link to="/pow/revops-engineering" className="link-accent">
                  REVFLOW workbench
                </Link>
                <Link to="/pow/agentic-ai" className="link-accent">
                  ORBIT agent controller
                </Link>
                <Link to="/pow/fde" className="link-accent">
                  RELAY FDE workflow
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        id="go-deeper"
        className="site-shell page-section border-t border-rule scroll-mt-20"
      >
        <SectionHeading number="00" title="Domains" />
        <Prose>
          <p>
            These pages collect work I can point to. A topic without a system
            to show stays a note inside the hub, not its own URL.
          </p>
        </Prose>
        <ul className="mt-8 max-w-measure divide-y divide-rule border-y border-rule">
          {homeDomains().map((domain) => (
            <li key={domain.path}>
              <Link
                to={domain.path}
                className="group flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
              >
                <span className="font-display text-lg text-ink group-hover:text-accent">
                  {domain.title}
                </span>
                <span className="text-sm text-ink-muted sm:max-w-xs sm:text-right">
                  {domain.dek}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="site-shell page-section border-t border-rule">
        <SectionHeading title="Go deeper" />
        <Prose>
          <p>
            If you’d like to read more about who I am, what I’ve built, and how
            the work connects, these are the best places to start.
          </p>
        </Prose>
        <ul className="mt-8 max-w-measure divide-y divide-rule border-y border-rule">
          <li>
            <Link
              to="/about"
              className="group flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
            >
              <span className="font-display text-lg text-ink group-hover:text-accent">
                About
              </span>
              <span className="text-sm text-ink-muted sm:text-right">
                Background, path, and how I got here
              </span>
            </Link>
          </li>
          <li>
            <Link
              to="/how-i-work"
              className="group flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
            >
              <span className="font-display text-lg text-ink group-hover:text-accent">
                How I work
              </span>
              <span className="text-sm text-ink-muted sm:text-right">
                Rapid learning, reading, high-agency teamwork, live work images &amp; videos
              </span>
            </Link>
          </li>
          <li>
            <Link
              to="/work"
              className="group flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
            >
              <span className="font-display text-lg text-ink group-hover:text-accent">
                Work
              </span>
              <span className="text-sm text-ink-muted sm:text-right">
                Case studies across products, projects, and clients
              </span>
            </Link>
          </li>
          <li>
            <Link
              to="/timeline"
              className="group flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
            >
              <span className="font-display text-lg text-ink group-hover:text-accent">
                Timeline
              </span>
              <span className="text-sm text-ink-muted sm:text-right">
                Builds, study, and the companies the work was for
              </span>
            </Link>
          </li>
          <li>
            <Link
              to="/writing"
              className="group flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
            >
              <span className="font-display text-lg text-ink group-hover:text-accent">
                Writing
              </span>
              <span className="text-sm text-ink-muted sm:text-right">
                Notes and longer pieces when they exist
              </span>
            </Link>
          </li>
          {person.deepDive && (
            <li>
              <a
                href={person.deepDive.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
              >
                <span className="font-display text-lg text-ink group-hover:text-accent">
                  {person.deepDive.label}
                  <span className="ml-2 font-sans text-xs text-ink-faint">
                    ↗
                  </span>
                </span>
                <span className="text-sm text-ink-muted sm:text-right">
                  {person.deepDive.description}
                </span>
              </a>
            </li>
          )}
        </ul>
      </section>

      <div className="site-shell border-t border-rule pt-10">
        <RoleSelector />
      </div>

      {sectionOrder.map((id) => (
        <Fragment key={id}>
          {id === "now" && (
      <section className="site-shell page-section border-t border-rule">
        <SectionHeading
          number={sectionNumber("now")}
          title="Now"
          link={{ to: "/now", label: "Read now page" }}
        />
        <ul className="max-w-measure space-y-2 text-ink-muted">
          {now.workingOn.slice(0, 3).map((item) => (
            <li key={item} className="leading-relaxed">
              {item}
            </li>
          ))}
        </ul>
        <p className="mt-4 text-xs text-ink-faint">
          <time dateTime={now.lastUpdated}>
            Now section updated {formatUpdated(now.lastUpdated)}
          </time>
        </p>
      </section>
          )}
          {id === "work" && (
      <section className="site-shell page-section border-t border-rule">
        <SectionHeading
          number={sectionNumber("work")}
          title="Selected work"
          link={{ to: "/work", label: "View all work" }}
        />
        <ul className="border-b border-rule">
          {rankedWork.map((item) => (
            <WorkRow key={item.slug} item={item} />
          ))}
        </ul>
      </section>
          )}
          {id === "products" && (

      <section className="site-shell page-section border-t border-rule">
        <SectionHeading
          number={sectionNumber("products")}
          title="Things I build"
          link={{ to: "/products", label: "Explore products" }}
        />
        <ul className="border-b border-rule">
          {featuredProducts().map((p) => (
            <li key={p.slug} className="border-t border-rule py-6">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                <h3 className="font-display text-2xl text-ink">
                  <Link
                    to={`/products/${p.slug}`}
                    className="hover:text-accent"
                  >
                    {p.title}
                  </Link>
                </h3>
                <p className="meta-row">
                  <span>{productStageLabels[p.stage]}</span>
                  <span aria-hidden="true">·</span>
                  <span>{productCategoryLabels[p.category]}</span>
                </p>
              </div>
              <p className="mt-2 max-w-measure text-ink-muted leading-relaxed">
                {p.summary}
              </p>
              {p.descriptors && p.descriptors.length > 0 && (
                <p className="meta-row mt-2">
                  {p.descriptors.map((descriptor, index) => (
                    <span key={descriptor}>
                      {index > 0 && (
                        <span aria-hidden="true" className="mx-2">
                          ·
                        </span>
                      )}
                      {descriptor}
                    </span>
                  ))}
                </p>
              )}
              <p className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm">
                <Link
                  to={`/products/${p.slug}`}
                  className="link-accent"
                  aria-label={`${p.title} product detail`}
                >
                  Product detail
                </Link>
                {p.demoUrl && (
                  <a
                    href={p.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-accent"
                    aria-label={`${p.title} live site`}
                  >
                    Live site
                  </a>
                )}
                {p.githubUrl && (
                  <a
                    href={p.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-accent"
                    aria-label={`${p.title} source repository`}
                  >
                    Source repository
                  </a>
                )}
              </p>
            </li>
          ))}
        </ul>
      </section>
          )}
          {id === "research" && (
      <section className="site-shell page-section border-t border-rule">
        <SectionHeading
          number={sectionNumber("research")}
          title="Things I think about"
          link={{ to: "/research", label: "View all research" }}
        />
        <div className="grid gap-8 md:grid-cols-2">
          <div>
            <p className="label mb-3">Research</p>
            <ul className="space-y-4">
              {research.slice(0, 2).map((r) => (
                <li key={r.slug}>
                  <Link
                    to={`/research/${r.slug}`}
                    className="link-underline font-medium"
                  >
                    {r.title}
                  </Link>
                  <p className="mt-1 text-sm text-ink-muted">{r.summary}</p>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="label mb-3">Ideas</p>
            <ul className="space-y-4">
              {ideas.slice(0, 2).map((idea) => (
                <li key={idea.slug}>
                  <Link to="/ideas" className="link-underline font-medium">
                    {idea.title}
                  </Link>
                  <p className="mt-1 text-sm text-ink-muted">{idea.summary}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
          )}
          {id === "journey" && (
      <section className="site-shell page-section border-t border-rule">
        <SectionHeading number={sectionNumber("journey")} title="Journey" />
        <Prose>
          <p>
            Education, roles, and side paths, the long arc rather than a résumé
            dump.
          </p>
        </Prose>
        <div className="mt-6 flex flex-wrap gap-4">
          <Link to="/timeline" className="link-accent">
            Timeline
          </Link>
          <Link to="/experience" className="link-accent">
            Experience
          </Link>
          <Link to="/about" className="link-accent">
            About
          </Link>
        </div>
      </section>
          )}
          {id === "writing" && (
      <section className="site-shell page-section border-t border-rule">
        <SectionHeading
          number={sectionNumber("writing")}
          title="Writing"
          link={{ to: "/writing", label: "Read all writing" }}
        />
        <ul className="space-y-4 max-w-measure">
          {writing.slice(0, 2).map((w) => (
            <li key={w.slug}>
              {w.url ? (
                <a
                  href={w.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-underline font-medium"
                >
                  {w.title}
                </a>
              ) : (
                <Link to={`/writing/${w.slug}`} className="link-underline font-medium">
                  {w.title}
                </Link>
              )}
              <p className="mt-1 text-sm text-ink-muted">{w.summary}</p>
            </li>
          ))}
        </ul>
      </section>
          )}
          {id === "principles" && pullQuote && (
        <section className="site-shell page-section border-t border-rule">
          <SectionHeading
            number={sectionNumber("principles")}
            title="Principles"
            link={{ to: "/principles", label: "Explore principles" }}
          />
          <blockquote className="max-w-measure border-l-2 border-accent pl-6">
            <p className="font-display text-2xl text-ink leading-snug">
              “{pullQuote.statement}”
            </p>
            <footer className="mt-3 text-sm text-ink-faint">
              {pullQuote.title}
            </footer>
          </blockquote>
        </section>
          )}
          {id === "contact" && (
      <section className="site-shell page-section border-t border-rule pb-24">
        <SectionHeading number={sectionNumber("contact")} title="Say hello" />
        <Prose>
          <p>
            For work, products, research, or a quiet hello, email works best.
            Usual reply time: {person.responseTime}.
          </p>
        </Prose>
        <div className="mt-6 flex flex-wrap gap-4">
          <a href={`mailto:${person.email}`} className="btn-primary">
            {person.email}
          </a>
          <a href={`tel:${person.phone}`} className="btn-secondary">
            {person.phoneDisplay}
          </a>
          <a
            href={person.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary"
          >
            WhatsApp
          </a>
          <a
            href={person.primaryProfiles.cal}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary"
          >
            Book on Calendly
          </a>
          <Link to="/contact" className="btn-ghost">
            Contact options
          </Link>
        </div>
      </section>
          )}
        </Fragment>
      ))}
    </>
  );
}
