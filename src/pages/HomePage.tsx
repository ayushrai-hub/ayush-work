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
import PageSEO from "../components/site/PageSEO";
import RoleKeywords from "../components/editorial/RoleKeywords";
import PortraitFrame from "../components/editorial/PortraitFrame";
import Prose from "../components/editorial/Prose";
import ReadingSurface from "../components/editorial/ReadingSurface";
import UpdatedMeta from "../components/editorial/UpdatedMeta";
import RoleSelector from "../components/site/RoleSelector";
import ContactCta from "../components/site/ContactCta";
import AgentTerminal from "../components/home/AgentTerminal";
import GtmArchitecture from "../components/home/GtmArchitecture";
import ToolsTeaser from "../components/home/ToolsTeaser";
import JobIntelShowcase from "../components/home/JobIntelShowcase";
import FeaturedGtmProjects from "../components/home/FeaturedGtmProjects";
import CapabilityGrid from "../components/home/CapabilityGrid";
import VideoEmbed from "../components/editorial/VideoEmbed";
import {
  getLoomSlot,
  homeGtm,
  pageUpdatedAt,
  person,
  practice,
} from "../content";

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
          <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_14rem] lg:gap-12">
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
                  <Link
                    to="/explore-projects"
                    className="btn home-hero__btn home-hero__btn--primary home-hero__btn--projects"
                  >
                    All projects
                  </Link>
                  <Link
                    to="/contact"
                    className="btn home-hero__btn home-hero__btn--primary home-hero__btn--contact"
                  >
                    Contact
                  </Link>
                </nav>
                <nav className="home-hero__action-row" aria-label="Professional profiles">
                  <a
                    href={person.primaryProfiles.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn home-hero__btn home-hero__btn--github"
                  >
                    GitHub ↗
                  </a>
                  <a
                    href={person.primaryProfiles.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn home-hero__btn home-hero__btn--linkedin"
                  >
                    LinkedIn ↗
                  </a>
                  <a
                    href={`mailto:${person.email}`}
                    className="btn home-hero__btn home-hero__btn--email"
                  >
                    Email ↗
                  </a>
                  <a
                    href={person.primaryProfiles.cal}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn home-hero__btn home-hero__btn--calendly"
                  >
                    Calendly ↗
                  </a>
                </nav>
                <nav className="home-hero__action-row" aria-label="On this site">
                  <Link to="/gtm" className="btn home-hero__btn home-hero__btn--gtm">
                    GTM engineering
                  </Link>
                  <Link
                    to="/ai-engineering"
                    className="btn home-hero__btn home-hero__btn--ai"
                  >
                    AI Engineering
                  </Link>
                  <Link
                    to="/who-is-ayush"
                    className="btn home-hero__btn home-hero__btn--who"
                  >
                    Who is Ayush?
                  </Link>
                  <a href="#gtm-architecture" className="btn home-hero__btn home-hero__btn--architecture">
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
                width={448}
                height={560}
                loading="eager"
                caption={person.location}
                className="order-first w-28 sm:w-36 lg:order-none lg:w-full"
                imgClassName="aspect-[4/5] w-full object-cover object-top"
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
