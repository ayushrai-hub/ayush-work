/**
 * Walkthrough section for a case study or product, driven by one `homeGtm` Loom slot.
 *
 * The slot id decides which recording appears. A recorded URL renders the Loom
 * player on the page, with the slot thumbnail available to other surfaces.
 * An empty URL renders VideoEmbed’s planned-slot state.
 *
 * Connects to:
 * - WorkDetailPage, ProductDetailPage.
 * - getLoomSlot in src/content/homeGtm.ts and VideoEmbed.
 */
import VideoEmbed from "./VideoEmbed";
import { getLoomSlot } from "../../content";

/** Props for LoomWalkthrough. */
export interface LoomWalkthroughProps {
  /** Slot id in `homeGtm.loomSlots`. Renders nothing when missing or unknown. */
  loomId?: string;
  /** Extra classes on the section. */
  className?: string;
}

/** Labeled Loom section for the slot, or nothing when the id does not resolve. */
export default function LoomWalkthrough({ loomId, className = "mb-10" }: LoomWalkthroughProps) {
  const slot = loomId ? getLoomSlot(loomId) : undefined;
  if (!slot) return null;

  return (
    <section className={className} aria-labelledby={`loom-${slot.id}`}>
      <h2 id={`loom-${slot.id}`} className="label mb-3">
        {slot.title}
      </h2>
      <VideoEmbed
        url={slot.url}
        title={slot.title}
        caption={slot.description}
        slot={slot.id}
        placeholderHeading={slot.title}
        plannedTopics={slot.url ? [] : [slot.description]}
        thumbnailSrc={slot.thumbnail}
        inline={Boolean(slot.url)}
        className="mt-0 max-w-none"
      />
    </section>
  );
}
