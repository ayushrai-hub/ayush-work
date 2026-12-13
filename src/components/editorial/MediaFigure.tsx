/**
 * Reusable media figure: displays an image when `src` is present, and an
 * accessible replacement slot when `src` is not yet provided.
 *
 * Wraps every capture in MediaFrame so products, GTM systems, case studies, and
 * domain pages share one premium mat. Clicking a real image opens MediaLightbox.
 *
 * Connects to:
 * - Used by GtmPage, ProductDetailPage, WorkDetailPage, MediaGallery, DesignSystem,
 *   JobIntelShowcase.
 * - MediaFrame, MediaLightbox
 */
import { useCallback, useState } from "react";
import MediaFrame, { type MediaFrameAspect } from "./MediaFrame";
import MediaLightbox from "./MediaLightbox";

/** Props for MediaFigure. */
export interface MediaFigureProps {
  /** Image path under /public or external URL. When omitted, renders a replacement slot. */
  src?: string;
  /** Accessible alt text required whenever `src` is set. */
  alt: string;
  /** Caption displayed below the image or slot. */
  caption?: string;
  /** Provenance label (e.g. "Repository screenshot", "Design artifact", "Live capture"). */
  badge?: string;
  /** Stable slot identifier shown when `src` is omitted so future screenshots drop in cleanly. */
  slot?: string;
  /** Directory under the repo where the file should be added. Shown only on empty slots. */
  assetDir?: string;
  /** Intrinsic width hint to avoid layout shift. */
  width?: number;
  /** Intrinsic height hint to avoid layout shift. */
  height?: number;
  /** Aspect ratio utility class, defaults to `aspect-[16/10]`. */
  aspectClassName?: string;
  /** Load priority; defaults to lazy. */
  loading?: "lazy" | "eager";
}

/** Map common aspect utilities onto MediaFrame presets. */
function resolveAspect(aspectClassName: string): MediaFrameAspect {
  if (aspectClassName.includes("16/9") || aspectClassName.includes("video")) return "video";
  if (aspectClassName.includes("16/10")) return "wide";
  return "wide";
}

/** Framed figure with optional provenance badge and a clean replacement slot fallback. */
export default function MediaFigure({
  src,
  alt,
  caption,
  badge,
  slot,
  assetDir = "public/images/work/",
  width = 1280,
  height = 800,
  aspectClassName = "aspect-[16/10]",
  loading = "lazy",
}: MediaFigureProps) {
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);
  const aspect = resolveAspect(aspectClassName);

  return (
    <figure>
      {src ? (
        <MediaFrame aspect={aspect} interactive>
          <button
            type="button"
            className="block h-full w-full cursor-zoom-in"
            onClick={() => setOpen(true)}
            aria-label={`View larger: ${alt}`}
          >
            <img
              src={src}
              alt={alt}
              width={width}
              height={height}
              loading={loading}
              decoding="async"
              className="media-frame__image h-full w-full object-contain object-top"
            />
          </button>
        </MediaFrame>
      ) : (
        <MediaFrame aspect={aspect} pending>
          <div className="flex h-full min-h-[10rem] flex-col justify-between p-5" role="img" aria-label={alt}>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-xs text-ink-faint">
                {slot ? `Image slot · ${slot}` : "Image slot"}
              </span>
              {badge && (
                <span className="border border-rule px-2 py-0.5 font-mono text-xs text-ink-muted">
                  {badge}
                </span>
              )}
            </div>
            <p className="max-w-md text-sm text-ink-muted">{alt}</p>
            <p className="font-mono text-xs text-ink-faint">
              Add the file under {assetDir} and set src
            </p>
          </div>
        </MediaFrame>
      )}
      {(caption || badge) && (
        <figcaption className="mt-2.5 flex flex-wrap items-baseline justify-between gap-3 px-0.5 text-xs text-ink-muted">
          <span>{caption ?? alt}</span>
          {badge && src && (
            <span className="shrink-0 font-mono text-[11px] text-ink-faint">{badge}</span>
          )}
        </figcaption>
      )}
      {src && (
        <MediaLightbox
          open={open}
          onClose={close}
          title={caption ?? alt}
          mode="image"
          imageSrc={src}
          imageAlt={alt}
        />
      )}
    </figure>
  );
}
