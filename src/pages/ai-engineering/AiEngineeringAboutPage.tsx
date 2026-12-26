/**
 * `/ai-engineering/about` — AI engineering personal and professional profile.
 *
 * Connects to:
 * - App.tsx; aiEngineeringAbout + experience/education content
 * - AiEngineeringLayout chrome; ContactCta, PageSEO
 */
import { Link } from "react-router-dom";
import PageSEO from "../../components/site/PageSEO";
import ContactCta from "../../components/site/ContactCta";
import PageHeader from "../../components/editorial/PageHeader";
import PortraitFrame from "../../components/editorial/PortraitFrame";
import Prose from "../../components/editorial/Prose";
import ReadingSurface from "../../components/editorial/ReadingSurface";
import SectionHeading from "../../components/editorial/SectionHeading";
import {
  aiEngExperience,
  aiEngineeringAbout,
  aiEngineeringHome,
} from "../../content/domains/aiEngineeringHome";
import { education, person } from "../../content";

/** AI Engineering about page. */
export default function AiEngineeringAboutPage() {
  const about = aiEngineeringAbout;

  return (
    <>
      <PageSEO
        title="About · AI Engineer"
        description={about.dek}
        path={about.path}
      />
      <article>
        <div className="site-shell page-section">
          <PageHeader label="AI engineering" title="Ayush Rai" dek={about.dek} tone="blue" />

          <section>
            <SectionHeading title="Introduction" tone="blue" />
            <div className="grid items-start gap-8 md:grid-cols-[minmax(0,17rem)_minmax(0,1fr)] md:gap-12">
              {person.portrait && (
                <PortraitFrame
                  src={person.portrait}
                  alt={`${person.name} — AI Engineering`}
                  width={736}
                  height={920}
                  loading="eager"
                  caption={`${person.name} · AI Engineering`}
                  className="w-44 sm:w-56 md:sticky md:top-24 md:w-full"
                  imgClassName="aspect-[4/5] w-full object-cover object-[50%_20%]"
                />
              )}
              <ReadingSurface variant="blue" rail flush>
                <Prose>
                  {about.intro.map((paragraph) => (
                    <p key={paragraph.slice(0, 40)}>{paragraph}</p>
                  ))}
                </Prose>
              </ReadingSurface>
            </div>
          </section>

          <section className="mt-14">
            <SectionHeading title="Education" tone="amber" />
            <ul className="space-y-4">
              {education.map((item) => (
                <li key={item.slug} className="gtm-stage gtm-stage--business border p-4">
                  <h3 className="font-medium text-ink">{item.degree}</h3>
                  <p className="text-sm text-ink-muted">
                    {item.institution}
                    {item.location ? ` · ${item.location}` : ""}
                  </p>
                  {item.grade && (
                    <p className="mt-1 font-mono text-xs text-ink-muted">{item.grade}</p>
                  )}
                </li>
              ))}
            </ul>
          </section>

          <section className="mt-14">
            <SectionHeading title="AI engineering journey" tone="violet" />
            <ol className="space-y-4">
              {about.journey.map((step) => (
                <li key={step.heading}>
                  <ReadingSurface variant="blue" rail flush>
                    <h3 className="font-display text-xl text-ink">{step.heading}</h3>
                    <p className="mt-2 max-w-measure text-sm leading-relaxed text-ink-muted">
                      {step.body}
                    </p>
                  </ReadingSurface>
                </li>
              ))}
            </ol>
          </section>

          <section className="mt-14">
            <SectionHeading title="Experience" tone="green" />
            <ol className="space-y-6">
              {aiEngExperience.map((role, index) => (
                <li key={role.slug} id={role.slug} className="scroll-mt-24">
                  <ReadingSurface variant={index % 2 === 0 ? "green" : "slate"} rail flush>
                    <h3 className="font-display text-xl text-ink">
                      {role.title} · {role.organization}
                    </h3>
                    <p className="mt-1 font-mono text-xs text-ink-muted">
                      {role.start} → {role.end}
                    </p>
                    <p className="mt-3 text-sm text-ink-muted">{role.narrative}</p>
                  </ReadingSurface>
                </li>
              ))}
            </ol>
            <div className="mt-4 flex flex-wrap gap-2">
              <Link to="/ai-engineering/experience" className="btn-action btn-ai">
                AI Engineering experience
              </Link>
              <Link to="/experience" className="btn-action btn-architecture">
                Full experience dossier
              </Link>
            </div>
          </section>

          <section
            className="mt-14 border p-6"
            style={{
              borderColor: "var(--border-violet)",
              borderLeftWidth: "3px",
              borderLeftColor: "var(--stage-measure)",
              backgroundColor: "color-mix(in srgb, var(--surface-violet) 72%, var(--surface-primary))",
            }}
          >
            <SectionHeading title="Engineering philosophy" tone="violet" />
            <p className="max-w-measure font-display text-xl text-ink">
              {aiEngineeringHome.philosophyTitle}
            </p>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-ink-muted">
              {aiEngineeringHome.philosophyPoints.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </section>

          <section className="mt-14">
            <SectionHeading title="Contact" tone="rose" />
            <ReadingSurface variant="rose" rail flush>
              <p className="max-w-measure text-sm text-ink-muted">
                Open to AI engineering roles focused on evaluation systems, LLM product backends,
                agent tooling, and retrieval quality. Reach me at {person.email} or the links below.
              </p>
            </ReadingSurface>
            <div className="mt-4 flex flex-wrap gap-2">
              <Link to="/contact" className="btn-primary btn-contact">
                Contact
              </Link>
              <Link to="/ai-engineering/data" className="btn-secondary btn-ai">
                Projects & data
              </Link>
              <Link to="/ai-engineering/skills" className="btn-secondary btn-architecture">
                Skills
              </Link>
            </div>
          </section>

          <ContactCta prompt="For AI engineering opportunities or technical conversations, use contact or Calendly." />
        </div>
      </article>
    </>
  );
}
