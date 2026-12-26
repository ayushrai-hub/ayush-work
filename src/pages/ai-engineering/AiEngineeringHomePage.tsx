/**
 * `/ai-engineering` — hiring-focused AI Engineering homepage.
 *
 * Structural peer to the GTM homepage. Technical dossier lives at
 * `/ai-engineering/data`. Facts come from aiEngineeringHome.ts (sourced from
 * domains/experience/POW records). GTM-Strato Evidence column embeds the
 * shared Loom slot (thumbnail + lightbox) from homeGtm.loomSlots.
 *
 * Connects to:
 * - App.tsx route `ai-engineering`; prerendered via STATIC_PAGES
 * - AiEngineeringLayout chrome; ContactCta; content/aiEngineeringHome.ts
 * - MediaFrame / MediaLightbox; getLoomSlot from homeGtm
 */
import { Link } from "react-router-dom";
import PageSEO from "../../components/site/PageSEO";
import ContactCta from "../../components/site/ContactCta";
import PortraitFrame from "../../components/editorial/PortraitFrame";
import Prose from "../../components/editorial/Prose";
import ReadingSurface from "../../components/editorial/ReadingSurface";
import SectionHeading from "../../components/editorial/SectionHeading";
import AiSystemArchitecture from "../../components/ai-engineering/AiSystemArchitecture";
import UniversalProjectShowcase from "../../components/domain/UniversalProjectShowcase";
import {
  aiEngDomainCards,
  aiEngExperience,
  aiEngMoreProjects,
  aiEngPowLabs,
  aiEngProjects,
  aiEngStats,
  aiEngToolGroups,
  aiEngineeringHome,
} from "../../content/domains/aiEngineeringHome";
import { fromAiEngProject } from "../../content/core/universalProject";
import { person, toolLogoUrl } from "../../content";

/** AI Engineering homepage. */
export default function AiEngineeringHomePage() {
  const home = aiEngineeringHome;

  return (
    <>
      <PageSEO
        title="AI Engineer Portfolio"
        description="Ayush Rai — AI Engineer. LLM evaluation, agents, retrieval, and human-gated AI systems. Verified projects, POW labs, and technical evidence."
        path="/ai-engineering"
      />
      <article>
        <div className="site-shell page-section pt-16 md:pt-24">
          <section className="grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_18rem] lg:gap-12">
            <div
              className="hero-copy border p-6 sm:p-8 md:p-10"
              style={{
                borderColor: "var(--border-blue)",
                borderTopWidth: "3px",
                borderTopColor: "var(--stage-discovery)",
                backgroundColor: "color-mix(in srgb, var(--surface-blue) 48%, var(--surface-primary))",
              }}
            >
              <p
                className="inline-flex items-center gap-2 font-mono text-xs tracking-wide"
                style={{ color: "var(--accent-blue)" }}
              >
                <span
                  className="inline-block h-1.5 w-1.5 rounded-full"
                  style={{ backgroundColor: "var(--stage-discovery)" }}
                  aria-hidden="true"
                />
                <span>{home.eyebrow}</span>
              </p>
              <h1 className="mt-3 font-display text-5xl font-semibold tracking-tight text-ink sm:text-6xl md:text-7xl">
                {home.title}
              </h1>
              <p className="mt-4 font-mono text-sm" style={{ color: "var(--accent-blue)" }}>
                {home.roleLine}
              </p>
              <p className="mt-8 max-w-measure font-display text-2xl leading-snug text-ink md:text-3xl">
                {home.headline}
              </p>
              <Prose className="mt-6">
                <p>{home.dek}</p>
                <p>{home.supporting}</p>
              </Prose>
              <div className="mt-8 flex flex-wrap gap-2">
                <a href="#ai-projects" className="btn-primary btn-ai">
                  View projects
                </a>
                <Link to="/ai-engineering/skills" className="btn-secondary btn-architecture">
                  Technical skills
                </Link>
                <Link to="/ai-engineering/about" className="btn-secondary btn-who">
                  About me
                </Link>
                <a
                  href={person.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary btn-github"
                >
                  Resume ↗
                </a>
                <Link to="/contact" className="btn-secondary btn-contact">
                  Contact me
                </Link>
              </div>
            </div>
            {person.portrait && (
              <PortraitFrame
                src={person.portrait}
                alt={`${person.name} portrait`}
                width={736}
                height={920}
                loading="eager"
                className="mx-auto w-full max-w-[16rem] sm:max-w-[18rem] lg:mx-0 lg:max-w-none"
                imgClassName="aspect-[4/5] w-full object-cover object-[50%_20%]"
              />
            )}
          </section>

          <section className="mt-16">
            <SectionHeading title="Engineering at a glance" tone="blue" />
            <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {aiEngStats.map((stat, index) => {
                const statTones = [
                  "gtm-stage--discovery",
                  "gtm-stage--intel",
                  "gtm-stage--measure",
                  "gtm-stage--business",
                ] as const;
                return (
                  <li
                    key={stat.label}
                    className={`gtm-stage ${statTones[index % statTones.length]} border p-4`}
                  >
                    <p className="font-display text-2xl text-ink">{stat.value}</p>
                    <p className="mt-1 font-mono text-xs text-ink-muted">{stat.label}</p>
                    <p className="mt-2 text-sm text-ink-muted">{stat.context}</p>
                  </li>
                );
              })}
            </ul>
          </section>

          <section className="mt-16">
            <SectionHeading
              title="Who I am as an AI engineer"
              link={{ to: "/ai-engineering/about", label: "Full about" }}
              tone="blue"
            />
            <ReadingSurface variant="blue" rail flush>
              <Prose>
                <p>
                  Background in software engineering and AI evaluation. SDE / AI Engineer at FoCDoT;
                  contract evaluation contributor through Outlier. I build LLM-shaped products and
                  labs where scores, tax, merges, and writes stay in deterministic code with human
                  gates — not in unconstrained model output.
                </p>
              </Prose>
            </ReadingSurface>
          </section>

          <AiSystemArchitecture />

          <section className="mt-16">
            <SectionHeading title="Core engineering domains" />
            <ul className="grid gap-3 md:grid-cols-2">
              {aiEngDomainCards.map((card) => (
                <li
                  key={card.title}
                  className={`gtm-stage ${card.tone ?? "gtm-stage--slate"} border p-5`}
                >
                  <h3 className="font-display text-xl text-ink">{card.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">{card.summary}</p>
                  <p className="mt-3 font-mono text-xs text-ink-faint">{card.tools}</p>
                  <p className="mt-2 text-sm text-ink-muted">{card.evidenceLabel}</p>
                  <Link to={card.href} className="btn-action mt-4">
                    Open evidence
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          <section id="ai-projects" className="mt-16 scroll-mt-24">
            <SectionHeading
              title="Selected AI engineering projects"
              link={{ to: "/ai-engineering/data", label: "Full data dossier" }}
            />
            <UniversalProjectShowcase
              projects={aiEngProjects.map((project, index) =>
                fromAiEngProject(project, index),
              )}
            />
            <ul className="mt-8 flex flex-wrap gap-2">
              {aiEngMoreProjects.map((item) => (
                <li key={item.href}>
                  <Link to={item.href} className="btn-action" title={item.note}>
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          <section className="mt-16">
            <SectionHeading title="AI engineering experience" tone="blue" />
            <ol className="space-y-6">
              {aiEngExperience.map((role, index) => {
                const expTone = index % 2 === 0 ? "gtm-stage--discovery" : "gtm-stage--intel";
                return (
                  <li key={role.slug} className={`gtm-stage ${expTone} border p-5`}>
                    <h3 className="font-display text-xl text-ink">
                      {role.organization} — {role.title}
                    </h3>
                    <p className="mt-1 font-mono text-xs text-ink-muted">
                      {role.start} → {role.end} · {role.location}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-ink-muted">{role.narrative}</p>
                    <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-ink-muted">
                      {role.highlights.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </li>
                );
              })}
            </ol>
          </section>

          <section
            className="mt-16 border p-6 sm:p-8"
            style={{
              borderColor: "var(--border-violet)",
              borderLeftWidth: "3px",
              borderLeftColor: "var(--stage-measure)",
              backgroundColor: "color-mix(in srgb, var(--surface-violet) 72%, var(--surface-primary))",
            }}
            aria-labelledby="ai-philosophy-heading"
          >
            <p
              className="font-mono text-xs uppercase tracking-wide"
              style={{ color: "var(--stage-measure)" }}
            >
              Engineering philosophy
            </p>
            <h2
              id="ai-philosophy-heading"
              className="mt-3 max-w-measure font-display text-2xl text-ink md:text-3xl"
            >
              {home.philosophyTitle}
            </h2>
            <ul className="mt-6 grid gap-3 md:grid-cols-2">
              {home.philosophyPoints.map((point) => (
                <li
                  key={point}
                  className="border bg-paper-elevated px-4 py-3 text-sm text-ink-muted"
                  style={{ borderColor: "var(--border-violet)" }}
                >
                  {point}
                </li>
              ))}
            </ul>
          </section>

          <section className="mt-16">
            <SectionHeading title="Interactive proof of work" />
            <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {aiEngPowLabs.map((lab, index) => {
                const tones = [
                  "gtm-stage--intel",
                  "gtm-stage--outbound",
                  "gtm-stage--discovery",
                  "gtm-stage--measure",
                  "gtm-stage--slate",
                ] as const;
                const tone = tones[index % tones.length];
                return (
                  <li key={lab.href} className={`gtm-stage ${tone} border p-5`}>
                    <h3 className="font-display text-lg text-ink">{lab.title}</h3>
                    <p className="mt-2 text-sm text-ink-muted">{lab.blurb}</p>
                    <Link to={lab.href} className="btn-action mt-4">
                      Open workbench
                    </Link>
                  </li>
                );
              })}
            </ul>
          </section>

          <section className="mt-16">
            <SectionHeading
              title="Technical skills preview"
              link={{ to: "/ai-engineering/skills", label: "Full skills directory" }}
            />
            <ReadingSurface variant="neutral" flush>
              <p className="max-w-measure text-sm text-ink-muted">
                Same card language as the GTM Skills &amp; Tools directory. Logos are vendor marks;
                status labels stay honest.
              </p>
            </ReadingSurface>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {aiEngToolGroups
                .flatMap((group) =>
                  group.items.map((item) => ({ ...item, group: group.title })),
                )
                .filter((item) => item.status === "shipped")
                .slice(0, 9)
                .map((item) => (
                  <li
                    key={`${item.group}-${item.name}`}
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
                      <div className="flex flex-wrap items-baseline gap-2">
                        <p className="font-medium text-ink">{item.name}</p>
                        <span className="font-mono text-[0.65rem] text-ink-faint">
                          Built with
                        </span>
                      </div>
                      <p className="mt-1 text-sm leading-relaxed text-ink-muted">{item.note}</p>
                    </div>
                  </li>
                ))}
            </ul>
            <Link to="/ai-engineering/skills" className="btn-primary mt-6">
              Skills &amp; tools
            </Link>
          </section>

          <section className="mt-16 border-t border-rule pt-12" aria-labelledby="ai-final-cta">
            <h2 id="ai-final-cta" className="font-display text-3xl text-ink">
              {home.finalCta}
            </h2>
            <div className="mt-6 flex flex-wrap gap-2">
              <a
                href={person.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary btn-ai"
              >
                View resume ↗
              </a>
              <a
                href={person.primaryProfiles.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary btn-github"
              >
                GitHub ↗
              </a>
              <a
                href={person.primaryProfiles.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary btn-linkedin"
              >
                LinkedIn ↗
              </a>
              <Link to="/contact" className="btn-secondary btn-contact">
                Contact me
              </Link>
            </div>
          </section>

          <ContactCta prompt="For AI engineering, evaluation systems, or agent tooling roles, use contact, resume, or Calendly." />
        </div>
      </article>
    </>
  );
}
