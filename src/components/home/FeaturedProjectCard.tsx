/**
 * Image-led gallery card for one featured GTM system on the homepage.
 *
 * Shows a 16:9 capture (or placeholder), category, problem/build copy, stack,
 * capabilities, and real links only. Loom opens in ProjectVideoModal when a
 * recording URL exists; otherwise the walkthrough slot stays honest.
 *
 * Connects to:
 * - FeaturedGtmProjects
 * - FeaturedProjectCard type from src/content/homeGtm.ts
 * - ProjectVideoModal
 */
import { useCallback, useState } from "react";
import { Link } from "react-router-dom";
import type { FeaturedProjectCard as FeaturedProjectCardData } from "../../content";
import ProjectVideoModal from "./ProjectVideoModal";

/** Props for FeaturedProjectCard. */
export interface FeaturedProjectCardProps {
  project: FeaturedProjectCardData;
}

/** One featured GTM system in the homepage gallery. */
export default function FeaturedProjectCard({ project }: FeaturedProjectCardProps) {
  const [videoOpen, setVideoOpen] = useState(false);
  const loomUrl = project.loom?.url;
  const previewSrc = project.loom?.thumbnail ?? project.image.src;
  const closeVideo = useCallback(() => setVideoOpen(false), []);

  return (
    <article className="featured-card group flex h-full flex-col border border-rule bg-paper-elevated">
      <div className="featured-card__media relative aspect-video overflow-hidden border-b border-rule bg-paper">
        {previewSrc ? (
          <img
            src={previewSrc}
            alt={project.image.alt}
            width={1280}
            height={720}
            loading="lazy"
            decoding="async"
            className="featured-card__image h-full w-full object-cover object-top"
          />
        ) : (
          <div
            className="featured-card__placeholder flex h-full flex-col justify-between p-5"
            role="img"
            aria-label={project.image.alt}
          >
            <span className="font-mono text-[0.65rem] uppercase tracking-wide text-ink-faint">
              Image slot · {project.slug}
            </span>
            <p className="max-w-[18rem] text-sm text-ink-muted">{project.image.alt}</p>
            <span className="font-mono text-[0.65rem] text-ink-faint">
              Drop capture into public/images/work/
            </span>
          </div>
        )}

        {loomUrl ? (
          <button
            type="button"
            className="featured-card__play absolute inset-0 flex flex-col items-center justify-center gap-2 bg-ink/0 transition-colors duration-200 group-hover:bg-ink/25"
            onClick={() => setVideoOpen(true)}
            aria-label={`Watch walkthrough: ${project.loom?.title ?? project.title}`}
          >
            <span className="featured-card__play-btn flex h-14 w-14 items-center justify-center rounded-full border border-paper/80 bg-paper/95 text-accent shadow-sm transition-transform duration-200">
              <PlayIcon />
            </span>
            <span className="rounded-sm bg-paper/95 px-2.5 py-1 font-mono text-[0.65rem] uppercase tracking-wide text-ink">
              Watch walkthrough
            </span>
          </button>
        ) : (
          <div className="absolute inset-x-0 bottom-0 border-t border-dashed border-rule/80 bg-paper/90 px-3 py-2">
            <p className="font-mono text-[0.65rem] text-ink-faint">
              Walkthrough slot · {project.loomId} · recording coming soon
            </p>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-4 p-5">
        <header>
          <p className="font-mono text-[0.65rem] uppercase tracking-wide text-ink-faint">
            {project.categoryLabel}
          </p>
          <h3 className="mt-1.5 font-display text-xl text-ink md:text-2xl">
            <Link to={project.href} className="transition-colors hover:text-accent">
              {project.title}
            </Link>
          </h3>
        </header>

        <div className="space-y-3 text-sm leading-relaxed text-ink-muted">
          <p>
            <span className="font-mono text-[0.65rem] uppercase tracking-wide text-ink-faint">
              Problem
            </span>
            <span className="mt-1 block text-ink-muted">{project.problem}</span>
          </p>
          <p>
            <span className="font-mono text-[0.65rem] uppercase tracking-wide text-ink-faint">
              What I built
            </span>
            <span className="mt-1 block text-ink-muted">{project.build}</span>
          </p>
        </div>

        {project.technologies.length > 0 && (
          <ul className="flex flex-wrap gap-1.5" aria-label="Technologies">
            {project.technologies.slice(0, 5).map((tech) => (
              <li
                key={tech}
                className="border border-rule bg-paper px-2 py-0.5 font-mono text-[0.65rem] text-ink-muted"
              >
                {tech}
              </li>
            ))}
          </ul>
        )}

        {project.capabilities.length > 0 && (
          <ul className="space-y-1.5 border-t border-rule pt-3" aria-label="Capabilities">
            {project.capabilities.map((item) => (
              <li key={item} className="flex gap-2 text-sm text-ink-muted">
                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        )}

        <div className="mt-auto flex flex-wrap gap-2 border-t border-rule pt-4">
          <Link to={project.href} className="sheet-action">
            On this site
          </Link>
          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="sheet-action"
            >
              Live
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="sheet-action"
            >
              GitHub
            </a>
          )}
          {loomUrl && (
            <button type="button" className="sheet-action" onClick={() => setVideoOpen(true)}>
              Watch walkthrough
            </button>
          )}
        </div>
      </div>

      {loomUrl && (
        <ProjectVideoModal
          open={videoOpen}
          onClose={closeVideo}
          url={loomUrl}
          title={project.loom?.title ?? `${project.title} walkthrough`}
        />
      )}
    </article>
  );
}

/** Compact play glyph for the walkthrough control. */
function PlayIcon() {
  return (
    <svg viewBox="0 0 24 24" className="ml-0.5 h-5 w-5" fill="currentColor" aria-hidden>
      <path d="M8 5.5v13l11-6.5L8 5.5z" />
    </svg>
  );
}
