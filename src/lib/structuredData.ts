/**
 * schema.org node builders shared by page JSON-LD and the Schema Feed.
 *
 * Person and WebSite nodes carry stable `@id`s from `canonical.ts`; case studies and products are
 * CreativeWork nodes authored by the Person. Values come only from `src/content`, so the feed at
 * `/feeds/portfolio.jsonl` and the JSON-LD in page heads describe the same facts. Ratings, offers,
 * and reviews are never inferred.
 *
 * Connects to:
 * - src/components/site/PageSEO.tsx (home graph), src/pages/ProductDetailPage.tsx (product node).
 * - src/lib/agent/schemaFeed.ts (JSONL feed). Depends on src/content and src/lib/canonical.ts.
 */
import {
  GTM_KNOWLEDGE_MAP_PATH,
  gtmKnowledgeDomains,
  gtmKnowledgeMapMeta,
  person,
  selectedWork,
} from "../content";
import type { Product, WorkItem } from "../content";
import { getDomainByPath } from "../content/domains/domains";
import { canonicalUrl, personId, websiteId } from "./canonical";

/** Makes a site-relative path absolute against `person.siteUrl`; absolute URLs pass through. */
export function absoluteUrl(src?: string): string | undefined {
  if (!src) return undefined;
  if (src.startsWith("http")) return src;
  return `${person.siteUrl}${src.startsWith("/") ? src : `/${src}`}`;
}

/** WebSite node for the canonical origin, published by the Person. */
export function websiteNode() {
  return {
    "@type": "WebSite",
    "@id": websiteId(),
    name: person.name,
    url: canonicalUrl("/"),
    description: person.tagline,
    publisher: { "@id": personId() },
  };
}

/** Person node with contact, role, grounded topics, and profile links. */
export function personNode() {
  return {
    "@type": "Person",
    "@id": personId(),
    name: person.name,
    url: canonicalUrl("/"),
    email: person.email,
    telephone: person.phone,
    jobTitle: person.roleTitle,
    description: person.tagline,
    image: absoluteUrl(person.portrait),
    // Topics grounded in published domain dossiers and experience, not aspirational skills.
    knowsAbout: [
      "GTM engineering",
      "Revenue systems and RevOps engineering",
      "Autonomous agents and human-in-the-loop workflows",
      "LLM evaluation and preference feedback",
      "Entity resolution and data provenance",
      "AI product development",
      "Software engineering",
    ],
    workLocation: {
      "@type": "Place",
      name: person.location,
    },
    sameAs: person.sameAs,
  };
}

/** CreativeWork node for a case study under /work/:slug. */
export function workNode(item: WorkItem) {
  const url = canonicalUrl(`/work/${item.slug}`);
  return {
    "@type": "CreativeWork",
    "@id": `${url}#work`,
    name: item.title,
    description: item.summary,
    url,
    author: { "@id": personId() },
    ...(item.technologies.length > 0 ? { keywords: item.technologies.join(", ") } : {}),
  };
}

/** CreativeWork node for a product; `sameAs` lists the demo and GitHub URLs when present. */
export function productNode(product: Product) {
  const sameAs = [product.demoUrl, product.githubUrl].filter((url): url is string => Boolean(url));
  return {
    "@type": "CreativeWork",
    name: product.title,
    description: product.summary,
    url: canonicalUrl(`/products/${product.slug}`),
    author: { "@type": "Person", "@id": personId(), name: person.name, url: canonicalUrl("/") },
    ...(sameAs.length > 0 ? { sameAs } : {}),
  };
}

/** Published software-services offering. Copy is the domain page, not a rate card. */
export function softwareServicesNode() {
  const page = getDomainByPath("/software-services");
  if (!page) throw new Error("Missing /software-services domain record");
  return {
    "@type": "Service",
    "@id": `${canonicalUrl("/software-services")}#service`,
    name: `${person.name} software services`,
    serviceType: "Software development",
    description: page.description,
    url: canonicalUrl("/software-services"),
    provider: { "@id": personId() },
  };
}

/**
 * Two questions whose answers are the published "Who this is for" and "What I can deliver" sections.
 * No ratings and no offers.
 */
export function softwareServicesFaqNode() {
  const page = getDomainByPath("/software-services");
  if (!page) throw new Error("Missing /software-services domain record");
  const who = page.sections.find((section) => section.heading === "Who this is for");
  const what = page.sections.find((section) => section.heading === "What I can deliver");
  if (!who || !what) throw new Error("Software services page is missing the sections the FAQ quotes");
  return {
    "@type": "FAQPage",
    "@id": `${canonicalUrl("/software-services")}#faq`,
    url: canonicalUrl("/software-services"),
    mainEntity: [
      {
        "@type": "Question",
        name: "Who are these software services for?",
        acceptedAnswer: { "@type": "Answer", text: who.paragraphs.join(" ") },
      },
      {
        "@type": "Question",
        name: "What software services can be delivered?",
        acceptedAnswer: {
          "@type": "Answer",
          text: [...what.paragraphs, ...(what.bullets ?? [])].join(" "),
        },
      },
    ],
  };
}

/** ItemList of the homepage's selected case studies, in display order. */
export function selectedWorkListNode() {
  return {
    "@type": "ItemList",
    "@id": `${canonicalUrl("/")}#selected-work`,
    name: "Selected work",
    itemListElement: selectedWork.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: workNode(item),
    })),
  };
}

/**
 * Builds a schema.org BreadcrumbList for any non-root route path.
 * Uses human-readable segment labels and the page title for the final crumb.
 */
export function breadcrumbListNode(path: string, pageTitle?: string) {
  const clean = path.replace(/^\/+|\/+$/g, "");
  if (!clean) return null;
  const segments = clean.split("/");
  const segmentLabels: Record<string, string> = {
    gtm: "GTM Engineering",
    "gtm-knowledge-map": "The GTM Knowledge Map",
    "gtm-revops": "GTM & RevOps",
    "ai-engineering": "AI Engineering",
    "rl-environment-engineer": "RL Environment Engineer",
    "software-engineering": "Software Engineering",
    "software-services": "Software Services",
    "open-source": "Open Source",
    "skills-and-tools": "Skills & Tools",
    "how-i-work": "How I Work",
    "who-is-ayush": "Who is Ayush?",
    "explore-projects": "Explore Projects",
    pow: "Proof of Work",
    pov: "Knowledge Universes",
    fde: "Forward Deployed Engineering",
    work: "Work",
    products: "Products",
    projects: "Projects",
    research: "Research",
    writing: "Writing",
    notes: "Notes",
    gallery: "Gallery",
  };
  const formatSegment = (segment: string) =>
    segmentLabels[segment] ??
    segment
      .split("-")
      .map((part) => (part ? part[0].toUpperCase() + part.slice(1) : ""))
      .join(" ");

  const items = [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: canonicalUrl("/"),
    },
    ...segments.map((segment, index) => {
      const partialPath = `/${segments.slice(0, index + 1).join("/")}`;
      const isLast = index === segments.length - 1;
      return {
        "@type": "ListItem",
        position: index + 2,
        name: isLast && pageTitle ? pageTitle : formatSegment(segment),
        item: canonicalUrl(partialPath),
      };
    }),
  ];

  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": `${canonicalUrl(`/${clean}`)}#breadcrumb`,
    itemListElement: items,
  };
}

/**
 * Structured schema.org ItemList for the 12-domain GTM Knowledge Map.
 * Shared by `/gtm-knowledge-map` JSON-LD and `/feeds/portfolio.jsonl`.
 */
export function gtmKnowledgeMapNode() {
  const url = canonicalUrl(GTM_KNOWLEDGE_MAP_PATH);
  return {
    "@type": "ItemList",
    "@id": `${url}#knowledge-map`,
    name: gtmKnowledgeMapMeta.title,
    description: gtmKnowledgeMapMeta.description,
    url,
    numberOfItems: gtmKnowledgeDomains.length,
    itemListOrder: "https://schema.org/ItemListOrderAscending",
    author: { "@id": personId() },
    itemListElement: gtmKnowledgeDomains.map((domain, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "DefinedTerm",
        "@id": `${url}#gtm-map-${domain.slug}`,
        termCode: domain.number,
        name: domain.title,
        description: `${domain.summary} Topics: ${domain.topics.join(", ")}.`,
        url: `${url}#gtm-map-${domain.slug}`,
        inDefinedTermSet: `${url}#knowledge-map`,
      },
    })),
  };
}
