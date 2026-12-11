/**
 * Compatibility export for featured GTM case-study media lightbox.
 *
 * Prefer importing MediaLightbox from `../editorial/MediaLightbox` for new code.
 * This module keeps the previous homepage import path stable.
 *
 * Connects to:
 * - FeaturedProjectCard (legacy import path)
 * - MediaLightbox
 */
export { default } from "../editorial/MediaLightbox";
export type { MediaLightboxProps as ProjectMediaModalProps } from "../editorial/MediaLightbox";
