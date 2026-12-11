/**
 * Site-wide default title, description, keywords, share image, and URL for page head tags.
 *
 * Connects to:
 * - Live site: src/components/site/PageSEO.tsx uses `description` and `image` as prop defaults.
 * - Legacy only (not routed): src/components/layout/SEO.tsx.
 */

/** Shape of the defaults; `image` is a site-relative path. */
interface SEOMetadata {
  title: string;
  description: string;
  keywords: string;
  image?: string;
  url?: string;
}

/** Default SEO values. The image is public/ayush-portrait.jpg, served from the site root. */
export const defaultSEO: SEOMetadata = {
  title: "Ayush Rai · GTM Engineer × Revenue Systems × Agentic AI",
  description:
    "Ayush Rai (ayushrai.site): GTM engineer building intelligent revenue systems for research, qualification, enrichment, and human-gated outbound. Software and AI evaluation sit underneath the work.",
  keywords:
    "Ayush Rai, GTM engineer, revenue systems, RevOps engineering, autonomous agents, account scoring, RevenueRoles, GTM-Strato, lead qualification, agentic AI",
  image: "/ayush-portrait.jpg",
  url: "https://www.ayushrai.site",
};
