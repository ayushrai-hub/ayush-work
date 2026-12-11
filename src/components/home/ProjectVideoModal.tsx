/**
 * Accessible Loom lightbox for featured GTM project walkthroughs.
 *
 * Opens a large 16:9 embed over a dimmed backdrop. Escape, backdrop click, and the
 * close control dismiss it. Body scroll locks while open; focus returns to the
 * opener. The iframe mounts only while open so playback stops on close.
 *
 * Connects to:
 * - Prefer ProjectMediaModal for the homepage case-study strip (image + Loom).
 * - videoEmbedUrl from src/content (Loom share → embed)
 */
import { useEffect, useId, useRef, type KeyboardEvent } from "react";
import { videoEmbedUrl } from "../../content";

/** Props for ProjectVideoModal. */
export interface ProjectVideoModalProps {
  open: boolean;
  onClose: () => void;
  /** Loom share or embed URL. */
  url: string;
  title: string;
}

/** Large Loom player dialog with focus trap and scroll lock. */
export default function ProjectVideoModal({
  open,
  onClose,
  url,
  title,
}: ProjectVideoModalProps) {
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
      className="project-video-modal fixed inset-0 z-[100] flex items-center justify-center bg-ink/55 p-4 sm:p-6"
      role="presentation"
      onClick={onClose}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="project-video-modal__panel w-full max-w-[min(92vw,72rem)] border border-rule bg-paper-elevated shadow-lg"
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
          >
            Close
          </button>
        </div>
        <div className="aspect-video w-full bg-ink">
          <iframe
            src={videoEmbedUrl(url)}
            title={title}
            className="h-full w-full"
            allow="fullscreen; accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      </div>
    </div>
  );
}
