/**
 * `/about`: biography page with portrait, roles, education, leadership, and capabilities.
 *
 * Static render of content records; no state. Experience roles and capability entries get
 * `id` anchors (`#<role.slug>`, `#capability-<domain>`) so other pages and search hits can
 * deep-link. Only the first four leadership entries are shown; the rest live on /leadership.
 *
 * Connects to:
 * - Routed in src/App.tsx as `about`; prerendered via STATIC_PAGES in src/lib/publicRoutes.ts.
 * - Content from src/content (`person`, `experience`, `education`, `leadership`, `capabilities`,
 *   `pageUpdatedAt("about")`); components PageSEO, PageHeader, Prose, ReadingSurface, MediaFrame,
 *   SectionHeading.
 * - Markdown twin `/about.md` built in `buildPages()` in src/lib/agent/markdown.ts.
 */
import { Link } from "react-router-dom";
import PageSEO from "../components/site/PageSEO";
import ContactCta from "../components/site/ContactCta";
import PageHeader from "../components/editorial/PageHeader";
import Prose from "../components/editorial/Prose";
import ReadingSurface from "../components/editorial/ReadingSurface";
import StageBrowseCard, { toneByIndex } from "../components/editorial/StageBrowseCard";
import SectionHeading from "../components/editorial/SectionHeading";
import MediaGallery from "../components/editorial/MediaGallery";
import VideoEmbed from "../components/editorial/VideoEmbed";
import MediaFrame from "../components/editorial/MediaFrame";
import {
  capabilities,
  education,
  experience,
  howIWork,
  leadership,
  pageUpdatedAt,
  person,
  practice,
} from "../content";

/** About page component. Lazy-loaded by the `about` route in src/App.tsx. */
export default function AboutPage() {
  return (
    <>
      <PageSEO
        title="About"
        description={person.positioning}
        path="/about"
      />
      <article className="site-shell page-section">
        <PageHeader
          label="About"
          title={person.name}
          dek={person.tagline}
          updated={pageUpdatedAt("about")}
        />

        <div className="mt-10 grid items-start gap-10 md:grid-cols-[minmax(0,14rem)_minmax(0,1fr)] md:gap-14">
          {person.portrait && (
            <figure className="md:sticky md:top-24">
              <MediaFrame aspect="auto" className="overflow-hidden">
                <img
                  src={person.portrait}
                  alt={`${person.name}`}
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
          <ReadingSurface variant="neutral" rail flush>
            <Prose>
              <p>{person.positioning}</p>
              <p className="mt-4">
                I work remotely. The day work is evaluation and the software around it. The other half is products and client sites.
              </p>
            </Prose>
          </ReadingSurface>
        </div>

        <section className="mt-16">
          <SectionHeading title="Four practices" />
          <ul className="grid gap-4 sm:grid-cols-2">
            {practice.pillars.map((item) => (
              <li key={item.href}>
                <Link to={item.href} className="panel block h-full">
                  <h3 className="font-display text-xl text-ink">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">{item.summary}</p>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-16">
          <SectionHeading title="What I've done" />
          <ReadingSurface variant="warm" flush>
            <ul className="max-w-measure space-y-5 text-base leading-relaxed text-ink">
              {practice.did.map((item) => (
                <li key={item} className="leading-relaxed">{item}</li>
              ))}
            </ul>
          </ReadingSurface>
        </section>

        <section className="mt-16">
          <SectionHeading title="What I'm doing" />
          <ReadingSurface variant="green" flush>
            <ul className="max-w-measure space-y-5 text-base leading-relaxed text-ink">
              {practice.doing.map((item) => (
                <li key={item} className="leading-relaxed">{item}</li>
              ))}
            </ul>
          </ReadingSurface>
        </section>

        <section className="mt-16">
          <SectionHeading title="Where this goes" />
          <ReadingSurface variant="blue" flush>
            <ul className="max-w-measure space-y-5 text-base leading-relaxed text-ink">
              {practice.aspirations.map((item) => (
                <li key={item} className="leading-relaxed">{item}</li>
              ))}
            </ul>
          </ReadingSurface>
        </section>

        <section id="how-i-work" className="mt-16 scroll-mt-24 border-t border-rule pt-12">
          <SectionHeading
            title="How I learn, collaborate & ship"
            link={{ to: "/how-i-work", label: "Open full operating manual" }}
          />
          <ReadingSurface variant="blue" rail flush>
            <Prose>
              <p>{howIWork.universalBuilderSummary}</p>
            </Prose>
          </ReadingSurface>
          <ul className="mt-6 grid list-none grid-cols-1 gap-4 md:grid-cols-2 md:gap-5">
            {howIWork.teamAndPersonality.map((trait, index) => (
              <li key={trait.slug} className="min-w-0">
                <StageBrowseCard
                  title={trait.title}
                  summary={trait.headline}
                  tone={toneByIndex(index)}
                />
              </li>
            ))}
          </ul>
          <div className="mt-10 space-y-8 max-w-4xl">
            <MediaGallery
              items={howIWork.liveWorkImages}
              heading="Live work snapshots & builds"
              ariaLabel="About page live work snapshots"
            />
            <div>
              <h3 className="font-display text-xl text-ink">
                {howIWork.liveWorkVideos[2].title}
              </h3>
              <p className="mt-1.5 max-w-measure text-sm text-ink-muted leading-relaxed">
                {howIWork.liveWorkVideos[2].description}
              </p>
              <VideoEmbed
                url={howIWork.liveWorkVideos[2].url}
                title={howIWork.liveWorkVideos[2].title}
                plannedTopics={howIWork.liveWorkVideos[2].plannedTopics}
                placeholderHeading="Video slot ready (YouTube, Loom, or Vimeo). Planned recording:"
                caption={howIWork.liveWorkVideos[2].caption}
                slot={howIWork.liveWorkVideos[2].id}
              />
            </div>
          </div>
          <p className="mt-6 text-sm">
            <Link to="/how-i-work" className="btn-action">
              See the full learning playbook, reading habits, and all video slots
            </Link>
          </p>
        </section>

        <section className="mt-16">
          <SectionHeading title="Companies" />
          <ul className="mt-2 grid list-none grid-cols-1 gap-5 md:grid-cols-2 md:gap-6">
            {experience.map((role, index) => (
              <li id={role.slug} key={role.slug} className="min-w-0 scroll-mt-24">
                <StageBrowseCard
                  title={role.title}
                  summary={role.narrative}
                  meta={[role.organization, role.location]}
                  tone={toneByIndex(index)}
                />
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-16">
          <SectionHeading title="Education" />
          <ul className="mt-2 grid list-none grid-cols-1 gap-5 md:grid-cols-2 md:gap-6">
            {education.map((ed, index) => (
              <li key={ed.slug} className="min-w-0">
                <StageBrowseCard
                  title={ed.degree}
                  summary={
                    [
                      ed.institution + (ed.location ? ` · ${ed.location}` : ""),
                      ed.note,
                    ]
                      .filter(Boolean)
                      .join(". ")
                  }
                  meta={[
                    ...(ed.start || ed.end ? [`${ed.start ?? ""} – ${ed.end ?? ""}`] : []),
                    ...(ed.grade ? [ed.grade] : []),
                  ]}
                  tone={toneByIndex(index)}
                />
              </li>
            ))}
          </ul>
          <Link to="/education" className="btn-action mt-4">
            Full education list
          </Link>
        </section>

        <section className="mt-16">
          <SectionHeading title="Community & leadership (grounded)" />
          <ul className="mt-2 grid list-none grid-cols-1 gap-5 md:grid-cols-2 md:gap-6">
            {leadership.slice(0, 4).map((item, index) => (
              <li key={item.slug} className="min-w-0">
                <StageBrowseCard
                  title={item.title}
                  summary={item.narrative}
                  meta={[item.organization, item.period]}
                  tone={toneByIndex(index)}
                />
              </li>
            ))}
          </ul>
          <Link to="/leadership" className="btn-action mt-4">
            More leadership
          </Link>
        </section>

        <section className="mt-16">
          <SectionHeading title="Capabilities" />
          <ul className="mt-2 grid list-none grid-cols-1 gap-5 md:grid-cols-2 md:gap-6">
            {capabilities.map((cap, index) => (
              <li
                id={`capability-${cap.domain.toLowerCase()}`}
                key={cap.domain}
                className="min-w-0 scroll-mt-24"
              >
                <StageBrowseCard
                  title={cap.domain}
                  summary={`${cap.summary} ${cap.skills.map((s) => s.name).join(" · ")}`}
                  tone={toneByIndex(index)}
                />
              </li>
            ))}
          </ul>
        </section>

        <ContactCta prompt="For hiring, contract evaluation, or product-building conversations, use contact, resume, or Calendly." />

        <p className="mt-12">
          <Link to="/timeline" className="btn-action">
            Explore timeline
          </Link>
        </p>
      </article>
    </>
  );
}
