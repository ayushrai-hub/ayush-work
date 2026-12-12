/**
 * `/`: GTM-focused homepage. Hero, architecture, tools teaser (full catalog on
 * /skills-and-tools), job intelligence, featured systems, capabilities, agent terminal,
 * and contact. Role view (`?audience=`) still reorders summary sections for readers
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
        <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_14rem] lg:gap-16">
          <div className="hero-copy border border-rule bg-paper-elevated p-6 sm:p-8 md:p-10">
            <p className="font-mono text-xs tracking-wide text-ink-faint">
              GTM · Revenue Systems · Agentic AI
            </p>
            <h1 className="mt-3 font-display text-5xl sm:text-6xl md:text-7xl font-semibold tracking-tight text-ink">
              {person.name}
            </h1>
            <RoleKeywords title={person.roleTitle} />
            <p className="mt-8 max-w-measure text-2xl md:text-3xl font-display text-ink leading-snug">
              {homeGtm.identity.headline}
            </p>
            <Prose className="mt-6">
              <p>{homeGtm.identity.dek}</p>
              <p>{homeGtm.identity.supporting}</p>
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
              className="mt-5 flex flex-wrap items-center gap-2"
              aria-label="Primary links"
            >
              <a
                href={person.primaryProfiles.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-action"
              >
                GitHub ↗
              </a>
              <a
                href={person.primaryProfiles.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-action"
              >
                LinkedIn ↗
              </a>
              <a href={`mailto:${person.email}`} className="btn-action">
                Email ↗
              </a>
              <a
                href={person.primaryProfiles.cal}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-action"
              >
                Calendly ↗
              </a>
              <Link to="/who-is-ayush" className="btn-action">
                Who is Ayush?
              </Link>
            </nav>
            <div className="mt-8 flex flex-wrap gap-2">
              <Link to="/gtm" className="btn-primary">
                GTM engineering
              </Link>
              <Link to="/ai-engineering" className="btn-secondary">
                AI Engineering
              </Link>
              <a href="#gtm-architecture" className="btn-secondary">
                Systems architecture
              </a>
              <Link to="/contact" className="btn-secondary">
                Contact
              </Link>
              <Link to="/explore-projects" className="btn-secondary">
                All projects
              </Link>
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
              className="order-first w-28 sm:w-36 lg:order-none lg:w-full lg:pt-2"
              imgClassName="aspect-[4/5] w-full object-cover object-top"
            />
          )}
        </div>
      </section>

      <section
        id="work-now"
        className="site-shell page-section border-t border-rule scroll-mt-20"
      >
        <div className="grid gap-10 lg:grid-cols-3">
          <div>
            <h2 className="font-display text-2xl text-ink">What I&apos;ve done</h2>
            <ul className="mt-5 space-y-4 text-base leading-relaxed text-ink">
              {practice.did.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="font-display text-2xl text-ink">What I&apos;m doing</h2>
            <ul className="mt-5 space-y-4 text-base leading-relaxed text-ink">
              {practice.doing.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="font-display text-2xl text-ink">Where this goes</h2>
            <ul className="mt-5 space-y-4 text-base leading-relaxed text-ink">
              {practice.aspirations.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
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
