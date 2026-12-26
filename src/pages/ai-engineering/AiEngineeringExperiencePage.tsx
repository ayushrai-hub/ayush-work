/**
 * `/ai-engineering/experience` — Professional Experience in the AI Engineering universe.
 *
 * Timeline of evaluation, RLHF, benchmark, and AI engineering roles with expandable
 * pastel cards (GTM Workflow Explorer interaction quality), theme cards, OpenAI-RLHF
 * UniversalProjectShowcase, education, capabilities, and a final CTA.
 *
 * Connects to:
 * - App.tsx route; AiEngineeringLayout chrome
 * - aiEngineeringExperience content; UniversalProjectShowcase
 * - education.ts GPA (published 8.44); person resume / LinkedIn
 */
import { useId, useState } from "react";
import { Link } from "react-router-dom";
import PageSEO from "../../components/site/PageSEO";
import ContactCta from "../../components/site/ContactCta";
import PageHeader from "../../components/editorial/PageHeader";
import ReadingSurface from "../../components/editorial/ReadingSurface";
import SectionHeading from "../../components/editorial/SectionHeading";
import UniversalProjectShowcase from "../../components/domain/UniversalProjectShowcase";
import {
  aiEngineeringExperience,
  aiExpEducation,
  openaiRlhfShowcaseCard,
} from "../../content/domains/aiEngineeringExperience";
import type { AiExpRole } from "../../content/domains/aiEngineeringExperience";

/** AI Engineering Professional Experience page. */
export default function AiEngineeringExperiencePage() {
  const page = aiEngineeringExperience;
  const roles = page.roles;
  const [activeId, setActiveId] = useState<string>(roles[0]?.id ?? "");
  const active = roles.find((role) => role.id === activeId) ?? roles[0];
  const panelId = useId();
  const edu = aiExpEducation();

  return (
    <>
      <PageSEO
        title="Professional Experience · AI Engineer"
        description={page.dek}
        path={page.path}
      />
      <article>
        <div className="site-shell page-section">
          <PageHeader
            label={page.eyebrow}
            title={page.title}
            dek={page.dek}
            tone="blue"
          />

          <ReadingSurface variant="blue" rail flush className="mt-6">
            <p className="max-w-measure text-base leading-relaxed text-ink-muted">
              {page.positioning}
            </p>
          </ReadingSurface>

          <section className="mt-10" aria-labelledby="ai-exp-highlights">
            <h2 id="ai-exp-highlights" className="sr-only">
              Verified professional highlights
            </h2>
            <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {page.highlights.map((item, index) => {
                const highlightTones = [
                  "gtm-stage--discovery",
                  "gtm-stage--intel",
                  "gtm-stage--measure",
                  "gtm-stage--business",
                  "gtm-stage--outbound",
                  "gtm-stage--slate",
                ] as const;
                return (
                  <li
                    key={item.label}
                    className={`gtm-stage ${highlightTones[index % highlightTones.length]} border p-4`}
                  >
                    <p className="font-display text-2xl text-ink">{item.value}</p>
                    <p className="mt-1 text-sm font-medium text-ink">{item.label}</p>
                    <p className="mt-2 font-mono text-[0.65rem] leading-relaxed text-ink-muted">
                      {item.attribution}
                    </p>
                  </li>
                );
              })}
            </ul>
          </section>

          <section
            id="timeline"
            className="mt-16 scroll-mt-24"
            aria-labelledby="ai-exp-timeline-heading"
          >
            <SectionHeading title="Professional experience" />
            <ReadingSurface variant="neutral" flush className="mt-3">
              <p className="max-w-measure text-sm text-ink-muted">
                Select a role for responsibilities, tools, deliverables, and evidence links.
                Employment, contracts, and client programs stay labeled separately.
              </p>
            </ReadingSurface>

            <div
              className="mt-10 hidden lg:block"
              role="tablist"
              aria-label="Professional experience roles"
            >
              <ol className="gtm-flow grid grid-cols-4 gap-2">
                {roles.map((role, index) => {
                  const selected = active?.id === role.id;
                  return (
                    <li key={role.id} className="relative min-w-0">
                      {index < roles.length - 1 ? (
                        <span
                          className="gtm-flow__connector pointer-events-none absolute left-[calc(50%+1.25rem)] right-[-0.4rem] top-[1.65rem]"
                          aria-hidden="true"
                        />
                      ) : null}
                      <button
                        type="button"
                        role="tab"
                        id={`${panelId}-tab-${role.id}`}
                        aria-selected={selected}
                        aria-controls={`${panelId}-panel`}
                        onClick={() => setActiveId(role.id)}
                        className={`gtm-stage ${role.tone} relative z-[1] w-full rounded-sm border px-2.5 py-3 text-left ${
                          selected ? "gtm-stage--active" : ""
                        }`}
                      >
                        <span className="mt-0 block font-mono text-[0.65rem] text-ink-faint">
                          {role.number}
                        </span>
                        <span className="mt-1 block text-sm font-medium leading-snug text-ink">
                          {role.organization}
                        </span>
                        <span className="mt-1 block font-mono text-[0.6rem] text-ink-faint">
                          {role.duration}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ol>
            </div>

            <div
              className="mt-8 space-y-2 lg:hidden"
              role="list"
              aria-label="Professional experience roles"
            >
              {roles.map((role) => {
                const selected = active?.id === role.id;
                return (
                  <button
                    key={role.id}
                    type="button"
                    onClick={() => setActiveId(role.id)}
                    className={`gtm-stage ${role.tone} flex w-full items-start gap-3 border px-4 py-3 text-left ${
                      selected ? "gtm-stage--active" : ""
                    }`}
                    aria-pressed={selected}
                  >
                    <span className="font-mono text-xs text-ink-faint">{role.number}</span>
                    <span className="min-w-0">
                      <span className="block font-medium text-ink">{role.organization}</span>
                      <span className="mt-0.5 block text-sm text-ink-muted">{role.title}</span>
                      <span className="mt-1 block font-mono text-[0.65rem] text-ink-faint">
                        {role.duration}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>

            {active ? (
              <ExperienceDetailPanel
                role={active}
                panelId={panelId}
                className={`gtm-stage ${active.tone} mt-8 border p-6 md:p-8`}
              />
            ) : null}
          </section>

          <section className="mt-16" aria-labelledby="ai-exp-themes-heading">
            <SectionHeading title="What I've worked on across these roles" />
            <ul className="mt-8 grid gap-4 sm:grid-cols-2">
              {page.themes.map((theme) => (
                <li key={theme.title}>
                  <Link
                    to={theme.href}
                    className={`gtm-stage ${theme.tone} block h-full border p-5 transition-opacity hover:opacity-95`}
                  >
                    <h3 className="font-display text-xl text-ink">{theme.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                      {theme.summary}
                    </p>
                    <span className="btn-action mt-4 inline-flex">{theme.linkLabel}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          <section className="mt-16" aria-labelledby="ai-exp-proof-heading">
            <SectionHeading title="Proof of engineering work" tone="violet" />
            <ReadingSurface variant="violet" rail flush className="mt-3">
              <p className="max-w-measure text-sm text-ink-muted">
                Canonical public archive for coding evaluation and preference-shaped tasks.
                Figures below are repository-stated; this is not a reward-model trainer or
                production PPO/DPO loop.
              </p>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-ink-muted">
                {page.rlhfProofPoints.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </ReadingSurface>
            <UniversalProjectShowcase
              projects={[openaiRlhfShowcaseCard]}
              className="mt-10 space-y-12"
            />
          </section>

          <section className="mt-16" aria-labelledby="ai-exp-education-heading">
            <SectionHeading title="Education" tone="amber" />
            <div className="gtm-stage gtm-stage--business mt-6 max-w-xl border p-5">
              <h3 className="font-display text-xl text-ink">{edu.institution}</h3>
              <p className="mt-2 text-sm text-ink-muted">
                {edu.degree}
                {edu.location ? ` · ${edu.location}` : ""}
              </p>
              <p className="mt-2 font-mono text-xs text-ink-faint">
                {edu.duration} · {edu.grade}
              </p>
            </div>
          </section>

          <section className="mt-16" aria-labelledby="ai-exp-caps-heading">
            <SectionHeading title="Engineering capabilities" tone="blue" />
            <ReadingSurface variant="blue" rail flush className="mt-3">
              <p className="max-w-measure text-sm text-ink-muted">
                Categories map to the{" "}
                <Link to="/ai-engineering/skills" className="btn-action btn-architecture">
                  Skills &amp; Tools
                </Link>{" "}
                directory. Depth and evidence stay on that page and the data dossier.
              </p>
            </ReadingSurface>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {page.capabilityGroups.map((group, index) => {
                const capTones = [
                  "gtm-stage--discovery",
                  "gtm-stage--intel",
                  "gtm-stage--measure",
                  "gtm-stage--business",
                  "gtm-stage--outbound",
                  "gtm-stage--slate",
                ] as const;
                return (
                  <li
                    key={group.title}
                    className={`gtm-stage ${capTones[index % capTones.length]} border p-5`}
                  >
                    <h3 className="font-display text-lg text-ink">
                      <Link
                        to="/ai-engineering/skills"
                        className="transition-colors hover:text-accent"
                      >
                        {group.title}
                      </Link>
                    </h3>
                    <ul className="mt-3 flex flex-wrap gap-2" aria-label={group.title}>
                      {group.items.map((item) => (
                        <li key={item} className="featured-case__tag">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </li>
                );
              })}
            </ul>
          </section>

          <section
            className="mt-16 border border-rule bg-paper-elevated p-6 md:p-8"
            aria-labelledby="ai-exp-cta-heading"
          >
            <h2
              id="ai-exp-cta-heading"
              className="font-display text-3xl text-ink md:text-4xl"
            >
              {page.cta.heading}
            </h2>
            <p className="mt-4 max-w-measure text-ink-muted leading-relaxed">
              {page.cta.description}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={page.cta.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                View Resume ↗
              </a>
              <Link to={page.cta.projectsHref} className="btn-secondary">
                Explore Projects
              </Link>
              <Link to={page.cta.contactHref} className="btn-secondary">
                Contact Me
              </Link>
              <a
                href={page.cta.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
              >
                LinkedIn ↗
              </a>
            </div>
          </section>

          <ContactCta prompt="For AI evaluation, RLHF, benchmark, or LLM infrastructure roles, use contact or Calendly." />
        </div>
      </article>
    </>
  );
}

/** Expanded role detail panel (desktop tab panel + mobile scroll target). */
function ExperienceDetailPanel({
  role,
  panelId,
  className,
}: {
  role: AiExpRole;
  panelId: string;
  className: string;
}) {
  return (
    <div
      id={`${panelId}-panel`}
      role="tabpanel"
      aria-labelledby={`${panelId}-tab-${role.id}`}
      className={`${className} scroll-mt-24`}
      data-role-id={role.id}
    >
      {/* Stable hash target for deep links from other pages */}
      <div id={role.id} className="sr-only" aria-hidden="true" />
      <div className="flex flex-wrap items-baseline gap-3">
        <p className="font-mono text-xs text-ink-faint">{role.number}</p>
        <h3 className="font-display text-2xl text-ink md:text-3xl">
          {role.organization}
        </h3>
      </div>
      <p className="mt-2 text-base font-medium text-ink">{role.title}</p>
      <p className="mt-1 font-mono text-xs text-ink-faint">
        {role.duration} · {role.category}
      </p>
      <p className="mt-4 max-w-measure text-ink-muted leading-relaxed">{role.summary}</p>
      <p className="mt-3 max-w-measure font-mono text-[0.7rem] leading-relaxed text-ink-faint">
        {role.relationshipNote}
      </p>

      <div className="mt-8 grid gap-8 md:grid-cols-2">
        <div>
          <p className="font-mono text-xs text-ink-faint">Contributions</p>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-ink">
            {role.contributions.map((item) => (
              <li key={item} className="leading-relaxed">
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div className="space-y-6">
          <div>
            <p className="font-mono text-xs text-ink-faint">Core capabilities</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {role.capabilities.map((item) => (
                <li key={item} className="featured-case__tag">
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="font-mono text-xs text-ink-faint">Tools</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {role.tools.map((item) => (
                <li key={item} className="featured-case__tag">
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="font-mono text-xs text-ink-faint">Evidence</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {role.evidenceLinks.map((link) =>
                link.external ? (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-action"
                    >
                      {link.label} ↗
                    </a>
                  </li>
                ) : (
                  <li key={link.href}>
                    <Link to={link.href} className="btn-action">
                      {link.label}
                    </Link>
                  </li>
                ),
              )}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
