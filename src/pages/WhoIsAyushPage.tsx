/**
 * `/who-is-ayush`: personal and professional introduction for the GTM-focused homepage.
 *
 * Does not replace /about, /experience, /ai-engineering, or /software-engineering. It
 * frames the path into GTM systems and links out to those dossiers. Loom intro slot is
 * centralised in homeGtm.loomSlots.
 *
 * Connects to:
 * - Routed in src/App.tsx; prerendered via STATIC_PAGES in src/lib/publicRoutes.ts
 * - Content: person, homeGtm, education, practice, pageUpdatedAt
 * - Components: PageSEO, PageHeader, Prose, SectionHeading, VideoEmbed, AgentTerminal
 */
import { Link } from "react-router-dom";
import PageSEO from "../components/site/PageSEO";
import ContactCta from "../components/site/ContactCta";
import PageHeader from "../components/editorial/PageHeader";
import Prose from "../components/editorial/Prose";
import ReadingSurface from "../components/editorial/ReadingSurface";
import MediaFrame from "../components/editorial/MediaFrame";
import SectionHeading from "../components/editorial/SectionHeading";
import VideoEmbed from "../components/editorial/VideoEmbed";
import AgentTerminal from "../components/home/AgentTerminal";
import {
  education,
  getLoomSlot,
  homeGtm,
  pageUpdatedAt,
  person,
  practice,
} from "../content";

/** Who is Ayush page. */
export default function WhoIsAyushPage() {
  const intro = getLoomSlot("intro");
  const { who } = homeGtm;

  return (
    <>
      <PageSEO
        title={who.title}
        description={who.summary}
        path={who.path}
      />
      <article className="site-shell page-section">
        <PageHeader
          label={person.roleTitle}
          title={who.title}
          dek={who.summary}
          updated={pageUpdatedAt("who-is-ayush")}
        />

        <div className="mt-10 grid items-start gap-10 md:grid-cols-[minmax(0,14rem)_minmax(0,1fr)] md:gap-14">
          {person.portrait && (
            <figure className="md:sticky md:top-24">
              <MediaFrame aspect="auto" className="overflow-hidden">
                <img
                  src={person.portrait}
                  alt={person.name}
                  width={560}
                  height={700}
                  className="aspect-[4/5] w-full max-w-xs object-cover object-top md:max-w-none"
                  loading="eager"
                  decoding="async"
                />
              </MediaFrame>
              <figcaption className="mt-3 font-mono text-xs text-ink-faint">
                {person.name} · {person.location}
              </figcaption>
            </figure>
          )}
          <div>
            <ReadingSurface variant="neutral" rail flush>
              <Prose>
                <p>{person.positioning}</p>
                <p className="mt-4">{homeGtm.identity.supporting}</p>
              </Prose>
            </ReadingSurface>
            {intro && (
              <div className="mt-10">
                <SectionHeading title="Introduction video" />
                <VideoEmbed
                  url={intro.url}
                  title={intro.title}
                  caption={intro.description}
                  placeholderHeading="16:9 Loom introduction · recording coming soon"
                  plannedTopics={[
                    "Who I am and what I build",
                    "How software and evaluation led into GTM systems",
                    "How to read the rest of this site",
                  ]}
                  slot="loom-intro"
                />
              </div>
            )}
          </div>
        </div>

        {who.sections.map((section) => (
          <section key={section.heading} className="mt-16">
            <SectionHeading title={section.heading} />
            <ReadingSurface variant="warm" flush>
              <Prose>
                {section.body.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </Prose>
            </ReadingSurface>
          </section>
        ))}

        <section className="mt-16">
          <SectionHeading title="Education" />
          <ReadingSurface variant="neutral" flush>
            <ul className="max-w-measure space-y-4 text-ink">
              {education.map((item) => (
                <li key={item.slug} className="leading-relaxed">
                  <span className="font-medium">{item.degree}</span>
                  <span className="text-ink-muted">
                    {" "}
                    · {item.institution}
                    {item.end ? ` · ${item.end}` : ""}
                  </span>
                </li>
              ))}
            </ul>
          </ReadingSurface>
        </section>

        <section className="mt-16">
          <SectionHeading title="What I'm doing" />
          <ReadingSurface variant="green" flush>
            <ul className="max-w-measure space-y-4 text-base leading-relaxed text-ink">
              {practice.doing.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </ReadingSurface>
        </section>

        <section className="mt-16">
          <SectionHeading title="Go deeper" />
          <nav className="flex flex-wrap gap-2" aria-label="Related pages">
            {who.links.map((link) => (
              <Link key={link.href} to={link.href} className="btn-action">
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="mt-6 flex flex-wrap gap-2">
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
          </div>
        </section>

        <div className="mt-16">
          <ContactCta prompt="For hiring, GTM systems work, or product-building conversations, use contact, resume, or Calendly." />
        </div>
      </article>
      <AgentTerminal />
    </>
  );
}
