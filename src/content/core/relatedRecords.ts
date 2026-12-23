/**
 * Resolves case-study `relatedSlugs` to internal links.
 *
 * A slug that matches a case study links to `/work/:slug`. Otherwise a product
 * links to `/products/:slug`, and a project links to its case study or the
 * projects anchor. The current record is skipped so a page does not link to itself.
 *
 * Connects to:
 * - WorkDetailPage and ProductDetailPage.
 * - `relatedSlugs` on WorkItem in src/content/work.ts.
 */
import { getProductBySlug } from "../portfolio/products";
import { getProjectBySlug } from "../portfolio/projects";
import { getWorkBySlug } from "../portfolio/work";

/** One internal link rendered in a Related section. */
export interface RelatedRecordLink {
  slug: string;
  title: string;
  href: string;
  kind: "Case study" | "Product" | "Project";
}

/**
 * Turns related slugs into unique links, skipping `selfSlug`.
 * Case studies win when a slug exists as both a product and a work item.
 */
export function relatedRecordLinks(
  slugs: readonly string[] | undefined,
  selfSlug: string,
): RelatedRecordLink[] {
  if (!slugs) return [];
  const links: RelatedRecordLink[] = [];
  const seen = new Set<string>();

  for (const slug of slugs) {
    if (!slug || slug === selfSlug || seen.has(slug)) continue;
    const study = getWorkBySlug(slug);
    if (study) {
      seen.add(slug);
      links.push({
        slug,
        title: study.title,
        href: `/work/${study.slug}`,
        kind: "Case study",
      });
      continue;
    }
    const product = getProductBySlug(slug);
    if (product) {
      seen.add(slug);
      links.push({
        slug,
        title: product.title,
        href: `/products/${product.slug}`,
        kind: "Product",
      });
      continue;
    }
    const project = getProjectBySlug(slug);
    if (project) {
      seen.add(slug);
      const href = project.relatedWorkSlug
        ? `/work/${project.relatedWorkSlug}`
        : `/projects#${project.slug}`;
      links.push({
        slug,
        title: project.title,
        href,
        kind: "Project",
      });
    }
  }

  return links;
}
