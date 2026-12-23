/**
 * Client-side gallery state store, validation, and image compression utilities.
 *
 * Bridges static seed records (`src/content/portfolio/gallery.ts`) with local admin studio
 * edits stored in `localStorage` so `/gallery` and `/gallery/manage` work immediately with
 * zero external DB setup, while sharing the exact same schema as `api/gallery.ts`.
 *
 * Connects to:
 * - `src/pages/portfolio/GalleryPage.tsx`
 * - `src/pages/portfolio/GalleryManagePage.tsx`
 * - `src/content/portfolio/gallery.ts`
 */
import {
  galleryCategories,
  initialGalleryCollections,
  initialGalleryItems,
  initialGalleryPeople,
  type GalleryCategory,
  type GalleryCollection,
  type GalleryItem,
  type GalleryPerson,
} from "../../content/portfolio/gallery";

const STORAGE_KEY = "ayushrai_gallery_state_v1";

/** Full serializable gallery snapshot. */
export interface GallerySnapshot {
  categories: GalleryCategory[];
  items: GalleryItem[];
  collections: GalleryCollection[];
  people: GalleryPerson[];
}

/** Build the default snapshot from static repository content. */
export function defaultGallerySnapshot(): GallerySnapshot {
  return {
    categories: [...galleryCategories],
    items: [...initialGalleryItems],
    collections: [...initialGalleryCollections],
    people: [...initialGalleryPeople],
  };
}

/** Load persisted gallery state from localStorage (SSR-safe). */
export function loadGallerySnapshot(): GallerySnapshot {
  if (typeof window === "undefined") return defaultGallerySnapshot();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultGallerySnapshot();
    const parsed = JSON.parse(raw) as Partial<GallerySnapshot>;
    return {
      categories: Array.isArray(parsed.categories) && parsed.categories.length > 0
        ? parsed.categories
        : [...galleryCategories],
      items: Array.isArray(parsed.items) ? parsed.items : [...initialGalleryItems],
      collections: Array.isArray(parsed.collections) ? parsed.collections : [],
      people: Array.isArray(parsed.people) ? parsed.people : [],
    };
  } catch {
    return defaultGallerySnapshot();
  }
}

/** Save gallery snapshot to localStorage. */
export function saveGallerySnapshot(snapshot: GallerySnapshot): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(snapshot));
  } catch {
    // Ignore storage quota errors cleanly in restricted environments.
  }
}

/**
 * Compress an uploaded image File into a responsive WebP/JPEG data URL using Canvas.
 * Keeps uploads lightweight for fast rendering and local preview.
 */
export async function compressImageFile(
  file: File,
  maxDimension = 1600,
  quality = 0.84,
): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Failed to read image file."));
    reader.onload = () => {
      const dataUrl = typeof reader.result === "string" ? reader.result : "";
      if (!dataUrl) {
        reject(new Error("Empty image data."));
        return;
      }
      const img = new Image();
      img.onerror = () => resolve(dataUrl);
      img.onload = () => {
        const scale = Math.min(1, maxDimension / Math.max(img.width, img.height));
        const w = Math.max(1, Math.round(img.width * scale));
        const h = Math.max(1, Math.round(img.height * scale));
        const canvas = document.createElement("canvas");
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          resolve(dataUrl);
          return;
        }
        ctx.drawImage(img, 0, 0, w, h);
        const compressed = canvas.toDataURL("image/webp", quality);
        resolve(compressed.startsWith("data:image/webp") ? compressed : canvas.toDataURL("image/jpeg", quality));
      };
      img.src = dataUrl;
    };
    reader.readAsDataURL(file);
  });
}
