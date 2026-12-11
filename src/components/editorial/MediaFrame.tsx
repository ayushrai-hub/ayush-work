/**
 * Shared premium frame for portfolio screenshots and Loom / video media.
 *
 * Provides a thin mat, restrained border, soft depth, and optional 16:9 stage so
 * every project capture sits as a distinct layer above the dotted canvas.
 * Interactive frames get a light hover lift; pending frames use a dashed edge.
 *
 * Connects to:
 * - MediaFigure, VideoEmbed, MediaGallery
 * - FeaturedProjectCard / JobIntelShowcase on the homepage
 * - Styles: `.media-frame*` in src/index.css
 */
import type { ReactNode } from "react";

/** Aspect presets for the inner media stage. */
export type MediaFrameAspect = "video" | "wide" | "auto";

/** Props for MediaFrame. */
export interface MediaFrameProps {
  children: ReactNode;
  /** Outer element. Defaults to `div`. */
  as?: "div" | "figure";
  /** Inner stage aspect. `video` = 16:9, `wide` = 16:10, `auto` = content-driven. */
  aspect?: MediaFrameAspect;
  /** Dashed pending treatment when the asset is not ready. */
  pending?: boolean;
  /** Soft hover elevation for clickable media. */
  interactive?: boolean;
  /** Extra classes on the outer shell. */
  className?: string;
  /** Accessible label when the frame itself is the named landmark. */
  "aria-label"?: string;
  /** Optional data attribute for empty/pending slot tooling. */
  "data-slot"?: string;
}

const ASPECT_CLASS: Record<MediaFrameAspect, string> = {
  video: "aspect-video",
  wide: "aspect-[16/10]",
  auto: "",
};

/** Premium mat + border shell around project media. */
export default function MediaFrame({
  children,
  as = "div",
  aspect = "auto",
  pending = false,
  interactive = false,
  className = "",
  "aria-label": ariaLabel,
  "data-slot": dataSlot,
}: MediaFrameProps) {
  const Outer = as;
  const aspectClass = ASPECT_CLASS[aspect];
  const outerClass = [
    "media-frame",
    pending ? "media-frame--pending" : "",
    interactive ? "media-frame--interactive" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <Outer className={outerClass} aria-label={ariaLabel} data-slot={dataSlot}>
      <div
        className={["media-frame__stage", aspectClass, aspect !== "auto" ? "w-full" : ""]
          .filter(Boolean)
          .join(" ")}
      >
        {children}
      </div>
    </Outer>
  );
}
