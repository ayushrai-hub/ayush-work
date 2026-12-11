/**
 * Lightbox for featured GTM case-study media (screenshot or Loom).
 *
 * Image mode shows the capture uncropped (`object-contain`). Video mode embeds
 * Loom via `videoEmbedUrl` and unmounts the iframe on close so playback stops.
 * Escape, backdrop click, and Close dismiss; body scroll locks while open.
 *
 * Connects to:
 * - FeaturedProjectCard on the homepage #gtm-projects section
 * - videoEmbedUrl from src/content
 */
import { useEffect, useId, useRef, type KeyboardEvent } from "react";
import { videoEmbedUrl } from "../../content";

/** Props for ProjectMediaModal. */
export interface ProjectMediaModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  /** Screenshot path under /public. */
  imageSrc?: string;
  imageAlt?: string;
  /** Loom share or embed URL. */
  videoUrl?: string;
  /** Which medium to show when both exist. */
  mode: "image" | "video";
}

/** Large image or Loom dialog with focus trap and scroll lock. */
export default function ProjectMediaModal({
  open,
  onClose,
  title,
  imageSrc,
  imageAlt,
  videoUrl,
  mode,
}: ProjectMediaModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const returnFocusRef = useRef<HTMLElement | null>(null);
  const titleId = useId();

  useEffect(() => {
    if (!open) return;
    returnFocusRef.current = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      }
    };
    document.addEventListener("keydown", onKey);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
      const target = returnFocusRef.current;
      if (target && target.isConnected) target.focus();
    };
  }, [open, onClose]);

  if (!open) return null;

  const showVideo = mode === "video" && Boolean(videoUrl);
  const showImage = mode === "image" && Boolean(imageSrc);

  /** Keep Tab cycling inside the dialog. */
  function trapTab(e: KeyboardEvent<HTMLDivElement>) {
    if (e.key !== "Tab" || !dialogRef.current) return;
    const focusable = Array.from(
      dialogRef.current.querySelectorAll<HTMLElement>(
        'button, [href], iframe, [tabindex]:not([tabindex="-1"])',
      ),
    );
    if (focusable.length === 0) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }

  return (
    <div
      className="featured-case-modal fixed inset-0 z-[100] flex items-center justify-center bg-ink/55 p-4 sm:p-6"
      role="presentation"
      onClick={onClose}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="featured-case-modal__panel w-full max-w-[min(92vw,72rem)] border border-rule bg-paper-elevated shadow-lg"
        onClick={(e) => e.stopPropagation()}
        onKeyDown={trapTab}
      >
        <div className="flex items-center justify-between gap-4 border-b border-rule px-4 py-3 sm:px-5">
          <h2 id={titleId} className="min-w-0 truncate font-display text-lg text-ink sm:text-xl">
            {title}
          </h2>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            className="shrink-0 border border-rule px-3 py-1.5 font-mono text-xs text-ink-muted transition-colors hover:border-ink hover:text-ink"
            aria-label="Close"
          >
            Close
          </button>
        </div>
        {showVideo && videoUrl ? (
          <div className="aspect-video w-full bg-ink">
            <iframe
              src={videoEmbedUrl(videoUrl)}
              title={title}
              className="h-full w-full"
              allow="fullscreen; accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        ) : showImage && imageSrc ? (
          <div className="flex max-h-[min(85vh,52rem)] items-center justify-center bg-ink/5 p-3 sm:p-5">
            <img
              src={imageSrc}
              alt={imageAlt ?? title}
              className="max-h-[min(80vh,48rem)] w-full object-contain"
            />
          </div>
        ) : null}
      </div>
    </div>
  );
}
