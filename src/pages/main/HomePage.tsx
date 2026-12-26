/**
 * `/`: GTM-focused homepage. Hero, architecture, tools teaser (full catalog on
 * /skills-and-tools), job intelligence, featured systems, capabilities, agent terminal,
 * and contact. The hero is one mint feature card (`.home-hero`) with homepage-only
 * tinted actions; shared `.btn` variants on other pages stay unchanged.
 * Role view (`?audience=`) still reorders summary sections for readers
 * without changing Markdown twins.
 *
 * Connects to:
 * - Routed as the index route in src/App.tsx; prerendered via STATIC_PAGES.
 * - Content: person, homeGtm, practice, pageUpdatedAt, RoleSelector audiences.
 * - Components under src/components/home/ and editorial/*.
 */
import { Link, useSearchParams } from "react-router-dom";
import PageSEO from "../../components/site/PageSEO";
import RoleKeywords from "../../components/editorial/RoleKeywords";
import PortraitFrame from "../../components/editorial/PortraitFrame";
import Prose from "../../components/editorial/Prose";
import ReadingSurface from "../../components/editorial/ReadingSurface";
import UpdatedMeta from "../../components/editorial/UpdatedMeta";
import RoleSelector from "../../components/site/RoleSelector";
import ContactCta from "../../components/site/ContactCta";
import AgentTerminal from "../../components/home/AgentTerminal";
import GtmArchitecture from "../../components/home/GtmArchitecture";
import GtmKnowledgeMapTeaser from "../../components/home/GtmKnowledgeMapTeaser";
import ToolsTeaser from "../../components/home/ToolsTeaser";
import JobIntelShowcase from "../../components/home/JobIntelShowcase";
import FeaturedGtmProjects from "../../components/home/FeaturedGtmProjects";
import CapabilityGrid from "../../components/home/CapabilityGrid";
import VideoEmbed from "../../components/editorial/VideoEmbed";
import {
  getLoomSlot,
  homeGtm,
  pageUpdatedAt,
  person,
  practice,
} from "../../content";

/** Homepage component. Lazy-loaded by the index route in src/App.tsx. */
export default function HomePage() {
  const [params] = useSearchParams();
  const architectureLoom = getLoomSlot("architecture");

  return (
    <>
      <PageSEO
        description={person.tagline}
        path="/"
        personSchema
        noIndex={Boolean(params.get("audience"))}
      />

      <section className="site-shell page-section pt-16 md:pt-24">
        <div className="home-hero">
          <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_18rem] lg:gap-12">
            <div className="min-w-0">
              <p className="font-mono text-xs tracking-wide text-ink-faint">
                GTM · Revenue Systems · Agentic AI
              </p>
              <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl md:text-5xl">
                {person.name}
              </h1>
              <RoleKeywords title={person.roleTitle} />
              <p className="home-hero__headline mt-8 max-w-measure font-display text-4xl font-semibold leading-[1.12] tracking-tight text-ink sm:text-5xl md:text-6xl">
                {homeGtm.identity.headline}
              </p>
              <Prose className="mt-6">
                <p>{homeGtm.identity.dek}</p>
                <p>{homeGtm.identity.supporting}</p>
              </Prose>

              <div className="home-hero__actions">
                <nav className="home-hero__action-row" aria-label="Primary actions">
                  <Link to="/explore-projects" className="btn-primary btn-projects">
                    All projects
                  </Link>
                  <Link to="/contact" className="btn-primary btn-contact">
                    Contact
                  </Link>
                </nav>
                <nav className="home-hero__action-row" aria-label="Professional profiles">
                  <a
                    href={person.primaryProfiles.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-github"
                  >
                    GitHub ↗
                  </a>
                  <a
                    href={person.primaryProfiles.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-linkedin"
                  >
                    LinkedIn ↗
                  </a>
                  <a href={`mailto:${person.email}`} className="btn btn-email">
                    Email ↗
                  </a>
                  <a
                    href={person.primaryProfiles.cal}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-calendly"
                  >
                    Calendly ↗
                  </a>
                </nav>
                <nav className="home-hero__action-row" aria-label="On this site">
                  <Link to="/gtm" className="btn btn-gtm">
                    GTM engineering
                  </Link>
                  <Link to="/gtm-knowledge-map" className="btn btn-gtm">
                    GTM knowledge map
                  </Link>
                  <Link to="/ai-engineering" className="btn btn-ai">
                    AI Engineering
                  </Link>
                  <Link to="/who-is-ayush" className="btn btn-who">
                    Who is Ayush?
                  </Link>
                  <a href="#gtm-architecture" className="btn btn-architecture">
                    Systems architecture
                  </a>
                </nav>
              </div>

              <div className="home-hero__meta">
                <p className="meta-row">
                  <span>{person.location}</span>
                </p>
                <UpdatedMeta date={pageUpdatedAt("home")} label="Info updated" />
              </div>
            </div>
            {person.portrait && (
              <PortraitFrame
                src={person.portrait}
                alt={person.name}
                width={736}
                height={920}
                loading="eager"
                caption={person.location}
                className="order-first w-44 sm:w-56 lg:order-none lg:w-full"
                imgClassName="aspect-[4/5] w-full object-cover object-[50%_20%]"
              />
            )}
          </div>
        </div>
      </section>

      <section
        id="work-now"
        className="site-shell page-section border-t border-rule scroll-mt-20"
      >
        <div className="grid gap-6 lg:grid-cols-3 lg:gap-8">
          <div>
            <h2 className="font-display text-2xl text-ink">What I&apos;ve done</h2>
            <ReadingSurface variant="warm" flush className="mt-5">
              <ul className="space-y-4 text-base leading-relaxed text-ink">
                {practice.did.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </ReadingSurface>
          </div>
          <div>
            <h2 className="font-display text-2xl text-ink">What I&apos;m doing</h2>
            <ReadingSurface variant="green" flush className="mt-5">
              <ul className="space-y-4 text-base leading-relaxed text-ink">
                {practice.doing.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </ReadingSurface>
          </div>
          <div>
            <h2 className="font-display text-2xl text-ink">Where this goes</h2>
            <ReadingSurface variant="blue" flush className="mt-5">
              <ul className="space-y-4 text-base leading-relaxed text-ink">
                {practice.aspirations.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </ReadingSurface>
          </div>
        </div>
      </section>

      <section
        id="gtm-2027"
        className="site-shell page-section border-t border-rule scroll-mt-20"
        aria-labelledby="gtm-2027-heading"
      >
        <p className="font-mono text-xs tracking-wide text-ink-muted">
          {homeGtm.gtm2027Predictions.eyebrow}
        </p>
        <h2
          id="gtm-2027-heading"
          className="mt-2 font-display text-2xl font-semibold text-ink sm:text-3xl"
        >
          {homeGtm.gtm2027Predictions.title}
        </h2>

        <div className="mt-6 grid items-start gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-10">
          <div className="min-w-0">
            <VideoEmbed
              url={homeGtm.gtm2027Predictions.videoUrl}
              title={homeGtm.gtm2027Predictions.videoTitle}
              thumbnailSrc={homeGtm.gtm2027Predictions.thumbnailSrc}
              caption={homeGtm.gtm2027Predictions.caption}
              slot="gtm-2027-predictions"
              inline
              posterBeforePlay
              className="mt-0 max-w-none"
            />
            <p className="mt-3 text-xs font-mono text-ink-muted">
              <a
                href={homeGtm.gtm2027Predictions.videoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-action"
              >
                Open video in Google Drive ↗
              </a>
            </p>
          </div>

          <ReadingSurface variant="neutral" rail flush>
            <div className="space-y-4 text-sm leading-relaxed text-ink sm:text-base">
              <p className="font-medium text-ink">
                {homeGtm.gtm2027Predictions.lead}
              </p>
              {homeGtm.gtm2027Predictions.paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 48)} className="text-ink/90">
                  {paragraph}
                </p>
              ))}
              <p className="border-t border-rule pt-4 font-display text-lg font-semibold text-ink">
                {homeGtm.gtm2027Predictions.closingBet}
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-1 font-mono text-xs text-ink-muted">
                <span>Mentioned:</span>
                {homeGtm.gtm2027Predictions.references.map((ref) => (
                  <a
                    key={ref.label}
                    href={ref.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-action"
                  >
                    {ref.label} ↗
                  </a>
                ))}
              </div>
            </div>
          </ReadingSurface>
        </div>
      </section>

      <GtmArchitecture />

      {architectureLoom && (
        <section className="site-shell pb-8 md:pb-12">
          <VideoEmbed
            url={architectureLoom.url}
            title={architectureLoom.title}
            caption={architectureLoom.description}
            placeholderHeading="GTM systems architecture · Loom coming soon"
            plannedTopics={[
              "Business understanding to measurement loop",
              "Where human approval sits",
              "How the public systems map onto the stages",
            ]}
            slot="loom-architecture"
          />
        </section>
      )}

      <GtmKnowledgeMapTeaser />
      <ToolsTeaser />
      <JobIntelShowcase />
      <FeaturedGtmProjects />
      <CapabilityGrid />
      <AgentTerminal />

      <section className="site-shell page-section border-t border-rule scroll-mt-20">
        <RoleSelector />
        <div className="mt-12">
          <ContactCta prompt="For GTM systems, revenue data, or agentic automation work, use contact, resume, or Calendly." />
        </div>
      </section>
    </>
  );
}
