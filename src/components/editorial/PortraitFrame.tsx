/**
 * Editorial frame for the public portrait.
 *
 * Double hairline border, soft non-card shadow, restrained pine accent rail, and
 * corner brackets. Does not alter the photograph. Crop, aspect, and object-position
 * stay on the caller’s `imgClassName`. The frame is a decorative shell only.
 *
 * Connects to:
 * - HomePage hero portrait; reusable on WhoIsAyushPage and AboutPage
 * - Frame paint lives in src/index.css (`.portrait-frame`)
 * - Image path from `person.portrait` in src/content/person.ts
 */
import type { ReactNode } from "react";

/** Props for PortraitFrame. */
export interface PortraitFrameProps {
  /** Portrait image URL under /public or absolute. */
  src: string;
  /** Accessible alt text for the photograph. */
  alt: string;
  /** Intrinsic width hint to limit layout shift. */
  width?: number;
  /** Intrinsic height hint to limit layout shift. */
  height?: number;
  /** Classes on the img (aspect, object-fit/position, size). */
  imgClassName?: string;
  /** Eager for above-the-fold hero; lazy elsewhere. */
  loading?: "lazy" | "eager";
  /** Optional caption under the frame. */
  caption?: ReactNode;
  /** Extra classes on the outer figure. */
  className?: string;
}

/** Framed portrait figure. The image bytes are never transformed. */
export default function PortraitFrame({
  src,
  alt,
  width = 736,
  height = 920,
  imgClassName = "aspect-[4/5] w-full object-cover object-[50%_20%]",
  loading = "lazy",
  caption,
  className = "",
}: PortraitFrameProps) {
  return (
    <figure className={className}>
      <div className="portrait-frame">
        <div className="portrait-frame__mat">
          <img
            src={src}
            alt={alt}
            width={width}
            height={height}
            className={`portrait-frame__img ${imgClassName}`}
            loading={loading}
            decoding="async"
          />
        </div>
      </div>
      {caption != null && caption !== false && (
        <figcaption className="mt-2 font-mono text-xs text-ink-faint">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
