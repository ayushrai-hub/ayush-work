/**
 * Shared project/product card schema for UniversalProjectShowcase.
 *
 * Adapters map existing content (domain portfolios, featured GTM proofs, AI home
 * projects, products, projects) into one presentation shape. Workflow slugs resolve
 * only against the verified workflow registry — never invented.
 *
 * Connects to:
 * - UniversalProjectShowcase; DomainProjectShowcase
 * - getWorkflowBySlug in workflows/registry
 */
import type { DomainProjectEntry } from "../domains/domainPortfolios";
import type { FeaturedProjectCard } from "../domains/homeGtm";
import { getLoomSlot } from "../domains/homeGtm";
import type { AiEngProjectCard } from "../domains/aiEngineeringHome";
import type { GtmProof } from "../domains/gtm";
import { gtmEvidenceLabels } from "../domains/gtm";
import type { Product, Project } from "./types";
import {
  productCategoryLabels,
  productStageLabels,
} from "../portfolio/products";
import { projectCategoryLabels } from "../portfolio/projects";
import { getRecordVisuals } from "./visuals";
import { getWorkBySlug } from "../portfolio/work";
import { getWorkflowBySlug } from "../workflows/registry";

/** Canonical card data for the ML-style universal showcase. */
export interface UniversalProjectCard {
  /** Stable id (often the content slug). */
  id: string;
  title: string;
  categoryLabel: string;
  /** Honest status label already published on the site. */
  status: string;
  problem: string;
  /** Solution / what was built (maps from description, build, approach, summary). */
  solution: string;
  technologies: readonly string[];
  /** Case study or detail page. */
  href: string;
  githubUrl?: string;
  demoUrl?: string;
  /** homeGtm.loomSlots id when a slot exists. */
  loomId?: string;
  imageSrc?: string;
  imageAlt: string;
  /** Optional extra gallery stills under /public. */
  gallerySrcs?: readonly string[];
  /** Product/project slug for WorkflowExploreButton when registered. */
  workflowSlug?: string;
  /** gtm-stage--* tone class. */
  tone?: string;
  /** Optional secondary internal link (e.g. POW lab). */
  secondaryHref?: string;
  secondaryLabel?: string;
}

const TONES = [
  "gtm-stage--intel",
  "gtm-stage--discovery",
  "gtm-stage--outbound",
  "gtm-stage--measure",
  "gtm-stage--business",
  "gtm-stage--agents",
  "gtm-stage--slate",
] as const;

/** Rotate pastel tones by index. */
export function toneForIndex(index: number): string {
  return TONES[index % TONES.length] ?? "gtm-stage--slate";
}

/**
 * Resolve a registered workflow slug from explicit id, card id, or href path.
 * Returns undefined when no verified workflow exists.
 */
export function resolveWorkflowSlug(input: {
  workflowSlug?: string;
  id?: string;
  href?: string;
}): string | undefined {
  const candidates: string[] = [];
  if (input.workflowSlug) candidates.push(input.workflowSlug);
  if (input.id) candidates.push(input.id);
  if (input.href) {
    const path = input.href.split("#")[0] ?? input.href;
    const match = path.match(/^\/(work|products|projects)\/([^/?#]+)/);
    if (match?.[2]) candidates.push(match[2]);
    const hash = input.href.includes("#") ? input.href.split("#")[1] : undefined;
    if (hash) candidates.push(hash);
  }
  for (const slug of candidates) {
    if (slug && getWorkflowBySlug(slug)) return slug;
  }
  return undefined;
}

/** Domain portfolio entry → universal card. */
export function fromDomainProject(
  project: DomainProjectEntry,
  index: number,
): UniversalProjectCard {
  return {
    id: project.id,
    title: project.title,
    categoryLabel: project.categoryLabel,
    status: project.status,
    problem: project.problem,
    solution: project.description,
    technologies: project.technologies,
    href: project.href,
    githubUrl: project.githubUrl,
    demoUrl: project.demoUrl,
    loomId: project.loomId,
    imageSrc: project.imageSrc,
    imageAlt: project.imageAlt,
    gallerySrcs: project.gallerySrcs,
    workflowSlug: resolveWorkflowSlug({ id: project.id, href: project.href }),
    tone: toneForIndex(index),
  };
}

/** Homepage featured GTM proof → universal card. */
export function fromFeaturedProof(
  project: FeaturedProjectCard,
  index: number,
): UniversalProjectCard {
  return {
    id: project.slug,
    title: project.title,
    categoryLabel: project.categoryLabel,
    status: project.kind === "product" ? "Product" : "Project",
    problem: project.problem,
    solution: project.build,
    technologies: project.technologies,
    href: project.href,
    githubUrl: project.githubUrl,
    demoUrl: project.demoUrl,
    loomId: project.loomId,
    imageSrc: project.image.src,
    imageAlt: project.image.alt,
    workflowSlug: resolveWorkflowSlug({ id: project.slug, href: project.href }),
    tone: toneForIndex(index),
  };
}

/** AI Engineering homepage project → universal card. */
export function fromAiEngProject(
  project: AiEngProjectCard,
  index: number,
): UniversalProjectCard {
  const loom = project.loomId ? getLoomSlot(project.loomId) : undefined;
  return {
    id: `ai-eng-${project.number}`,
    title: project.title,
    categoryLabel: "AI engineering",
    status: project.powHref ? "Interactive lab" : "Case study",
    problem: project.problem,
    solution: `${project.approach} ${project.outcomes}`.trim(),
    technologies: project.technologies,
    href: project.href,
    githubUrl: project.githubUrl,
    demoUrl: project.liveUrl,
    loomId: project.loomId,
    imageSrc: loom?.thumbnail,
    imageAlt: loom?.title
      ? `${loom.title} preview`
      : `Visual evidence placeholder for ${project.title}.`,
    workflowSlug: resolveWorkflowSlug({ href: project.href }),
    tone: toneForIndex(index),
    secondaryHref: project.powHref,
    secondaryLabel: project.powHref ? "Open lab" : undefined,
  };
}

/** Loom slot from the matching case study, or the known GTM-Strato slot. */
function loomIdFor(slug: string, relatedWorkSlug?: string): string | undefined {
  return (
    getWorkBySlug(slug)?.loomId ??
    (relatedWorkSlug ? getWorkBySlug(relatedWorkSlug)?.loomId : undefined) ??
    (slug === "gtm-strato" ? "gtm-strato" : undefined)
  );
}

/** Catalog product → universal card. */
export function fromProduct(product: Product, index: number): UniversalProjectCard {
  const visuals = getRecordVisuals(product.slug);
  const shot = visuals?.gallery.find((item) => item.src);
  return {
    id: product.slug,
    title: product.title,
    categoryLabel: productCategoryLabels[product.category],
    status: productStageLabels[product.stage],
    problem: product.problem,
    solution: product.approach || product.summary,
    technologies: product.descriptors ?? [],
    href: `/products/${product.slug}`,
    githubUrl: product.githubUrl,
    demoUrl: product.demoUrl,
    loomId: loomIdFor(product.slug, product.relatedWorkSlug),
    imageSrc: shot?.src,
    imageAlt: shot?.alt ?? `No screenshot published for ${product.title} yet.`,
    gallerySrcs: visuals?.gallery.filter((g) => g.src).map((g) => g.src as string) ?? [],
    workflowSlug: resolveWorkflowSlug({ id: product.slug }),
    tone: toneForIndex(index),
  };
}

/** Catalog project → universal card. */
export function fromProject(project: Project, index: number): UniversalProjectCard {
  const visuals = getRecordVisuals(project.slug);
  const shot = visuals?.gallery.find((item) => item.src);
  const caseHref = project.relatedWorkSlug
    ? `/work/${project.relatedWorkSlug}`
    : `/projects#${project.slug}`;
  return {
    id: project.slug,
    title: project.title,
    categoryLabel: projectCategoryLabels[project.category],
    status: project.archive ? "Archived" : projectTypeLabel(project.type),
    problem: project.summary,
    solution: project.summary,
    technologies: project.technologies,
    href: caseHref,
    githubUrl: project.links?.github,
    demoUrl: project.links?.demo,
    loomId: loomIdFor(project.slug, project.relatedWorkSlug),
    imageSrc: shot?.src,
    imageAlt: shot?.alt ?? `No screenshot published for ${project.title} yet.`,
    gallerySrcs: visuals?.gallery.filter((g) => g.src).map((g) => g.src as string) ?? [],
    workflowSlug: resolveWorkflowSlug({ id: project.slug }),
    tone: toneForIndex(index),
  };
}

/** Display label for a project work type. */
function projectTypeLabel(type: Project["type"]): string {
  const labels: Record<string, string> = {
    product: "Product",
    project: "Project",
    client: "Client",
    experiment: "Experiment",
    "open-source": "Open source",
  };
  return labels[type] ?? type;
}

/** Resolved GTM proof row → universal card. */
export function fromGtmProof(
  proof: GtmProof & {
    title: string;
    summary: string;
    stack: string[];
    href: string;
    demoUrl?: string;
    githubUrl?: string;
  },
  index: number,
): UniversalProjectCard {
  const visuals = getRecordVisuals(proof.slug);
  const shot = visuals?.gallery.find((item) => item.src);
  return {
    id: proof.slug,
    title: proof.title,
    categoryLabel: proof.kind === "product" ? "Product" : "Project",
    status: gtmEvidenceLabels[proof.evidence].label,
    problem: proof.problem ?? proof.summary,
    solution: proof.solution ?? proof.architectureNote ?? proof.summary,
    technologies: proof.stack,
    href: proof.href,
    githubUrl: proof.githubUrl,
    demoUrl: proof.demoUrl,
    loomId: loomIdFor(proof.slug),
    imageSrc: shot?.src,
    imageAlt: shot?.alt ?? `No screenshot published for ${proof.title} yet.`,
    gallerySrcs: visuals?.gallery.filter((g) => g.src).map((g) => g.src as string) ?? [],
    workflowSlug: resolveWorkflowSlug({ id: proof.slug, href: proof.href }),
    tone: toneForIndex(index),
  };
}
