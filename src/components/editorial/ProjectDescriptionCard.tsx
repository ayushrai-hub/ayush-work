/**
 * Compact pastel description card for Explore Projects archive browsing.
 *
 * Reuses Products/GTM `.gtm-stage` surfaces (tint, left accent, micro-grid) so
 * summaries stay readable on the dotted ground. Accepts Selected work,
 * Products, and Projects via small adapters.
 *
 * Connects to:
 * - ExploreProjectsPage (all three archive sections)
 * - project/product category labels; yearLabel
 */
/* eslint-disable react-refresh/only-export-components -- co-exports pure card adapters beside the component */
import { Link } from "react-router-dom";
import {
  productCategoryLabels,
  productStageLabels,
  projectCategoryLabels,
  projectTypeLabels,
  type Product,
  type ProductCategory,
  type Project,
  type ProjectCategory,
  type WorkItem,
  type WorkType,
} from "../../content";
import { yearLabel } from "../../lib/format";

/** Normalized fields for one compact archive card. */
export interface ArchiveCardModel {
  id: string;
  title: string;
  summary: string;
  href: string;
  meta: string[];
  tone: string;
  demoUrl?: string;
  githubUrl?: string;
}

/** Intentional stage tones by project category. */
export function toneForProjectCategory(category: ProjectCategory): string {
  switch (category) {
    case "data":
      return "gtm-stage--intel";
    case "tooling":
    case "web":
      return "gtm-stage--discovery";
    case "client":
      return "gtm-stage--outbound";
    case "studio":
      return "gtm-stage--business";
    case "education":
      return "gtm-stage--measure";
    case "personal":
    default:
      return "gtm-stage--slate";
  }
}

/** Stage tones for Selected work by work type. */
export function toneForWorkType(type: WorkType): string {
  switch (type) {
    case "product":
      return "gtm-stage--agents";
    case "project":
      return "gtm-stage--intel";
    case "client":
      return "gtm-stage--outbound";
    case "experiment":
      return "gtm-stage--measure";
    case "open-source":
      return "gtm-stage--discovery";
    default:
      return "gtm-stage--slate";
  }
}

/** Stage tones for Products by product category. */
export function toneForProductCategory(category: ProductCategory): string {
  switch (category) {
    case "dpi":
    case "platform":
      return "gtm-stage--discovery";
    case "enterprise":
      return "gtm-stage--outbound";
    case "agrotech":
      return "gtm-stage--business";
    case "brand":
      return "gtm-stage--slate";
    default:
      return "gtm-stage--slate";
  }
}

/** Title-case a status token for the meta row. */
function statusLabel(status: string): string {
  return status
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join("-");
}

/** Map a WorkItem (Selected work) into an archive card. */
export function archiveCardFromWork(item: WorkItem): ArchiveCardModel {
  return {
    id: item.slug,
    title: item.title,
    summary: item.summary,
    href: `/work/${item.slug}`,
    meta: [
      "Case study",
      projectTypeLabels[item.type] ?? item.type,
      statusLabel(item.status),
      yearLabel(item.yearStart, item.yearEnd),
    ],
    tone: toneForWorkType(item.type),
    demoUrl: item.links?.demo,
    githubUrl: item.links?.github,
  };
}

/** Map a Product into an archive card. */
export function archiveCardFromProduct(item: Product): ArchiveCardModel {
  return {
    id: item.slug,
    title: item.title,
    summary: item.summary,
    href: `/products/${item.slug}`,
    meta: [
      productCategoryLabels[item.category],
      productStageLabels[item.stage],
    ],
    tone: toneForProductCategory(item.category),
    demoUrl: item.demoUrl,
    githubUrl: item.githubUrl,
  };
}

/** Map a Project into an archive card. */
export function archiveCardFromProject(item: Project): ArchiveCardModel {
  return {
    id: item.slug,
    title: item.title,
    summary: item.summary,
    href: item.relatedWorkSlug
      ? `/work/${item.relatedWorkSlug}`
      : `/projects#${item.slug}`,
    meta: [
      projectCategoryLabels[item.category],
      projectTypeLabels[item.type] ?? item.type,
      statusLabel(item.status),
      yearLabel(item.yearStart, item.yearEnd),
    ],
    tone: toneForProjectCategory(item.category),
    demoUrl: item.links?.demo,
    githubUrl: item.links?.github,
  };
}

/** Props: either a normalized card or a Project (legacy). */
export interface ProjectDescriptionCardProps {
  card?: ArchiveCardModel;
  /** @deprecated Prefer `card={archiveCardFromProject(...)}`. */
  project?: Project;
  tone?: string;
}

/**
 * One compact tinted stage card: title, metadata, full summary, actions.
 */
export default function ProjectDescriptionCard({
  card,
  project,
  tone,
}: ProjectDescriptionCardProps) {
  const model = card ?? (project ? archiveCardFromProject(project) : null);
  if (!model) return null;

  const stage = tone ?? model.tone;

  return (
    <article
      className={`gtm-stage ${stage} flex h-full flex-col border p-5 md:p-6`}
      id={`explore-${model.id}`}
    >
      <p className="font-mono text-xs text-ink-faint">
        {model.meta.map((part, index) => (
          <span key={`${part}-${index}`}>
            {index > 0 ? <span aria-hidden="true"> · </span> : null}
            <span>{part}</span>
          </span>
        ))}
      </p>

      <h3 className="mt-2 font-display text-xl text-ink md:text-2xl">
        <Link to={model.href} className="transition-colors hover:text-accent">
          {model.title}
        </Link>
      </h3>

      <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-muted md:text-[0.9375rem]">
        {model.summary}
      </p>

      <div className="mt-5 flex flex-wrap gap-2">
        <Link to={model.href} className="btn-action btn-projects">
          Open
        </Link>
        {model.demoUrl ? (
          <a
            href={model.demoUrl}
            className="btn-action btn-architecture"
            target="_blank"
            rel="noopener noreferrer"
          >
            Demo
          </a>
        ) : null}
        {model.githubUrl ? (
          <a
            href={model.githubUrl}
            className="btn-action btn-github"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
        ) : null}
      </div>
    </article>
  );
}
