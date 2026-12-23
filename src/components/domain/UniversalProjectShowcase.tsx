/**
 * Canonical ML-style project/product showcase (pastel stage card, two columns).
 *
 * Left: metadata, problem, solution, stack, actions including Explore system
 * workflow. Right: screenshots + Loom walkthrough (honest placeholders when
 * assets are missing). Reference: /pow/ml-engineer/projects.
 *
 * Connects to:
 * - DomainProjectsPage, FeaturedGtmProjects, AiEngineeringHomePage,
 *   ProductsPage, ProjectsPage
 * - UniversalProjectCard adapters; WorkflowExploreButton; MediaFrame; VideoEmbed
 */
import { useCallback, useState } from "react";
import { Link } from "react-router-dom";
import type { UniversalProjectCard } from "../../content/core/universalProject";
import { resolveWorkflowSlug, toneForIndex } from "../../content/core/universalProject";
import { getLoomSlot } from "../../content/domains/homeGtm";
import { getWorkflowBySlug } from "../../content/workflows/registry";
import MediaFrame from "../editorial/MediaFrame";
import MediaLightbox from "../editorial/MediaLightbox";
import VideoEmbed from "../editorial/VideoEmbed";
import WorkflowExploreButton from "../workflow/WorkflowExploreButton";

/** Props for the universal showcase list. */
export interface UniversalProjectShowcaseProps {
  projects: readonly UniversalProjectCard[];
  /** Optional starting index for 01, 02 numbering. */
  startIndex?: number;
  className?: string;
}

/** ML-reference project showcase list. */
export default function UniversalProjectShowcase({
  projects,
  startIndex = 0,
  className = "mt-10 space-y-12",
}: UniversalProjectShowcaseProps) {
  return (
    <ul className={className}>
      {projects.map((project, i) => (
        <li key={project.id} id={project.id} className="scroll-mt-24">
          <UniversalProjectCardView project={project} index={startIndex + i} />
        </li>
      ))}
    </ul>
  );
}

/** One pastel two-column project card. */
export function UniversalProjectCardView({
  project,
  index,
}: {
  project: UniversalProjectCard;
  index: number;
}) {
  const tone = project.tone ?? toneForIndex(index);
  const loom = project.loomId ? getLoomSlot(project.loomId) : undefined;
  const workflowSlug = resolveWorkflowSlug({
    workflowSlug: project.workflowSlug,
    id: project.id,
    href: project.href,
  });
  const hasWorkflow = Boolean(workflowSlug && getWorkflowBySlug(workflowSlug));
  const [lightbox, setLightbox] = useState(false);
  const closeLightbox = useCallback(() => setLightbox(false), []);
  const gallery = [
    ...(project.imageSrc ? [project.imageSrc] : []),
    ...(project.gallerySrcs ?? []).filter((src) => src !== project.imageSrc),
  ];

  return (
    <article
      className={`gtm-stage ${tone} grid gap-8 border p-5 md:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] md:p-6`}
    >
      <div className="min-w-0">
        <p className="font-mono text-xs text-ink-faint">
          <span>{String(index + 1).padStart(2, "0")}</span>
          <span aria-hidden="true"> · </span>
          <span>{project.categoryLabel}</span>
          <span aria-hidden="true"> · </span>
          <span>{project.status}</span>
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
          <span className="mt-1.5 block text-ink-muted leading-relaxed">{project.problem}</span>
        </p>
        <p className="mt-4">
          <span className="font-mono text-[0.65rem] uppercase tracking-wide text-ink-faint">
            Solution
          </span>
          <span className="mt-1.5 block text-ink-muted leading-relaxed">{project.solution}</span>
        </p>

        {project.technologies.length > 0 ? (
          <div className="mt-5">
            <p className="font-mono text-[0.65rem] uppercase tracking-wide text-ink-faint">
              Technology stack
            </p>
            <ul className="mt-2 flex flex-wrap gap-2" aria-label="Technologies">
              {project.technologies.map((tech) => (
                <li key={tech} className="featured-case__tag">
                  {tech}
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        <div className="mt-6 flex flex-wrap gap-3">
          <Link to={project.href} className="btn-primary btn-projects">
            Case study
          </Link>
          {project.githubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-action btn-github"
            >
              GitHub ↗
            </a>
          ) : null}
          {project.demoUrl ? (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-action btn-architecture"
            >
              Live demo ↗
            </a>
          ) : null}
          {project.secondaryHref && project.secondaryLabel ? (
            <Link to={project.secondaryHref} className="btn-secondary btn-ai">
              {project.secondaryLabel}
            </Link>
          ) : null}
          {hasWorkflow && workflowSlug ? (
            <WorkflowExploreButton slug={workflowSlug} className="btn-action btn-architecture" />
          ) : (
            <span
              className="btn-action btn-github cursor-not-allowed opacity-60"
              title="No verified interactive workflow is registered for this entry yet."
              aria-disabled="true"
            >
              Workflow overview not published
            </span>
          )}
        </div>
      </div>

      <div className="min-w-0 space-y-4">
        <div>
          <p className="mb-2 font-mono text-xs text-ink-faint">Screenshots</p>
          {project.imageSrc ? (
            <MediaFrame aspect="video" interactive aria-label={project.imageAlt}>
              <button
                type="button"
                className="block h-full w-full cursor-zoom-in"
                onClick={() => setLightbox(true)}
                aria-label={`View screenshot: ${project.title}`}
              >
                <img
                  src={project.imageSrc}
                  alt={project.imageAlt}
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              </button>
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
          {gallery.length > 1 ? (
            <ul className="mt-3 flex flex-wrap gap-2" aria-label="More screenshots">
              {gallery.slice(1, 5).map((src) => (
                <li key={src}>
                  <button
                    type="button"
                    className="h-14 w-20 overflow-hidden border border-rule"
                    onClick={() => setLightbox(true)}
                    aria-label={`Open gallery for ${project.title}`}
                  >
                    <img src={src} alt="" className="h-full w-full object-cover" loading="lazy" />
                  </button>
                </li>
              ))}
            </ul>
          ) : null}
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
            inline={Boolean(loom?.url)}
            slot={project.id}
            className="mt-0 max-w-none"
          />
        </div>
      </div>

      {lightbox && project.imageSrc ? (
        <MediaLightbox
          open
          onClose={closeLightbox}
          title={project.title}
          mode="image"
          imageSrc={project.imageSrc}
          imageAlt={project.imageAlt}
        />
      ) : null}
    </article>
  );
}
