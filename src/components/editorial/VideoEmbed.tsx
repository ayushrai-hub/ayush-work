/**
 * Reusable Loom and YouTube video embed component with a planned-walkthrough placeholder slot.
 *
 * Normalizes Loom share links (`loom.com/share/<id>` -> `loom.com/embed/<id>`) and YouTube watch
 * or short links (`youtube.com/watch?v=<id>`, `youtu.be/<id>`) into privacy-enhanced embed URLs
 * via `videoEmbedUrl` from `src/content`. When `url` is unset, renders a structured replacement
 * slot listing the planned walkthrough topics so the page has no broken iframe and no fake recording.
 *
 * Connects to:
 * - Used by GtmPage (`/gtm`), FeaturedGtmProjects (homepage strip, `surface="plain"`),
 *   and available to product and case-study pages.
 * - Uses `videoEmbedUrl` from `src/content`.
 */
import { videoEmbedUrl } from "../../content";

/** Props for VideoEmbed. */
export interface VideoEmbedProps {
  /** Loom, YouTube, or Vimeo URL. When omitted, renders the planned walkthrough placeholder slot. */
  url?: string;
  /** Accessible iframe title. */
  title: string;
  /** Topics the walkthrough covers when `url` is not recorded yet. */
  plannedTopics?: readonly string[];
  /** Optional heading shown in the placeholder slot before `url` is set. */
  placeholderHeading?: string;
  /** Optional caption or status note below the video. */
  caption?: string;
  /** Optional replacement slot identifier. */
  slot?: string;
  /**
   * `elevated` (default) uses a paper fill behind the frame.
   * `plain` keeps only a border so the dotted canvas shows through — used on the
   * homepage featured strip where text must not sit on a white slab.
   */
  surface?: "elevated" | "plain";
  /** Extra classes on the outer figure / placeholder wrapper. */
  className?: string;
}

/** Responsive 16:9 YouTube/Loom/Vimeo iframe, or a structured planned-topics slot when unrecorded. */
export default function VideoEmbed({
  url,
  title,
  plannedTopics = [],
  placeholderHeading = "Loom walkthrough coming soon. It will cover:",
  caption,
  slot = "walkthrough-video",
  surface = "elevated",
  className = "",
}: VideoEmbedProps) {
  const frameFill =
    surface === "plain" ? "bg-transparent" : "bg-paper-elevated";
  const outer = ["mt-4 max-w-3xl", className].filter(Boolean).join(" ");

  if (url) {
    return (
      <figure className={outer}>
        <div className={`media-frame aspect-video w-full border border-rule ${frameFill}`}>
          <iframe
            src={videoEmbedUrl(url)}
            title={title}
            className="h-full w-full"
            allow="fullscreen; accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            loading="lazy"
          />
        </div>
        {caption && (
          <figcaption className="mt-2 font-mono text-xs text-ink-faint">{caption}</figcaption>
        )}
      </figure>
    );
  }

  return (
    <div
      className={[
        "mt-4 max-w-measure border border-dashed border-rule p-5",
        frameFill,
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      data-slot={slot}
    >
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
  );
}
