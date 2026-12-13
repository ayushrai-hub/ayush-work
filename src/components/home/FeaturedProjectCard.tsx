/**
 * Horizontal case-study row for one featured GTM system on the homepage.
 *
 * Left: number, category, title, problem/build, stack, capabilities, links.
 * Right: MediaFrame 16:9 screenshot (or Loom-ready stage) on the dotted canvas.
 * Screenshot opens MediaLightbox; Loom opens the same lightbox in video mode.
 * Animated Loom previews stay off until the visitor clicks Enhance preview.
 *
 * Connects to:
 * - FeaturedGtmProjects (#gtm-projects)
 * - FeaturedProjectCard type from src/content/homeGtm.ts
 * - MediaFrame, MediaLightbox
 * - WorkflowExploreButton when a verified workflow exists for the slug
 */
import { useCallback, useState } from "react";
import { Link } from "react-router-dom";
import type { FeaturedProjectCard as FeaturedProjectCardData } from "../../content";
import MediaFrame from "../editorial/MediaFrame";
import MediaLightbox from "../editorial/MediaLightbox";
import WorkflowExploreButton from "../workflow/WorkflowExploreButton";

/** Props for FeaturedProjectCard. */
export interface FeaturedProjectCardProps {
  project: FeaturedProjectCardData;
  /** 1-based index shown as 01, 02, … */
  index: number;
}

type MediaMode = "image" | "video" | null;

/** One featured GTM system as a transparent two-column case study. */
export default function FeaturedProjectCard({ project, index }: FeaturedProjectCardProps) {
  const [mediaMode, setMediaMode] = useState<MediaMode>(null);
  const loomUrl = project.loom?.url;
  /** Still frame only by default — never the animated enhanced preview. */
  const stillSrc = project.loom?.thumbnail ?? project.image.src;
  const enhancedSrc = project.loom?.enhancedThumbnail;
  const closeMedia = useCallback(() => setMediaMode(null), []);

  const openImage = useCallback(() => {
    if (stillSrc) setMediaMode("image");
  }, [stillSrc]);

  const openVideo = useCallback(() => {
    if (loomUrl) setMediaMode("video");
  }, [loomUrl]);

  return (
    <article className="featured-case grid gap-8 py-12 md:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] md:items-start md:gap-8 lg:gap-10 xl:gap-14">
      <div className="min-w-0">
        <p className="font-mono text-xs text-ink-faint">
          {String(index).padStart(2, "0")} · {project.categoryLabel}
        </p>
        <h3 className="mt-2 font-display text-2xl text-ink md:text-3xl">
          <Link to={project.href} className="transition-colors hover:text-accent">
            {project.title}
          </Link>
        </h3>

        <div className="mt-6 space-y-5 text-[0.975rem] leading-relaxed text-ink-muted">
          <p>
            <span className="font-mono text-[0.65rem] uppercase tracking-wide text-ink-faint">
              Problem
            </span>
            <span className="mt-1.5 block text-ink-muted">{project.problem}</span>
          </p>
          <p>
            <span className="font-mono text-[0.65rem] uppercase tracking-wide text-ink-faint">
              What I built
            </span>
            <span className="mt-1.5 block text-ink-muted">{project.build}</span>
          </p>
        </div>

        {project.technologies.length > 0 && (
          <ul className="mt-6 flex flex-wrap gap-2" aria-label="Technologies">
            {project.technologies.slice(0, 6).map((tech) => (
              <li key={tech} className="featured-case__tag">
                {tech}
              </li>
            ))}
          </ul>
        )}

        {project.capabilities.length > 0 && (
          <ul className="mt-5 space-y-1.5" aria-label="Capabilities">
            {project.capabilities.map((item) => (
              <li key={item} className="flex gap-2 text-sm text-ink-muted">
                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        )}

        <div className="mt-7 flex flex-wrap gap-2">
          <Link to={project.href} className="btn-action btn-projects">
            On this site
          </Link>
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-action btn-github"
            >
              GitHub <span aria-hidden="true">↗</span>
            </a>
          )}
          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-action btn-architecture"
            >
              Live <span aria-hidden="true">↗</span>
            </a>
          )}
          {loomUrl && (
            <button type="button" className="btn-action btn-calendly" onClick={openVideo}>
              Watch walkthrough
            </button>
          )}
          <WorkflowExploreButton slug={project.slug} className="btn-action btn-architecture" />
        </div>
      </div>

      <div className="min-w-0">
        <CaseStudyMedia
          project={project}
          stillSrc={stillSrc}
          enhancedSrc={enhancedSrc}
          loomUrl={loomUrl}
          onOpenImage={openImage}
          onOpenVideo={openVideo}
        />
      </div>

      {mediaMode && (stillSrc || loomUrl) && (
        <MediaLightbox
          open
          onClose={closeMedia}
          title={
            mediaMode === "video"
              ? (project.loom?.title ?? `${project.title} walkthrough`)
              : project.title
          }
          mode={mediaMode}
          imageSrc={stillSrc}
          imageAlt={project.image.alt}
          videoUrl={loomUrl}
        />
      )}
    </article>
  );
}

/** Props for the right-column media frame. */
interface CaseStudyMediaProps {
  project: FeaturedProjectCardData;
  stillSrc?: string;
  enhancedSrc?: string;
  loomUrl?: string;
  onOpenImage: () => void;
  onOpenVideo: () => void;
}

/**
 * 16:9 proof frame: still screenshot by default. Animated Loom enhancement is
 * opt-in via Enhance preview. Honest pending note when neither asset is ready.
 */
function CaseStudyMedia({
  project,
  stillSrc,
  enhancedSrc,
  loomUrl,
  onOpenImage,
  onOpenVideo,
}: CaseStudyMediaProps) {
  const [enhanced, setEnhanced] = useState(false);
  const canEnhance = Boolean(enhancedSrc);
  const displaySrc = enhanced && enhancedSrc ? enhancedSrc : stillSrc;

  if (!stillSrc && !loomUrl) {
    return (
      <MediaFrame aspect="video" pending className="featured-case__media" aria-label={project.image.alt}>
        <div className="flex h-full flex-col justify-between p-5">
          <span className="font-mono text-[0.65rem] uppercase tracking-wide text-ink-faint">
            Media pending · {project.slug}
          </span>
          <p className="max-w-[20rem] text-sm text-ink-muted">{project.image.alt}</p>
          <span className="font-mono text-[0.65rem] text-ink-faint">
            Add screenshot under public/images/work/ and Loom URL in homeGtm.loomSlots
          </span>
        </div>
      </MediaFrame>
    );
  }

  if (!stillSrc && loomUrl) {
    return (
      <MediaFrame aspect="video" interactive className="featured-case__media">
        <button
          type="button"
          className="featured-case__media--loom-only group relative flex h-full w-full flex-col items-center justify-center gap-3 p-6 text-left"
          onClick={onOpenVideo}
          aria-label={`Watch walkthrough: ${project.loom?.title ?? project.title}`}
        >
          <span className="featured-case__play-btn flex h-14 w-14 items-center justify-center rounded-full border border-rule bg-paper/90 text-accent shadow-sm">
            <PlayIcon />
          </span>
          <span className="font-mono text-[0.65rem] uppercase tracking-wide text-ink">
            Watch walkthrough
          </span>
          <span className="max-w-[16rem] text-center text-sm text-ink-muted">
            {project.image.alt}
          </span>
        </button>
      </MediaFrame>
    );
  }

  return (
    <MediaFrame aspect="video" interactive className="featured-case__media">
      <div className="group relative h-full w-full">
        <button
          type="button"
          className="absolute inset-0 z-0 block h-full w-full cursor-zoom-in"
          onClick={onOpenImage}
          aria-label={`View screenshot: ${project.title}`}
        >
          <img
            src={displaySrc}
            alt={project.image.alt}
            width={1280}
            height={720}
            loading="lazy"
            decoding="async"
            className="media-frame__image featured-case__image h-full w-full object-cover object-top"
          />
        </button>

        <div className="absolute bottom-3 left-3 right-3 z-10 flex flex-wrap items-center justify-between gap-2">
          {canEnhance ? (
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

          {loomUrl && (
            <button
              type="button"
              className="featured-case__play flex items-center gap-2 border border-rule bg-paper/95 px-3 py-2 shadow-sm transition-colors hover:border-accent"
              onClick={(e) => {
                e.stopPropagation();
                onOpenVideo();
              }}
              aria-label={`Watch walkthrough: ${project.loom?.title ?? project.title}`}
            >
              <span className="featured-case__play-btn flex h-8 w-8 items-center justify-center rounded-full border border-rule text-accent">
                <PlayIcon />
              </span>
              <span className="font-mono text-[0.65rem] uppercase tracking-wide text-ink">
                Watch walkthrough
              </span>
            </button>
          )}
        </div>
      </div>
    </MediaFrame>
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
