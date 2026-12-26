/**
 * Reusable Loom / YouTube / Vimeo walkthrough control with a planned-slot fallback.
 *
 * Share URLs normalize through `videoEmbedUrl`. `inline` puts the player on the
 * page. Otherwise a recorded video sits in MediaFrame with a play overlay and
 * opens MediaLightbox (iframe unmounts on close). Empty `url` renders a
 * structured replacement slot — never a fake player.
 *
 * Connects to:
 * - GtmPage, HowIWorkPage, DomainPage, WhoIsAyushPage, AboutPage, HomePage, DesignSystem
 * - MediaFrame, MediaLightbox, videoEmbedUrl from src/content
 */
import { useCallback, useState } from "react";
import { videoEmbedUrl } from "../../content";
import MediaFrame from "./MediaFrame";
import MediaLightbox from "./MediaLightbox";

/** Props for VideoEmbed. */
export interface VideoEmbedProps {
  /** Loom, YouTube, or Vimeo URL. When omitted, renders the planned walkthrough placeholder slot. */
  url?: string;
  /** Accessible media title. */
  title: string;
  /** Topics the walkthrough covers when `url` is not recorded yet. */
  plannedTopics?: readonly string[];
  /** Optional heading shown in the placeholder slot before `url` is set. */
  placeholderHeading?: string;
  /** Optional caption or status note below the video. */
  caption?: string;
  /** Optional replacement slot identifier. */
  slot?: string;
  /** Optional still/thumbnail shown inside the framed preview. */
  thumbnailSrc?: string;
  /** When true and `url` is set, the player is on the page instead of behind a click. */
  inline?: boolean;
  /** When true with `inline` and `thumbnailSrc`, show the thumbnail poster until clicked, then play inline. */
  posterBeforePlay?: boolean;
  /** Extra classes on the outer wrapper. */
  className?: string;
}

/** Framed walkthrough control: play opens a modal; missing URL shows a planned slot. */
export default function VideoEmbed({
  url,
  title,
  plannedTopics = [],
  placeholderHeading = "Loom walkthrough coming soon. It will cover:",
  caption,
  slot = "walkthrough-video",
  thumbnailSrc,
  inline = false,
  posterBeforePlay = false,
  className = "",
}: VideoEmbedProps) {
  const [open, setOpen] = useState(false);
  const [inlinePlaying, setInlinePlaying] = useState(false);
  const close = useCallback(() => setOpen(false), []);
  const outer = ["mt-4 max-w-3xl", className].filter(Boolean).join(" ");

  if (url && inline) {
    const isLoom = /loom\.com/i.test(url);
    return (
      <figure className={outer}>
        {posterBeforePlay && thumbnailSrc && !inlinePlaying ? (
          <MediaFrame aspect="video" interactive>
            <button
              type="button"
              className="group relative block h-full w-full"
              onClick={() => setInlinePlaying(true)}
              aria-label={`Play video: ${title}`}
            >
              <img
                src={thumbnailSrc}
                alt={title}
                width={791}
                height={443}
                loading="lazy"
                decoding="async"
                className="media-frame__image h-full w-full object-cover object-center"
              />
              <span className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-2 bg-ink/10 transition-colors group-hover:bg-ink/25">
                <span className="flex h-14 w-14 items-center justify-center rounded-full border border-paper/80 bg-paper/95 text-accent shadow-sm transition-transform group-hover:scale-105">
                  <PlayIcon />
                </span>
                <span className="rounded-sm bg-paper/95 px-2.5 py-1 font-mono text-[0.65rem] uppercase tracking-wide text-ink">
                  Play video
                </span>
              </span>
            </button>
          </MediaFrame>
        ) : (
          <MediaFrame aspect="video">
            <iframe
              src={videoEmbedUrl(url)}
              title={title}
              className="absolute inset-0 h-full w-full border-0"
              allow="fullscreen; accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              loading="lazy"
            />
          </MediaFrame>
        )}
        {caption && (
          <figcaption className="mt-2 font-mono text-xs text-ink-faint">{caption}</figcaption>
        )}
        {isLoom && (
          <p className="mt-2">
            <a href={url} className="link-accent text-sm" target="_blank" rel="noopener noreferrer">
              Watch on Loom
            </a>
          </p>
        )}
      </figure>
    );
  }

  if (url) {
    return (
      <figure className={outer}>
        <MediaFrame aspect="video" interactive>
          <button
            type="button"
            className="group relative block h-full w-full"
            onClick={() => setOpen(true)}
            aria-label={`Watch walkthrough: ${title}`}
          >
            {thumbnailSrc ? (
              <img
                src={thumbnailSrc}
                alt=""
                width={1280}
                height={720}
                loading="lazy"
                decoding="async"
                className="media-frame__image h-full w-full object-cover object-top"
              />
            ) : (
              <div className="flex h-full min-h-[12rem] flex-col justify-between bg-[color-mix(in_srgb,var(--accent)_8%,transparent)] p-5 text-left">
                <span className="font-mono text-[0.65rem] uppercase tracking-wide text-ink-faint">
                  Walkthrough
                </span>
                <p className="max-w-md font-display text-xl text-ink">{title}</p>
                <span className="font-mono text-[0.65rem] text-ink-faint">Open in player</span>
              </div>
            )}
            <span className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-2 bg-ink/0 transition-colors group-hover:bg-ink/20">
              <span className="flex h-14 w-14 items-center justify-center rounded-full border border-paper/80 bg-paper/95 text-accent shadow-sm">
                <PlayIcon />
              </span>
              <span className="rounded-sm bg-paper/95 px-2.5 py-1 font-mono text-[0.65rem] uppercase tracking-wide text-ink">
                Watch walkthrough
              </span>
            </span>
          </button>
        </MediaFrame>
        {caption && (
          <figcaption className="mt-2 font-mono text-xs text-ink-faint">{caption}</figcaption>
        )}
        <MediaLightbox
          open={open}
          onClose={close}
          title={title}
          mode="video"
          videoUrl={url}
        />
      </figure>
    );
  }

  return (
    <div className={outer} data-slot={slot}>
      <MediaFrame aspect="auto" pending>
        <div className="p-5">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <p className="font-medium text-ink">{placeholderHeading}</p>
            <span className="font-mono text-xs text-ink-faint">Video slot · {slot}</span>
          </div>
          {plannedTopics.length > 0 && (
            <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-ink-muted">
              {plannedTopics.map((topic) => (
                <li key={topic}>{topic}</li>
              ))}
            </ul>
          )}
          {caption && <p className="mt-3 font-mono text-xs text-ink-faint">{caption}</p>}
        </div>
      </MediaFrame>
    </div>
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
