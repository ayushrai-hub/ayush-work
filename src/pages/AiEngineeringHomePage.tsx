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
import { useCallback, useState } from "react";
import { Link } from "react-router-dom";
import PageSEO from "../components/site/PageSEO";
import ContactCta from "../components/site/ContactCta";
import MediaFrame from "../components/editorial/MediaFrame";
import MediaLightbox from "../components/editorial/MediaLightbox";
import PortraitFrame from "../components/editorial/PortraitFrame";
import Prose from "../components/editorial/Prose";
import SectionHeading from "../components/editorial/SectionHeading";
import AiSystemArchitecture from "../components/ai-engineering/AiSystemArchitecture";
import {
  aiEngDomainCards,
  aiEngExperience,
  aiEngMoreProjects,
  aiEngPowLabs,
  aiEngProjects,
  aiEngStats,
  aiEngToolGroups,
  aiEngineeringHome,
  type AiEngProjectCard,
} from "../content/aiEngineeringHome";
import { getLoomSlot, person, toolLogoUrl } from "../content";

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
          <section className="grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_14rem] lg:gap-16">
            <div className="hero-copy border border-rule bg-paper-elevated p-6 sm:p-8 md:p-10">
              <p className="font-mono text-xs tracking-wide text-ink-faint">{home.eyebrow}</p>
              <h1 className="mt-3 font-display text-5xl font-semibold tracking-tight text-ink sm:text-6xl md:text-7xl">
                {home.title}
              </h1>
              <p className="mt-4 font-mono text-sm text-ink-muted">{home.roleLine}</p>
              <p className="mt-8 max-w-measure font-display text-2xl leading-snug text-ink md:text-3xl">
                {home.headline}
              </p>
              <Prose className="mt-6">
                <p>{home.dek}</p>
                <p>{home.supporting}</p>
              </Prose>
              <div className="mt-8 flex flex-wrap gap-2">
                <a href="#ai-projects" className="btn-primary">
                  View projects
                </a>
                <Link to="/ai-engineering/skills" className="btn-secondary">
                  Technical skills
                </Link>
                <Link to="/ai-engineering/about" className="btn-secondary">
                  About me
                </Link>
                <a
                  href={person.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary"
                >
                  Resume ↗
                </a>
                <Link to="/contact" className="btn-secondary">
                  Contact me
                </Link>
              </div>
            </div>
            {person.portrait && (
              <PortraitFrame
                src={person.portrait}
                alt={`${person.name} portrait`}
                className="mx-auto w-full max-w-[14rem] lg:mx-0"
              />
            )}
          </section>

          <section className="mt-16">
            <SectionHeading title="Engineering at a glance" />
            <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {aiEngStats.map((stat) => (
                <li
                  key={stat.label}
                  className="border border-rule bg-paper-elevated p-4"
                >
                  <p className="font-display text-2xl text-ink">{stat.value}</p>
                  <p className="mt-1 font-mono text-xs text-ink-faint">{stat.label}</p>
                  <p className="mt-2 text-sm text-ink-muted">{stat.context}</p>
                </li>
              ))}
            </ul>
          </section>

          <section className="mt-16">
            <SectionHeading
              title="Who I am as an AI engineer"
              link={{ to: "/ai-engineering/about", label: "Full about" }}
            />
            <Prose>
              <p>
                Background in software engineering and AI evaluation. SDE / AI Engineer at FoCDoT;
                contract evaluation contributor through Outlier. I build LLM-shaped products and
                labs where scores, tax, merges, and writes stay in deterministic code with human
                gates — not in unconstrained model output.
              </p>
            </Prose>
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
            <ol className="divide-y divide-rule border-y border-rule">
              {aiEngProjects.map((project) => (
                <AiEngProjectRow key={project.number} project={project} />
              ))}
            </ol>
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
            <SectionHeading title="AI engineering experience" />
            <ol className="space-y-6">
              {aiEngExperience.map((role) => (
                <li key={role.slug} className="border border-rule bg-paper-elevated p-5">
                  <h3 className="font-display text-xl text-ink">
                    {role.organization} — {role.title}
                  </h3>
                  <p className="mt-1 font-mono text-xs text-ink-faint">
                    {role.start} → {role.end} · {role.location}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-ink-muted">{role.narrative}</p>
                  <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-ink-muted">
                    {role.highlights.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
          </section>

          <section className="mt-16 border border-rule bg-paper-elevated p-6 sm:p-8" aria-labelledby="ai-philosophy-heading">
            <p className="font-mono text-xs uppercase tracking-wide text-ink-faint">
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
                <li key={point} className="border border-rule bg-paper px-4 py-3 text-sm text-ink-muted">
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
            <p className="max-w-measure text-sm text-ink-muted">
              Same card language as the GTM Skills &amp; Tools directory. Logos are vendor marks;
              status labels stay honest.
            </p>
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
                className="btn-primary"
              >
                View resume ↗
              </a>
              <a
                href={person.primaryProfiles.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
              >
                GitHub ↗
              </a>
              <a
                href={person.primaryProfiles.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
              >
                LinkedIn ↗
              </a>
              <Link to="/contact" className="btn-secondary">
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

/** One selected project: copy left, Evidence (Loom media when available) right. */
function AiEngProjectRow({ project }: { project: AiEngProjectCard }) {
  const loom = project.loomId ? getLoomSlot(project.loomId) : undefined;
  const loomUrl = loom?.url;
  const stillSrc = loom?.thumbnail;
  const enhancedSrc = loom?.enhancedThumbnail;
  const [mediaMode, setMediaMode] = useState<"image" | "video" | null>(null);
  const [enhanced, setEnhanced] = useState(false);
  const closeMedia = useCallback(() => setMediaMode(null), []);
  const displaySrc = enhanced && enhancedSrc ? enhancedSrc : stillSrc;

  return (
    <li className="grid gap-6 py-10 md:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
      <div>
        <p className="font-mono text-xs text-ink-faint">{project.number}</p>
        <h3 className="mt-2 font-display text-2xl text-ink">{project.title}</h3>
        <p className="mt-4 text-sm text-ink-muted">
          <span className="font-medium text-ink">Problem. </span>
          {project.problem}
        </p>
        <p className="mt-3 text-sm text-ink-muted">
          <span className="font-medium text-ink">Approach. </span>
          {project.approach}
        </p>
        <p className="mt-3 text-sm text-ink-muted">
          <span className="font-medium text-ink">Outcomes. </span>
          {project.outcomes}
        </p>
        <ul className="mt-4 flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <li
              key={tech}
              className="border border-rule bg-paper px-2.5 py-1 font-mono text-xs text-ink-muted"
            >
              {tech}
            </li>
          ))}
        </ul>
        <div className="mt-5 flex flex-wrap gap-2">
          <Link to={project.href} className="btn-action">
            Case study
          </Link>
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-action"
            >
              GitHub ↗
            </a>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-action"
            >
              Live ↗
            </a>
          )}
          {loomUrl && (
            <button
              type="button"
              className="btn-action"
              onClick={() => setMediaMode("video")}
            >
              Watch walkthrough
            </button>
          )}
          {project.powHref && (
            <Link to={project.powHref} className="btn-action">
              Open lab
            </Link>
          )}
        </div>
      </div>

      <div className="min-w-0">
        <p className="mb-3 font-mono text-xs uppercase tracking-wide text-ink-faint">
          Evidence
        </p>
        {loomUrl && stillSrc ? (
          <>
            <MediaFrame aspect="video" interactive>
              <div className="group relative h-full w-full">
                <button
                  type="button"
                  className="absolute inset-0 z-0 block h-full w-full cursor-zoom-in"
                  onClick={() => setMediaMode("image")}
                  aria-label={`View preview: ${project.title}`}
                >
                  <img
                    src={displaySrc}
                    alt={loom?.title ?? `${project.title} walkthrough preview`}
                    width={1280}
                    height={720}
                    loading="lazy"
                    decoding="async"
                    className="media-frame__image h-full w-full object-cover object-top"
                  />
                </button>
                <div className="absolute bottom-3 left-3 right-3 z-10 flex flex-wrap items-center justify-between gap-2">
                  {enhancedSrc ? (
                    <button
                      type="button"
                      className="btn-action"
                      aria-pressed={enhanced}
                      onClick={(e) => {
                        e.stopPropagation();
                        setEnhanced((value) => !value);
                      }}
                    >
                      {enhanced ? "Static preview" : "Enhance preview"}
                    </button>
                  ) : (
                    <span />
                  )}
                  <button
                    type="button"
                    className="flex items-center gap-2 border border-rule bg-paper/95 px-3 py-2 shadow-sm transition-colors hover:border-accent"
                    onClick={(e) => {
                      e.stopPropagation();
                      setMediaMode("video");
                    }}
                    aria-label={`Watch walkthrough: ${loom?.title ?? project.title}`}
                  >
                    <span className="flex h-8 w-8 items-center justify-center rounded-full border border-rule text-accent">
                      <svg
                        viewBox="0 0 24 24"
                        className="ml-0.5 h-4 w-4"
                        fill="currentColor"
                        aria-hidden
                      >
                        <path d="M8 5.5v13l11-6.5L8 5.5z" />
                      </svg>
                    </span>
                    <span className="font-mono text-[0.65rem] uppercase tracking-wide text-ink">
                      Watch walkthrough
                    </span>
                  </button>
                </div>
              </div>
            </MediaFrame>
            {loom?.description ? (
              <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                {loom.description}
              </p>
            ) : null}
            <div className="mt-3 flex flex-wrap gap-2">
              <a
                href={loomUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-action"
              >
                Open on Loom ↗
              </a>
              <Link to="/ai-engineering/data" className="btn-action">
                Data dossier
              </Link>
            </div>
            {mediaMode && (
              <MediaLightbox
                open
                onClose={closeMedia}
                title={
                  mediaMode === "video"
                    ? (loom?.title ?? `${project.title} walkthrough`)
                    : project.title
                }
                mode={mediaMode}
                imageSrc={stillSrc}
                imageAlt={loom?.title ?? project.title}
                videoUrl={loomUrl}
              />
            )}
          </>
        ) : (
          <div className="border border-dashed border-rule bg-paper p-5">
            <p className="text-sm leading-relaxed text-ink-muted">
              Details, limitations, and linked repositories live on the case study or POW
              route. Numbers on this card match the published dossier — no extra claims.
            </p>
            <Link to="/ai-engineering/data" className="btn-action mt-4">
              Projects &amp; data
            </Link>
          </div>
        )}
      </div>
    </li>
  );
}
