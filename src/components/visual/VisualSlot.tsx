/**
 * Drop-in media slot for images, diagrams, or GIFs that are not ready yet.
 *
 * When `src` is set, renders the media at a fixed aspect. When unset, shows a
 * dashed replacement panel with a slot id so assets can be dropped in later
 * without layout redesign.
 *
 * Connects to:
 * - DesignSystemPage specimens; homepage/POW pages that need future visuals
 * - CSS: `.visual-slot` in src/index.css
 */
import type { ReactNode } from "react";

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
  return (
    <figure className={`visual-slot ${className}`.trim()}>
      {src ? (
        <div className={`visual-slot__frame ${aspectClassName}`}>
          <img
            src={src}
            alt={alt}
            className="h-full w-full object-cover object-top"
            loading="lazy"
            decoding="async"
          />
        </div>
      ) : (
        <div
          className={`visual-slot__empty ${aspectClassName}`}
          data-slot={slot}
        >
          <p className="font-medium text-ink">{placeholderTitle}</p>
          <p className="mt-1 font-mono text-xs text-ink-faint">slot · {slot}</p>
          {placeholderHint && (
            <p className="mt-3 max-w-sm text-sm text-ink-muted">{placeholderHint}</p>
          )}
        </div>
      )}
      {caption != null && (
        <figcaption className="mt-2 font-mono text-xs text-ink-faint">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
