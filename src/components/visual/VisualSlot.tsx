/**
 * Drop-in media slot for images, diagrams, or GIFs that are not ready yet.
 *
 * When `src` is set, renders the media in MediaFrame. When unset, shows a
 * dashed pending frame with a slot id so assets can be dropped in later
 * without layout redesign. Clicking a filled slot opens MediaLightbox.
 *
 * Connects to:
 * - DesignSystemPage specimens; homepage/POW pages that need future visuals
 * - MediaFrame, MediaLightbox
 */
import { useCallback, useState, type ReactNode } from "react";
import MediaFrame, { type MediaFrameAspect } from "../editorial/MediaFrame";
import MediaLightbox from "../editorial/MediaLightbox";

/** Props for VisualSlot. */
export interface VisualSlotProps {
  /** Image or GIF URL. Omit to keep the placeholder. */
  src?: string;
  /** Required when `src` is set. */
  alt?: string;
  /** Stable id for empty slots (e.g. `workflow-outbound`). */
  slot?: string;
  /** Aspect utility, default 16/10. */
  aspectClassName?: string;
  /** Caption under the frame. */
  caption?: ReactNode;
  /** Heading inside the empty placeholder. */
  placeholderTitle?: string;
  /** Short note for what belongs in the slot. */
  placeholderHint?: string;
  /** Extra classes on the outer figure. */
  className?: string;
}

/** Map common aspect utilities onto MediaFrame presets. */
function resolveAspect(aspectClassName: string): MediaFrameAspect {
  if (aspectClassName.includes("16/9") || aspectClassName.includes("video")) return "video";
  if (aspectClassName.includes("4/5") || aspectClassName.includes("portrait")) return "auto";
  if (aspectClassName.includes("16/10")) return "wide";
  return "wide";
}

/** Framed media or a dashed drop-in placeholder. */
export default function VisualSlot({
  src,
  alt = "",
  slot = "visual",
  aspectClassName = "aspect-[16/10]",
  caption,
  placeholderTitle = "Visual slot",
  placeholderHint,
  className = "",
}: VisualSlotProps) {
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);
  const aspect = resolveAspect(aspectClassName);

  return (
    <figure className={`visual-slot ${className}`.trim()}>
      {src ? (
        <MediaFrame aspect={aspect} interactive>
          <button
            type="button"
            className="block h-full w-full cursor-zoom-in"
            onClick={() => setOpen(true)}
            aria-label={alt ? `View larger: ${alt}` : "View larger image"}
          >
            <img
              src={src}
              alt={alt}
              className={
                aspect === "auto"
                  ? `media-frame__image w-full object-cover object-[50%_20%] ${aspectClassName}`
                  : "media-frame__image h-full w-full object-contain object-top"
              }
              loading="lazy"
              decoding="async"
            />
          </button>
        </MediaFrame>
      ) : (
        <MediaFrame aspect={aspect} pending>
          <div className="flex h-full min-h-[10rem] flex-col justify-center p-5" data-slot={slot}>
            <p className="font-medium text-ink">{placeholderTitle}</p>
            <p className="mt-1 font-mono text-xs text-ink-faint">slot · {slot}</p>
            {placeholderHint && (
              <p className="mt-3 max-w-sm text-sm text-ink-muted">{placeholderHint}</p>
            )}
          </div>
        </MediaFrame>
      )}
      {caption != null && (
        <figcaption className="mt-2 font-mono text-xs text-ink-faint">{caption}</figcaption>
      )}
      {src && (
        <MediaLightbox
          open={open}
          onClose={close}
          title={alt || "Visual"}
          mode="image"
          imageSrc={src}
          imageAlt={alt}
        />
      )}
    </figure>
  );
}
