/**
 * Full-screen zoomable Lightbox for Personal Gallery photographs.
 *
 * Supports keyboard navigation (Escape, ArrowLeft, ArrowRight, +, -, 0),
 * Previous/Next cycling, zoom controls (100%–250%), and optional metadata
 * (caption, description, date, event, location, public people tags, and related links).
 *
 * Connects to:
 * - `src/pages/portfolio/GalleryPage.tsx`
 * - `src/content/portfolio/gallery.ts` (`GalleryItem`, `GalleryPerson`)
 */
import { useEffect, useId, useState } from "react";
import {
  Calendar,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  MapPin,
  RotateCcw,
  Users,
  X,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import type { GalleryItem, GalleryPerson } from "../../content/portfolio/gallery";

/** Props for GalleryLightbox. */
export interface GalleryLightboxProps {
  items: readonly GalleryItem[];
  activeIndex: number | null;
  peopleById: ReadonlyMap<string, GalleryPerson>;
  onClose: () => void;
  onSelectIndex: (index: number) => void;
}

/** Full-screen accessible lightbox with prev/next navigation and zoom controls. */
export default function GalleryLightbox({
  items,
  activeIndex,
  peopleById,
  onClose,
  onSelectIndex,
}: GalleryLightboxProps) {
  const [zoom, setZoom] = useState(1);
  const titleId = useId();
  const isOpen = activeIndex !== null && activeIndex >= 0 && activeIndex < items.length;
  const current = isOpen ? items[activeIndex] : null;

  useEffect(() => {
    setZoom(1);
  }, [activeIndex]);

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      } else if (e.key === "ArrowRight" && items.length > 1) {
        e.preventDefault();
        onSelectIndex((activeIndex + 1) % items.length);
      } else if (e.key === "ArrowLeft" && items.length > 1) {
        e.preventDefault();
        onSelectIndex((activeIndex - 1 + items.length) % items.length);
      } else if (e.key === "+" || e.key === "=") {
        e.preventDefault();
        setZoom((z) => Math.min(2.5, Number((z + 0.25).toFixed(2))));
      } else if (e.key === "-") {
        e.preventDefault();
        setZoom((z) => Math.max(1, Number((z - 0.25).toFixed(2))));
      } else if (e.key === "0") {
        e.preventDefault();
        setZoom(1);
      }
    };
    document.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen, activeIndex, items.length, onClose, onSelectIndex]);

  if (!isOpen || !current || activeIndex === null) return null;

  const publicPeople = current.peopleIds
    .map((id) => peopleById.get(id))
    .filter((p): p is GalleryPerson => Boolean(p && p.isPublic));

  const goPrev = () => onSelectIndex((activeIndex - 1 + items.length) % items.length);
  const goNext = () => onSelectIndex((activeIndex + 1) % items.length);

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-ink/80 p-3 backdrop-blur-sm sm:p-6"
      role="presentation"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="relative flex max-h-[94vh] w-full max-w-6xl flex-col overflow-hidden border border-rule bg-paper text-ink shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-rule bg-paper-elevated px-4 py-3">
          <div className="min-w-0">
            <h2 id={titleId} className="truncate font-display text-base font-semibold text-ink sm:text-lg">
              {current.caption}
            </h2>
            <p className="font-mono text-xs text-ink-muted">
              {activeIndex + 1} / {items.length} · {Math.round(zoom * 100)}%
            </p>
          </div>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => setZoom((z) => Math.max(1, Number((z - 0.25).toFixed(2))))}
              className="btn-ghost p-2"
              aria-label="Zoom out"
              disabled={zoom <= 1}
            >
              <ZoomOut className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setZoom((z) => Math.min(2.5, Number((z + 0.25).toFixed(2))))}
              className="btn-ghost p-2"
              aria-label="Zoom in"
              disabled={zoom >= 2.5}
            >
              <ZoomIn className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setZoom(1)}
              className="btn-ghost p-2"
              aria-label="Reset zoom"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={onClose}
              className="btn-ghost ml-1 p-2"
              aria-label="Close lightbox"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Stage */}
        <div className="relative flex flex-1 items-center justify-center overflow-auto bg-ink/5 p-4">
          {items.length > 1 && (
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous photograph"
              className="absolute left-3 top-1/2 z-10 -translate-y-1/2 border border-rule bg-paper-elevated/90 p-2 text-ink hover:border-ink"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
          )}

          <img
            src={current.src}
            alt={current.alt}
            style={{ transform: `scale(${zoom})`, transformOrigin: "center center" }}
            className="max-h-[65vh] w-auto max-w-full object-contain transition-transform duration-150"
          />

          {items.length > 1 && (
            <button
              type="button"
              onClick={goNext}
              aria-label="Next photograph"
              className="absolute right-3 top-1/2 z-10 -translate-y-1/2 border border-rule bg-paper-elevated/90 p-2 text-ink hover:border-ink"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          )}
        </div>

        {/* Metadata footer */}
        <div className="border-t border-rule bg-paper-elevated px-5 py-4 text-sm">
          {current.description && (
            <p className="max-w-measure leading-relaxed text-ink/90">{current.description}</p>
          )}
          <div className="mt-2.5 flex flex-wrap items-center gap-x-5 gap-y-1.5 font-mono text-xs text-ink-muted">
            {current.date && (
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                {current.date}
              </span>
            )}
            {current.eventName && <span>{current.eventName}</span>}
            {current.location && (
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                {current.location}
              </span>
            )}
          </div>

          {publicPeople.length > 0 && (
            <div className="mt-3 flex flex-wrap items-center gap-2 text-xs">
              <Users className="h-3.5 w-3.5 text-ink-muted" aria-hidden="true" />
              {publicPeople.map((p) =>
                p.url ? (
                  <a
                    key={p.id}
                    href={p.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="border border-rule bg-paper px-2 py-0.5 text-ink hover:border-ink"
                  >
                    {p.name}
                    {p.organization ? ` · ${p.organization}` : ""} ↗
                  </a>
                ) : (
                  <span key={p.id} className="border border-rule bg-paper px-2 py-0.5 text-ink">
                    {p.name}
                    {p.organization ? ` · ${p.organization}` : ""}
                  </span>
                ),
              )}
            </div>
          )}

          {current.relatedLinks && current.relatedLinks.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-3 text-xs">
              {current.relatedLinks.map((lnk) => (
                <a
                  key={lnk.url}
                  href={lnk.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-action inline-flex items-center gap-1"
                >
                  {lnk.label} <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
