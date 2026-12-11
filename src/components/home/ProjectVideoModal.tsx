/**
 * Compatibility Loom lightbox wrapper for older homepage call sites.
 *
 * Prefer MediaLightbox (mode="video") or VideoEmbed for new work. This keeps
 * the prior `url` + `title` API while reusing the shared framed player.
 *
 * Connects to:
 * - MediaLightbox
 */
import MediaLightbox from "../editorial/MediaLightbox";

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
  return (
    <MediaLightbox
      open={open}
      onClose={onClose}
      title={title}
      mode="video"
      videoUrl={url}
    />
  );
}
