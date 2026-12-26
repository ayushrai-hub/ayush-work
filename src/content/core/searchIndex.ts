/**
 * Builds the flat search index that every search surface on the site ranks.
 *
 * `buildSearchIndex` walks the content modules in a fixed order (person,
 * domains, work, products, projects, research, experience, education,
 * leadership, recognition, ideas, principles, notes, writing, profiles,
 * capabilities, then the /gtm portfolio and the /pow index) and emits one `SearchItem` per record. Ranking ties keep this
 * order. `searchIndex` is that result, computed once at module load.
 *
 * Connects to:
 * - src/lib/agent/search.ts ranks `searchIndex` lexically for the on-site
 *   SearchDialog, GET /api/v1/search (and /api/search) via
 *   src/lib/agent/http.ts, the MCP `search_portfolio` tool
 *   (src/lib/agent/mcpServer.ts via searchTool.ts) and the WebMCP
 *   `search_portfolio_projects` tool (PortfolioWebMcp).
 * - Reads every record module in src/content/ except now, timeline, uses and
 *   archive, which are not indexed.
 * - Uses `SearchItem` from types.ts.
 */
import type { SearchItem } from "./types";
import { person } from "./person";
import { getWorkBySlug, work } from "../portfolio/work";
import { products } from "../portfolio/products";
import { projects } from "../portfolio/projects";
import { research } from "../portfolio/research";
import { experience } from "../portfolio/experience";
import { education } from "../portfolio/education";
import { leadership } from "../portfolio/leadership";
import { recognition } from "../portfolio/recognition";
import { ideas } from "../portfolio/ideas";
import { principles } from "../portfolio/principles";
import { howIWork } from "../portfolio/howIWork";
import { notes } from "../portfolio/notes";
import { writing } from "../portfolio/writing";
import { elsewhereProfiles } from "../portfolio/elsewhere";
import { knowledgeUniverses } from "../universes/knowledgeUniverses";
import { rlEnvMeta, rlEnvNavItems } from "../rl-env";
import { capabilities } from "./capabilities";
import { domains } from "../domains/domains";
import { gtmPortfolio } from "../domains/gtm";
import {
  GTM_KNOWLEDGE_MAP_PATH,
  gtmKnowledgeDomains,
  gtmKnowledgeMapMeta,
} from "../domains/gtmKnowledgeMap";
import { POW_PATH, powIndexDescription, powIndexTitle } from "../pow/powPages";
import { fdePortfolio, fdePow } from "../pow/fde";
import { productManagementDescription } from "../pow/productManagementPow";
import { AI_RESEARCH_PATH, aiResearchDescription } from "../pow/aiResearchPow";
import { benchmarkPage } from "../pow/benchmarkEngineering";
import { foundingEngineer } from "../pow/foundingEngineer";
import { devopsDescription, DEVOPS_PATH } from "../pow/devopsPow";
import { CLOUD_ENGINEER_PATH, cloudEngineerDescription } from "../pow/cloudEngineerPow";
import { ML_ENGINEER_PATH, mlEngineerDescription } from "../pow/mlEngineerPow";
import { AGENTIC_PATH, agenticPowDescription } from "../pow/agenticPow";
import { REVOPS_DESCRIPTION, REVOPS_PATH } from "../pow/revopsPow";
import { AI_DATA_SCIENTIST_PATH, aiDataScientistDescription } from "../pow/aiDataScientist";
import { powMicrositeDomains } from "../domains/engineeringDomains";
import { getDomainPortfolio } from "../domains/domainPortfolios";

/**
 * Flatten all searchable content into `SearchItem`s. href values match routes
 * in src/App.tsx (anchors such as /about#slug for list-page records; external
 * URLs for writing with a `url` and for profiles). Projects with a resolvable
 * `relatedWorkSlug` link to /work/:slug; others link to /projects#slug.
 * Archived projects, recognition and profiles are included with an "archive" tag.
 */
export function buildSearchIndex(): SearchItem[] {
  const items: SearchItem[] = [
    {
      id: "person",
      title: person.name,
      type: "person",
      summary: person.tagline,
      href: "/",
      tags: [
        "ayush",
        "about",
        "contact",
        "phone",
        "whatsapp",
        "gtm",
        "revenue",
        person.location,
      ],
    },
    {
      id: "who-is-ayush",
      title: "Who is Ayush?",
      type: "person",
      summary:
        "Personal and professional introduction: software and AI evaluation into GTM systems, revenue data, and agentic automation.",
      href: "/who-is-ayush",
      tags: ["about", "gtm", "biography", "introduction"],
    },
    {
      id: "explore-projects",
      title: "Explore all projects",
      type: "project",
      summary:
        "Archive of work, products, and experiments beyond the five GTM systems on the homepage.",
      href: "/explore-projects",
      tags: ["projects", "work", "archive", "products"],
    },
  ];

  for (const domain of domains) {
    items.push({
      id: `domain:${domain.path}`,
      title: domain.title,
      type: "domain",
      summary: domain.description,
      href: domain.path,
      tags: [domain.evidenceLevel, domain.label, "domain", ...domain.agentAccess.keywords],
    });
  }

  for (const w of work) {
    items.push({
      id: `work:${w.slug}`,
      title: w.title,
      type: "work",
      summary: w.summary,
      href: `/work/${w.slug}`,
      tags: [w.type, w.status, ...w.technologies, ...(w.selected ? ["selected"] : [])],
    });
  }

  for (const p of products) {
    items.push({
      id: `product:${p.slug}`,
      title: p.title,
      type: "product",
      summary: p.summary,
      href: `/products/${p.slug}`,
      tags: [
        p.stage,
        p.category,
        ...(p.featured ? ["featured"] : []),
        ...(p.descriptors ?? []),
        ...p.audience,
      ],
    });
  }

  for (const p of projects) {
    items.push({
      id: `project:${p.slug}`,
      title: p.title,
      type: "project",
      summary: p.summary,
      href:
        p.relatedWorkSlug && getWorkBySlug(p.relatedWorkSlug)
          ? `/work/${p.relatedWorkSlug}`
          : `/projects#${p.slug}`,
      tags: [p.type, p.status, ...(p.archive ? ["archive"] : []), ...p.technologies],
    });
  }

  for (const r of research) {
    items.push({
      id: `research:${r.slug}`,
      title: r.title,
      type: "research",
      summary: r.summary,
      href: `/research/${r.slug}`,
      tags: [r.status, ...r.technologies],
    });
  }

  for (const e of experience) {
    items.push({
      id: `experience:${e.slug}`,
      title: `${e.title} · ${e.organization}`,
      type: "experience",
      summary: e.narrative.slice(0, 180) + (e.narrative.length > 180 ? "…" : ""),
      href: `/about#${e.slug}`,
      tags: [e.type, e.organization, ...(e.current ? ["current"] : []), ...e.technologies],
    });
  }

  for (const edu of education) {
    items.push({
      id: `education:${edu.slug}`,
      title: edu.degree,
      type: "education",
      summary: `${edu.institution}${edu.grade ? ` · ${edu.grade}` : ""}`,
      href: `/education#${edu.slug}`,
      tags: ["education", edu.institution],
    });
  }

  for (const l of leadership) {
    items.push({
      id: `leadership:${l.slug}`,
      title: l.title,
      type: "leadership",
      summary: l.narrative.slice(0, 180) + (l.narrative.length > 180 ? "…" : ""),
      href: `/leadership#${l.slug}`,
      tags: [l.category, l.organization],
    });
  }

  for (const rec of recognition) {
    items.push({
      id: `recognition:${rec.slug}`,
      title: rec.title,
      type: "recognition",
      summary: `${rec.issuer} · ${rec.description}`,
      href: `/recognition#${rec.slug}`,
      tags: [rec.category, ...(rec.featured ? ["featured"] : []), ...(rec.archive ? ["archive"] : [])],
    });
  }

  for (const idea of ideas) {
    items.push({
      id: `idea:${idea.slug}`,
      title: idea.title,
      type: "idea",
      summary: idea.summary,
      href: `/ideas#${idea.slug}`,
      tags: [idea.status, idea.theme],
    });
  }

  for (const pr of principles) {
    items.push({
      id: `principle:${pr.slug}`,
      title: pr.title,
      type: "principle",
      summary: pr.statement,
      href: `/principles#${pr.slug}`,
      tags: ["principle"],
    });
  }

  items.push({
    id: "principle:how-i-work",
    title: howIWork.title,
    type: "principle",
    summary: howIWork.dek,
    href: howIWork.path,
    tags: [
      "how i work",
      "fast learner",
      "learning",
      "startup",
      "high agency",
      "teamwork",
      "feedback",
      "iteration",
      "books",
      "engineering blogs",
      "user experience",
      "business bottlenecks",
      "videos",
      "youtube",
      "live work",
    ],
  });

  for (const n of notes) {
    items.push({
      id: `note:${n.slug}`,
      title: n.title,
      type: "note",
      summary: n.body.slice(0, 180) + (n.body.length > 180 ? "…" : ""),
      href: `/notes/${n.slug}`,
      tags: [n.kind],
    });
  }

  for (const w of writing) {
    items.push({
      id: `writing:${w.slug}`,
      title: w.title,
      type: "writing",
      summary: w.summary,
      href: w.url ?? `/writing/${w.slug}`,
      tags: [w.kind],
    });
  }

  for (const profile of elsewhereProfiles) {
    items.push({
      id: `elsewhere:${profile.id}`,
      title: profile.name,
      type: "elsewhere",
      summary: profile.description ?? profile.url,
      href: profile.url,
      tags: [
        profile.category,
        ...(profile.primary ? ["primary"] : []),
        ...(profile.archive ? ["archive"] : []),
      ],
    });
  }

  for (const cap of capabilities) {
    items.push({
      id: `capability:${cap.domain.toLowerCase()}`,
      title: cap.domain,
      type: "capability",
      summary: cap.summary,
      href: `/about#capability-${cap.domain.toLowerCase()}`,
      tags: ["capability", ...cap.skills.map((s) => s.name)],
    });
  }

  items.push({
    id: "capability:gtm",
    title: "GTM engineering",
    type: "capability",
    summary: gtmPortfolio.description,
    href: "/gtm",
    tags: ["capability", "gtm", "revops", "revenue", "clay", "apollo", "hubspot", "enrichment"],
  });

  items.push({
    id: "page:gtm-knowledge-map",
    title: gtmKnowledgeMapMeta.title,
    type: "capability",
    summary: gtmKnowledgeMapMeta.description,
    href: GTM_KNOWLEDGE_MAP_PATH,
    tags: [
      "gtm",
      "knowledge map",
      ...gtmKnowledgeDomains.flatMap((domain) => [
        domain.title.toLowerCase(),
        ...domain.topics.map((topic) => topic.toLowerCase()),
      ]),
    ],
  });

  items.push({
    id: "page:skills-and-tools",
    title: "Skills and tools",
    type: "capability",
    summary:
      "Modern GTM and engineering tools directory: prospecting, enrichment, CRM, sequencers, data orchestration, AI assistants, and the shipped engineering stack.",
    href: "/skills-and-tools",
    tags: ["tools", "skills", "gtm", "stack", "clay", "hubspot", "n8n", "cursor"],
  });

  items.push({
    id: "page:ai-engineering-home",
    title: "AI Engineer portfolio",
    type: "capability",
    summary:
      "Hiring-focused AI engineering homepage: LLM evaluation, agents, retrieval, human-gated systems, POW labs, and verified project evidence.",
    href: "/ai-engineering",
    tags: ["ai", "llm", "agents", "evaluation", "rag", "portfolio"],
  });

  items.push({
    id: "page:ai-engineering-about",
    title: "About · AI engineering",
    type: "capability",
    summary: "Ayush Rai as an AI engineer: FoCDoT, Outlier, systems around the model, philosophy.",
    href: "/ai-engineering/about",
    tags: ["ai", "about", "focdot", "outlier"],
  });

  items.push({
    id: "page:ai-engineering-experience",
    title: "Professional Experience · AI engineering",
    type: "capability",
    summary:
      "AI Evaluation Engineer experience: Caudal/Snorkel, WootzApp benchmarks, Outlier RLHF, FoCDoT AI engineering, OpenAI-RLHF evidence.",
    href: "/ai-engineering/experience",
    tags: [
      "ai",
      "experience",
      "rlhf",
      "evaluation",
      "benchmark",
      "caudal",
      "outlier",
      "wootzapp",
    ],
  });

  items.push({
    id: "page:ai-engineering-skills",
    title: "AI engineering skills",
    type: "capability",
    summary: "Skills and technologies for AI engineering with project evidence and honest depth labels.",
    href: "/ai-engineering/skills",
    tags: ["ai", "skills", "python", "fastapi", "mcp"],
  });

  items.push({
    id: "page:rl-environment-engineer",
    title: rlEnvMeta.name,
    type: "capability",
    summary: rlEnvMeta.tagline,
    href: rlEnvMeta.path,
    tags: [
      "rl",
      "reinforcement-learning",
      "environment",
      "gymnasium",
      "ppo",
      "grpo",
      "rlvr",
      "ray",
      "benchmarks",
      "agent-environments",
      ...rlEnvNavItems.map((n) => n.label.toLowerCase()),
    ],
  });

  for (const universe of knowledgeUniverses) {
    items.push({
      id: `universe:${universe.slug}`,
      title: universe.title,
      type: "capability",
      summary: universe.tagline,
      href: universe.path,
      tags: [
        "universe",
        "pow",
        universe.short.toLowerCase(),
        universe.posture,
        ...universe.coreTopics.flatMap((g) => g.topics.slice(0, 4)),
      ],
    });
  }

  items.push({
    id: "page:gallery",
    title: "Gallery",
    type: "capability",
    summary:
      "Personal visual archive: life moments, conferences, communities, people & connections, awards & milestones, and behind-the-scenes work.",
    href: "/gallery",
    tags: ["gallery", "photos", "events", "conferences", "communities", "awards", "people"],
  });

  items.push({
    id: "page:pricing",
    title: "Pricing",
    type: "capability",
    summary:
      "Free public REST API and MCP. Price 0 USD. No paid tiers, checkout, or metered billing.",
    href: "/pricing",
    tags: ["pricing", "api", "mcp", "free", "offer"],
  });

  items.push({
    id: "page:sandbox",
    title: "Sandbox / test environment",
    type: "capability",
    summary:
      "Labeled /api/sandbox/v1/* alias over the same public read-only records. X-Api-Environment: sandbox.",
    href: "/sandbox",
    tags: ["sandbox", "api", "test", "developers", "agents"],
  });

  items.push({
    id: "capability:fde",
    title: "Forward deployed engineering",
    type: "capability",
    summary: fdePortfolio.description,
    href: fdePortfolio.path,
    tags: [
      "capability",
      "fde",
      "forward deployed",
      "ai systems",
      "agents",
      "fastapi",
      "skills",
      "proof of work",
    ],
  });

  items.push({
    id: "capability:fde-relay",
    title: fdePow.title,
    type: "capability",
    summary: fdePow.description,
    href: fdePow.path,
    tags: ["capability", "fde", "forward deployed", "relay", "customer operations", "proof of work"],
  });

  items.push({
    id: "capability:product-management",
    title: "Product management proof of work",
    type: "capability",
    summary: productManagementDescription,
    href: "/pow/product-management",
    tags: ["capability", "product management", "revenueroles", "prioritization", "proof of work"],
  });

  items.push({
    id: "capability:ai-benchmark",
    title: benchmarkPage.title,
    type: "capability",
    summary: benchmarkPage.description,
    href: benchmarkPage.path,
    tags: ["capability", "evaluation", "benchmark", "evalforge", "proof of work"],
  });

  items.push({
    id: "capability:founding-engineer",
    title: "Founding engineer proof of work",
    type: "capability",
    summary: foundingEngineer.description,
    href: "/pow/founding-engineer",
    tags: ["capability", "founding engineer", "architecture", "proof of work"],
  });

  items.push({
    id: "capability:devops-engineer",
    title: "DevOps engineer proof of work",
    type: "capability",
    summary: devopsDescription,
    href: DEVOPS_PATH,
    tags: ["capability", "devops", "ci", "deployment", "proof of work"],
  });

  items.push({
    id: "capability:cloud-engineer",
    title: "Cloud engineering proof of work",
    type: "capability",
    summary: cloudEngineerDescription,
    href: CLOUD_ENGINEER_PATH,
    tags: ["capability", "cloud", "infrastructure", "deployment", "proof of work"],
  });

  items.push({
    id: "capability:ml-engineer",
    title: "Machine learning engineering",
    type: "capability",
    summary: mlEngineerDescription,
    href: ML_ENGINEER_PATH,
    tags: ["capability", "machine learning", "mlops", "evaluation", "proof of work"],
  });

  items.push({
    id: "capability:agentic-ai",
    title: "Agentic AI engineering",
    type: "capability",
    summary: agenticPowDescription,
    href: AGENTIC_PATH,
    tags: ["capability", "agents", "orbit", "tools", "proof of work"],
  });

  items.push({
    id: "capability:ai-research-engineering",
    title: "AI research engineering",
    type: "capability",
    summary: aiResearchDescription,
    href: AI_RESEARCH_PATH,
    tags: ["capability", "research", "evaluation", "retrieval", "proof of work"],
  });

  items.push({
    id: "capability:revops-engineering",
    title: "RevOps engineering",
    type: "capability",
    summary: REVOPS_DESCRIPTION,
    href: REVOPS_PATH,
    tags: ["capability", "revops", "revenue operations", "crm", "proof of work"],
  });

  items.push({
    id: "capability:ai-data-scientist",
    title: "AI data science proof of work",
    type: "capability",
    summary: aiDataScientistDescription,
    href: AI_DATA_SCIENTIST_PATH,
    tags: ["capability", "data science", "statistics", "insight lab", "proof of work"],
  });

  items.push({
    id: "capability:pow",
    title: powIndexTitle,
    type: "capability",
    summary: powIndexDescription,
    href: POW_PATH,
    tags: ["capability", "pow", "proof of work", "gtm", "fde", "roles"],
  });

  for (const domain of powMicrositeDomains) {
    const portfolio = getDomainPortfolio(domain.id);
    if (!portfolio) continue;
    items.push({
      id: `capability:${domain.id}-about`,
      title: `About · ${domain.label}`,
      type: "capability",
      summary: portfolio.about.dek,
      href: `${domain.homePath}/about`,
      tags: ["capability", domain.short.toLowerCase(), "about", "profile"],
    });
    items.push({
      id: `capability:${domain.id}-skills`,
      title: `Skills & tools · ${domain.label}`,
      type: "capability",
      summary: `Tool directory for ${domain.label}.`,
      href: `${domain.homePath}/skills`,
      tags: ["capability", domain.short.toLowerCase(), "skills", "tools"],
    });
    items.push({
      id: `capability:${domain.id}-projects`,
      title: `Products & projects · ${domain.label}`,
      type: "capability",
      summary: `Project showcase for ${domain.label}.`,
      href: `${domain.homePath}/projects`,
      tags: ["capability", domain.short.toLowerCase(), "projects", "products"],
    });
  }

  return items;
}

/** The search index built once at module load; the default item list for `searchPortfolio`. */
export const searchIndex: SearchItem[] = buildSearchIndex();
