/**
 * Shared lightbox for framed portfolio screenshots and Loom / video embeds.
 *
 * Image mode shows the capture uncropped. Video mode embeds via `videoEmbedUrl`
 * and unmounts the iframe on close so playback stops. Escape, backdrop click,
 * and Close dismiss; body scroll locks while open.
 *
 * Connects to:
 * - MediaFigure, VideoEmbed, FeaturedProjectCard, JobIntelShowcase
 * - videoEmbedUrl from src/content
 */
import { useEffect, useId, useRef, type KeyboardEvent } from "react";
import { videoEmbedUrl } from "../../content";
import MediaFrame from "./MediaFrame";

/** Props for MediaLightbox. */
export interface MediaLightboxProps {
  open: boolean;
  onClose: () => void;
  title: string;
  mode: "image" | "video";
  imageSrc?: string;
  imageAlt?: string;
  videoUrl?: string;
}

/** Large image or Loom dialog with focus trap and scroll lock. */
export default function MediaLightbox({
  open,
  onClose,
  title,
  mode,
  imageSrc,
  imageAlt,
  videoUrl,
}: MediaLightboxProps) {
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
      className="media-lightbox fixed inset-0 z-[100] flex items-center justify-center bg-ink/55 p-4 sm:p-6"
      role="presentation"
      onClick={onClose}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="media-lightbox__panel w-full max-w-[min(92vw,72rem)]"
        onClick={(e) => e.stopPropagation()}
        onKeyDown={trapTab}
      >
        <div className="flex items-center justify-between gap-4 border border-b-0 border-rule bg-paper-elevated px-4 py-3 sm:px-5">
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
          <MediaFrame aspect="video" className="rounded-t-none border-t-0">
            <iframe
              src={videoEmbedUrl(videoUrl)}
              title={title}
              className="h-full w-full"
              allow="fullscreen; accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </MediaFrame>
        ) : showImage && imageSrc ? (
          <MediaFrame aspect="auto" className="rounded-t-none border-t-0">
            <div className="flex max-h-[min(85vh,52rem)] items-center justify-center bg-ink/5 p-2 sm:p-3">
              <img
                src={imageSrc}
                alt={imageAlt ?? title}
                className="max-h-[min(80vh,48rem)] w-full object-contain"
              />
            </div>
          </MediaFrame>
        ) : null}
      </div>
    </div>
  );
}
