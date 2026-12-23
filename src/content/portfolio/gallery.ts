/**
 * Centralized schema and initial data for the Personal Gallery (`/gallery`).
 *
 * Documents life moments, conferences, communities, people, awards, and behind-the-scenes
 * work. Never fabricates photographs of real people, events, or awards — starts with clean
 * category definitions and empty slots until real photographs are supplied under
 * `public/images/gallery/<category>/` or added via `/gallery/manage`.
 *
 * Connects to:
 * - `src/pages/portfolio/GalleryPage.tsx` (public gallery, collections, people, awards)
 * - `src/pages/portfolio/GalleryManagePage.tsx` (protected admin studio)
 * - `src/lib/gallery/galleryStore.ts` and `api/gallery.ts` (agentic publishing API)
 */

/** Category identifier for a gallery photograph. Extensible via `galleryCategories`. */
export type GalleryCategoryId =
  | "life"
  | "events"
  | "communities"
  | "people"
  | "awards"
  | "behind-the-scenes"
  | (string & {});

/** Publishing lifecycle state. Agent submissions default to `pending_approval`. */
export type GalleryPublishStatus =
  | "draft"
  | "pending_approval"
  | "published"
  | "unpublished";

/** Metadata for one gallery category. */
export interface GalleryCategory {
  id: GalleryCategoryId;
  number: string;
  label: string;
  description: string;
  assetDir: string;
  examples: readonly string[];
}

/** A person optionally associated with gallery photographs. Respects `isPublic`. */
export interface GalleryPerson {
  id: string;
  name: string;
  role?: string;
  organization?: string;
  url?: string;
  /** Must be true before displaying this person on public pages. */
  isPublic: boolean;
}

/** A curated story/event collection grouping multiple photographs. */
export interface GalleryCollection {
  id: string;
  slug: string;
  title: string;
  description: string;
  coverSrc?: string;
  date?: string;
  location?: string;
  peopleIds: readonly string[];
  organizations: readonly string[];
  status: GalleryPublishStatus;
}

/** Optional award/recognition details for items in the `awards` category. */
export interface GalleryAwardMeta {
  issuingOrganization: string;
  dateReceived?: string;
  verificationUrl?: string;
  kind: "Award" | "Certificate" | "Recognition" | "Competition" | "Milestone";
}

/** One gallery photograph record. */
export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  caption: string;
  description?: string;
  category: GalleryCategoryId;
  collectionId?: string;
  date?: string;
  eventName?: string;
  location?: string;
  tags: readonly string[];
  peopleIds: readonly string[];
  relatedLinks?: readonly { label: string; url: string }[];
  awardMeta?: GalleryAwardMeta;
  featured?: boolean;
  order: number;
  status: GalleryPublishStatus;
  createdBy?: "owner" | "agent";
  updatedAt: string;
}

/** Six initial gallery categories matching `public/images/gallery/*`. */
export const galleryCategories: readonly GalleryCategory[] = [
  {
    id: "life",
    number: "01",
    label: "Life & Personal Moments",
    description: "Personal photographs, travel, everyday life, and memorable personal milestones.",
    assetDir: "/images/gallery/life/",
    examples: ["Personal photographs", "Travel & experiences", "Personal milestones"],
  },
  {
    id: "events",
    number: "02",
    label: "Events & Conferences",
    description: "Technology conferences, AI & startup events, developer meetups, workshops, and guest sessions.",
    assetDir: "/images/gallery/events/",
    examples: ["Tech & AI conferences", "Workshops & guest sessions", "Meetups"],
  },
  {
    id: "communities",
    number: "03",
    label: "Communities & Networks",
    description: "Developer, AI research, and startup communities, cohorts, and learning groups.",
    assetDir: "/images/gallery/communities/",
    examples: ["Developer communities", "AI & startup cohorts", "Community gatherings"],
  },
  {
    id: "people",
    number: "04",
    label: "People & Connections",
    description: "Founders, engineers, researchers, mentors, collaborators, and friends met along the way.",
    assetDir: "/images/gallery/people/",
    examples: ["Founders & builders", "Mentors & researchers", "Collaborators"],
  },
  {
    id: "awards",
    number: "05",
    label: "Awards & Recognition",
    description: "Verified certificates, award photographs, competitions, and milestone recognitions.",
    assetDir: "/images/gallery/awards/",
    examples: ["Certificates", "Awards & competitions", "Milestones"],
  },
  {
    id: "behind-the-scenes",
    number: "06",
    label: "Work & Behind the Scenes",
    description: "Projects in progress, hackathons, workshops, team sessions, and building experiments.",
    assetDir: "/images/gallery/behind-the-scenes/",
    examples: ["Projects in progress", "Hackathons", "Building & experimenting"],
  },
];

/**
 * Initial verified gallery items.
 * Kept intentionally minimal — only your real supplied conference speaker photograph is seeded;
 * all other categories display clean empty slots until you upload real photographs.
 */
export const initialGalleryItems: readonly GalleryItem[] = [
  {
    id: "speaker-podium-portrait",
    src: "/ayush-portrait.jpg",
    alt: "Ayush Rai speaking at a conference podium",
    caption: "Conference speaker portrait at the podium",
    description: "Warmly lit stage photograph at a conference podium.",
    category: "events",
    tags: ["conference", "speaking", "portrait"],
    peopleIds: [],
    featured: true,
    order: 1,
    status: "published",
    createdBy: "owner",
    updatedAt: "2026-12-23",
  },
];

/** Initial collections — empty until real event/trip stories are added. */
export const initialGalleryCollections: readonly GalleryCollection[] = [];

/** Initial people directory — empty until explicit permission & real tags are added. */
export const initialGalleryPeople: readonly GalleryPerson[] = [];
