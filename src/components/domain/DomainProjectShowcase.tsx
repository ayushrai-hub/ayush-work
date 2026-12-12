/**
 * Domain Products & Projects showcase with media + Loom placeholders.
 *
 * Pastel-framed cards inspired by Core Engineering Domains tones. Real
 * screenshots and Loom URLs only when present in domainPortfolios; otherwise
 * honest placeholders. Does not invent media.
 *
 * Connects to:
 * - DomainProjectsPage; domainPortfolios.projects
 * - MediaFrame, VideoEmbed, getLoomSlot
 */
import { Link } from "react-router-dom";
import type { DomainProjectEntry } from "../../content/domainPortfolios";
import { getLoomSlot } from "../../content/homeGtm";
import MediaFrame from "../editorial/MediaFrame";
import VideoEmbed from "../editorial/VideoEmbed";

/** Props for the project showcase list. */
export interface DomainProjectShowcaseProps {
  projects: readonly DomainProjectEntry[];
  /** Optional tone rotation for card frames. */
  tones?: readonly string[];
}

const DEFAULT_TONES = [
  "gtm-stage--intel",
  "gtm-stage--discovery",
  "gtm-stage--outbound",
  "gtm-stage--measure",
  "gtm-stage--business",
  "gtm-stage--agents",
  "gtm-stage--slate",
] as const;

/** Visual portfolio list for one domain. */
export default function DomainProjectShowcase({
  projects,
  tones = DEFAULT_TONES,
}: DomainProjectShowcaseProps) {
  return (
    <ul className="mt-10 space-y-12">
      {projects.map((project, index) => {
        const tone = tones[index % tones.length] ?? "gtm-stage--slate";
        const loom = project.loomId ? getLoomSlot(project.loomId) : undefined;
        return (
          <li key={project.id}>
            <article
              className={`gtm-stage ${tone} grid gap-8 border p-5 md:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] md:p-6`}
            >
              <div className="min-w-0">
                <p className="font-mono text-xs text-ink-faint">
                  {String(index + 1).padStart(2, "0")} · {project.categoryLabel} ·{" "}
                  {project.status}
                </p>
                <h3 className="mt-2 font-display text-2xl text-ink md:text-3xl">
                  <Link to={project.href} className="transition-colors hover:text-accent">
                    {project.title}
                  </Link>
                </h3>
                <p className="mt-5">
                  <span className="font-mono text-[0.65rem] uppercase tracking-wide text-ink-faint">
                    Problem
                  </span>
                  <span className="mt-1.5 block text-ink-muted">{project.problem}</span>
                </p>
                <p className="mt-4 text-ink-muted leading-relaxed">{project.description}</p>
                {project.technologies.length > 0 ? (
                  <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies">
                    {project.technologies.map((tech) => (
                      <li key={tech} className="featured-case__tag">
                        {tech}
                      </li>
                    ))}
                  </ul>
                ) : null}
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link to={project.href} className="btn-primary">
                    Case study
                  </Link>
                  {project.githubUrl ? (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-secondary"
                    >
                      GitHub ↗
                    </a>
                  ) : null}
                  {project.demoUrl ? (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-secondary"
                    >
                      Live demo ↗
                    </a>
                  ) : null}
                </div>
              </div>

              <div className="min-w-0 space-y-4">
                <div>
                  <p className="mb-2 font-mono text-xs text-ink-faint">Screenshots</p>
                  {project.imageSrc ? (
                    <MediaFrame aspect="video" aria-label={project.imageAlt}>
                      <img
                        src={project.imageSrc}
                        alt={project.imageAlt}
                        className="h-full w-full object-cover"
                        loading="lazy"
                      />
                    </MediaFrame>
                  ) : (
                    <MediaFrame aspect="video" pending aria-label={project.imageAlt}>
                      <div className="flex h-full min-h-[12rem] flex-col items-center justify-center gap-2 px-4 text-center">
                        <p className="font-mono text-xs uppercase tracking-wide text-ink-faint">
                          Screenshot placeholder
                        </p>
                        <p className="text-sm text-ink-muted">{project.imageAlt}</p>
                      </div>
                    </MediaFrame>
                  )}
                </div>
                <div>
                  <p className="mb-2 font-mono text-xs text-ink-faint">Walkthrough</p>
                  <VideoEmbed
                    url={loom?.url}
                    title={loom?.title ?? `${project.title} walkthrough`}
                    placeholderHeading="Walkthrough coming soon"
                    plannedTopics={[
                      "What the system does",
                      "Problem and approach",
                      "Architecture and trade-offs",
                    ]}
                    thumbnailSrc={loom?.thumbnail ?? project.imageSrc}
                    slot={project.id}
                  />
                </div>
              </div>
            </article>
          </li>
        );
      })}
    </ul>
  );
}
