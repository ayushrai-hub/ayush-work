/**
 * Homepage GTM identity: messaging, workflow stages, tool catalog, featured proofs,
 * Loom video slots, and the Who is Ayush record.
 *
 * Facts stay tied to products.ts, projects.ts, and gtm.ts. This module only frames the
 * homepage and /who-is-ayush. It does not invent customers, revenue, or production claims.
 *
 * Connects to:
 * - src/pages/HomePage.tsx, WhoIsAyushPage.tsx, ExploreProjectsPage.tsx
 * - Markdown twins in src/lib/agent/markdown.ts
 * - Components under src/components/home/
 */
import { gtmProofs } from "./gtm";
import { getProductBySlug } from "./products";
import { getProjectBySlug } from "./projects";

/** One stage in the interactive GTM systems architecture. */
export interface GtmWorkflowStage {
  id: string;
  number: string;
  title: string;
  summary: string;
  activities: string[];
  tools: string[];
  outputs: string[];
  /** When true, the UI marks a human approval gate after this stage. */
  approvalGate?: boolean;
}

/** One tool in the categorized catalog. Logos resolve from a public domain favicon. */
export interface GtmToolItem {
  name: string;
  domain: string;
  /** Honest status relative to public work on this site. */
  status: "shipped" | "used" | "explored";
  note: string;
}

/** A named group in the tool catalog. */
export interface GtmToolGroup {
  id: string;
  title: string;
  description: string;
  items: GtmToolItem[];
}

/** Capability group for the skills section. */
export interface GtmCapabilityGroup {
  title: string;
  items: string[];
}

/** Loom (or other) video slot. Empty `url` renders the placeholder. */
export interface LoomSlot {
  id: string;
  title: string;
  description: string;
  /** Loom share URL when recorded. Leave unset until the recording exists. */
  url?: string;
  /** Optional still thumbnail under /public. Falls back to the project image. */
  thumbnail?: string;
  /**
   * Optional animated/enhanced preview (for example a Loom GIF).
   * Never shown by default — the case-study media frame opts in via a button.
   */
  enhancedThumbnail?: string;
}

/** Screenshot or placeholder asset for a featured homepage card. */
export interface FeaturedProjectImage {
  /** Path under /public. Omit until a real capture is ready. */
  src?: string;
  alt: string;
}

/** Homepage gallery framing for one featured GTM system (assets + labels only). */
export interface FeaturedProjectMeta {
  slug: string;
  kind: "product" | "project";
  /** Short category chip shown on the card. */
  categoryLabel: string;
  /** Loom slot id in `homeGtm.loomSlots`. */
  loomId: string;
  /** Card hero image; omit `src` for a polished placeholder. */
  image: FeaturedProjectImage;
}

/** Homepage GTM framing and reusable lists. */
export const homeGtm = {
  identity: {
    roleLine: "GTM × Revenue Systems × Agentic AI",
    headline: "I build GTM systems that bring revenue.",
    dek:
      "Fragmented research, messy account data, and repetitive revenue work become systems a team can run, audit, and improve. Business context first. Deterministic scoring where consistency matters. Agents where reasoning helps. A person before any write that sticks.",
    supporting:
      "Software and AI evaluation are the foundation. The work today sits at GTM strategy, revenue operations, data engineering, and agentic automation for outbound and qualification.",
  },
  workflow: [
    {
      id: "business",
      number: "01",
      title: "Understand the business",
      summary:
        "Product, buyers, and revenue goals before a single enrichment call.",
      activities: [
        "Product and business-model research",
        "ICP and TAM framing",
        "Market segments and competitors",
        "Buying committee and pain points",
      ],
      tools: ["Company sites", "LinkedIn", "Crunchbase", "docs"],
      outputs: ["ICP brief", "segment map", "hypothesis list"],
    },
    {
      id: "discovery",
      number: "02",
      title: "Market discovery",
      summary:
        "Find accounts and roles from public sources and job signals.",
      activities: [
        "Company and role discovery",
        "Hiring and intent signals",
        "Community and product-launch scans",
        "ATS and job-board ingestion",
      ],
      tools: ["Apollo", "Sales Navigator", "Greenhouse", "Product Hunt"],
      outputs: ["account list", "role inventory", "signal feed"],
    },
    {
      id: "intelligence",
      number: "03",
      title: "Research and intelligence",
      summary:
        "Qualify accounts, enrich contacts, score fit, and keep provenance.",
      activities: [
        "Account qualification",
        "Waterfall enrichment",
        "Email verification",
        "Entity resolution and dedupe",
        "Deterministic fit scoring",
      ],
      tools: ["Clay", "Claygent", "Apollo", "Python scoring"],
      outputs: ["scored accounts", "verified contacts", "field provenance"],
    },
    {
      id: "agents",
      number: "04",
      title: "Agentic orchestration",
      summary:
        "Specialized agents research, score, and draft. The controller decides what runs.",
      activities: [
        "Research and ICP agents",
        "Enrichment and qualification agents",
        "Personalization and reporting agents",
        "Typed tools, MCP, and workflow runners",
      ],
      tools: [
        "Claude Code",
        "Codex",
        "Hermes Agent",
        "OpenClaw",
        "JEV",
        "treg",
        "n8n",
        "MCP",
        "ORBIT",
      ],
      outputs: ["plans", "drafts", "tool traces"],
      approvalGate: true,
    },
    {
      id: "execution",
      number: "05",
      title: "CRM and outbound",
      summary:
        "Approved records move into CRM, sequences, and multi-channel follow-up.",
      activities: [
        "CRM-ready export",
        "Personalized cold email",
        "LinkedIn outreach",
        "Deliverability and sequencing",
      ],
      tools: ["HubSpot", "Smartlead", "Instantly", "CSV/API export"],
      outputs: ["CRM rows", "sequences", "send logs"],
      approvalGate: true,
    },
    {
      id: "measure",
      number: "06",
      title: "Measure and loop",
      summary:
        "Delivery, replies, and meetings feed the next research pass.",
      activities: [
        "Delivery and bounce",
        "Reply and positive response",
        "Meetings and funnel stages",
        "Score and ICP revision",
      ],
      tools: ["dashboards", "export logs", "rubrics"],
      outputs: ["funnel view", "revised ICP", "next experiments"],
    },
  ] satisfies readonly GtmWorkflowStage[],
  toolGroups: [
    {
      id: "intelligence",
      title: "GTM intelligence and prospecting",
      description: "Find accounts, contacts, and buying signals.",
      items: [
        { name: "Clay", domain: "clay.com", status: "explored", note: "Studying tables and Claygent for enrichment workflows." },
        { name: "Claygent", domain: "clay.com", status: "explored", note: "Agent-style enrichment inside Clay." },
        { name: "Apollo", domain: "apollo.io", status: "used", note: "Filters and lists; GTM-Strato writes Apollo-ready filters." },
        { name: "Sales Navigator", domain: "linkedin.com", status: "used", note: "Filter export from GTM-Strato." },
        { name: "11x", domain: "11x.ai", status: "explored", note: "Studying agentic outbound patterns." },
        { name: "Overloop", domain: "overloop.com", status: "explored", note: "Multi-channel sequencing research." },
        { name: "Common Room", domain: "commonroom.io", status: "explored", note: "Community signal patterns." },
        { name: "6sense", domain: "6sense.com", status: "explored", note: "Intent and ABM reference." },
        { name: "Unify", domain: "unifygtm.com", status: "explored", note: "GTM workflow product study." },
      ],
    },
    {
      id: "outbound",
      title: "Outbound and engagement",
      description: "Sequences, inboxes, and CRM surfaces.",
      items: [
        { name: "Smartlead", domain: "smartlead.ai", status: "explored", note: "Cold email infrastructure study." },
        { name: "Instantly", domain: "instantly.ai", status: "explored", note: "Sequencer patterns and deliverability." },
        { name: "HubSpot", domain: "hubspot.com", status: "explored", note: "CRM sync patterns; no live CRM writes from public demos." },
      ],
    },
    {
      id: "automation",
      title: "Automation",
      description: "Workflow runners between systems.",
      items: [
        { name: "n8n", domain: "n8n.io", status: "used", note: "Used for orchestration experiments; no public project yet." },
        { name: "Make", domain: "make.com", status: "used", note: "Scenario automation." },
        { name: "Zapier", domain: "zapier.com", status: "used", note: "Lightweight glue between tools." },
      ],
    },
    {
      id: "ai-dev",
      title: "AI development environments",
      description: "Where agents and code meet.",
      items: [
        { name: "Claude Code", domain: "anthropic.com", status: "used", note: "Day-to-day agentic coding." },
        { name: "Codex", domain: "openai.com", status: "used", note: "Coding agents and reviews." },
        { name: "Cursor", domain: "cursor.com", status: "used", note: "Primary editor for this site and products." },
        { name: "Hermes Agent", domain: "hermesagent.com", status: "explored", note: "Nous Research personal agent: CLI, plugins, and MCP." },
        { name: "OpenClaw", domain: "openclaw.ai", status: "explored", note: "Agent gateway with MCP servers, tool policy, and plugins." },
        { name: "JEV", domain: "github.com", status: "explored", note: "JEV Labs agent and MCP routers for task and tool selection." },
        { name: "treg", domain: "treg.to", status: "explored", note: "MCP tool catalog: enrichment, signals, and APIs for agents." },
        { name: "Grok Bot", domain: "x.ai", status: "explored", note: "Research and drafting via Grok." },
        { name: "Instinct", domain: "instinct.com", status: "explored", note: "Personal assistant for research, briefs, and handoff to coding agents." },
        { name: "MCP", domain: "modelcontextprotocol.io", status: "shipped", note: "Read-only portfolio and docs MCP on this site." },
      ],
    },
    {
      id: "engineering",
      title: "Engineering stack",
      description: "What the public systems are built with.",
      items: [
        { name: "Python", domain: "python.org", status: "shipped", note: "Scoring engines, FastAPI workers, pytest suites." },
        { name: "TypeScript", domain: "typescriptlang.org", status: "shipped", note: "This site, RevenueRoles, and product UIs." },
        { name: "JavaScript", domain: "javascript.com", status: "shipped", note: "Client apps and extensions." },
        { name: "FastAPI", domain: "fastapi.tiangolo.com", status: "shipped", note: "Classification and API workers." },
        { name: "PostgreSQL", domain: "postgresql.org", status: "shipped", note: "Supabase Postgres with RLS." },
        { name: "Supabase", domain: "supabase.com", status: "shipped", note: "Auth, Postgres, and pgvector where used." },
        { name: "React", domain: "react.dev", status: "shipped", note: "Product and portfolio UIs." },
        { name: "Next.js", domain: "nextjs.org", status: "shipped", note: "RevenueRoles web and API apps." },
        { name: "Tailwind CSS", domain: "tailwindcss.com", status: "shipped", note: "Design system on this site." },
        { name: "Docker", domain: "docker.com", status: "used", note: "Local and deploy packaging." },
        { name: "GitHub", domain: "github.com", status: "shipped", note: "Source and CI." },
        { name: "Vercel", domain: "vercel.com", status: "shipped", note: "Hosted product and site deploys." },
      ],
    },
    {
      id: "craft",
      title: "Research and storytelling",
      description: "Docs, demos, and design.",
      items: [
        { name: "Figma", domain: "figma.com", status: "used", note: "UI drafts and diagrams." },
        { name: "Canva", domain: "canva.com", status: "used", note: "Light visual assets." },
        { name: "Loom", domain: "loom.com", status: "used", note: "Walkthrough slots on this site." },
        { name: "LinkedIn", domain: "linkedin.com", status: "used", note: "Research and outreach." },
        { name: "X", domain: "x.com", status: "used", note: "Signal scanning and writing." },
      ],
    },
  ] as const satisfies readonly GtmToolGroup[],
  capabilities: [
    {
      title: "GTM research and strategy",
      items: [
        "ICP identification",
        "TAM research",
        "ABM and account segmentation",
        "Buying signals and intent",
        "Prospect research",
        "Lead qualification and scoring",
      ],
    },
    {
      title: "Data and enrichment",
      items: [
        "Waterfall enrichment",
        "Contact discovery",
        "Entity resolution",
        "ETL and classification",
        "Web scraping with guards",
        "Field-level provenance",
      ],
    },
    {
      title: "Outbound and RevOps",
      items: [
        "Cold email and LinkedIn outreach",
        "Multi-channel campaigns",
        "Sequencing and deliverability",
        "CRM-ready export",
        "Funnel analysis",
        "Campaign optimization",
      ],
    },
    {
      title: "Agentic AI and software",
      items: [
        "Tool calling and MCP",
        "Hermes Agent, OpenClaw, JEV, and treg",
        "Prompt engineering",
        "Workflow orchestration",
        "Python, SQL, TypeScript",
        "FastAPI, React, Next.js",
        "Docker, GitHub, Vercel, CI/CD",
      ],
    },
  ] as const satisfies readonly GtmCapabilityGroup[],
  /** Homepage project order. Max five. Gallery assets live here; facts resolve from products/projects/gtm. */
  featuredSlugs: [
    {
      slug: "revenueroles",
      kind: "product" as const,
      categoryLabel: "Product",
      loomId: "revenueroles",
      image: {
        src: "/images/ssdd/job-table.webp",
        alt: "RevenueRoles job intelligence table with relevance, score, role family, and work-mode columns",
      },
    },
    {
      slug: "gtm-strato",
      kind: "project" as const,
      categoryLabel: "Automation",
      loomId: "gtm-strato",
      image: {
        src: "/images/work/loom-gtm-strato.jpg",
        alt: "GTM-Strato ICP Finder Loom walkthrough still",
      },
    },
    {
      slug: "revenue-intelligence-engine",
      kind: "project" as const,
      categoryLabel: "Intelligence Engine",
      loomId: "revenue-intelligence-engine",
      image: {
        src: "/images/work/rie-03-scoring.jpg",
        alt: "Revenue Intelligence Engine scoring stage on the operator console",
      },
    },
    {
      slug: "aiworks-leads",
      kind: "project" as const,
      categoryLabel: "Automation",
      loomId: "aiworks-leads",
      image: {
        alt: "AIworks lead qualification pipeline — screenshot coming soon",
      },
    },
    {
      slug: "relationship-intelligence-engine",
      kind: "project" as const,
      categoryLabel: "Intelligence Engine",
      loomId: "relationship-intelligence-engine",
      image: {
        alt: "Relationship Intelligence Engine dashboard — screenshot coming soon",
      },
    },
  ] as const satisfies readonly FeaturedProjectMeta[],
  jobIntel: {
    title: "GTM job intelligence",
    summary:
      "RevenueRoles classifies technical revenue roles from public ATS sources. Search, priority and status filters, saved views, column controls, CSV/XLSX export, sorting, and pagination run on the live product.",
    liveUrl: "https://revenueroles.in",
    githubUrl: "https://github.com/ayushrai-hub/RevenueRoles",
    productHref: "/products/revenueroles",
    screenshots: [
      {
        src: "/images/ssdd/job-table.webp",
        alt: "RevenueRoles job table with relevance, score, role family, and work-mode columns",
      },
      {
        src: "/images/ssdd/job-detail.webp",
        alt: "RevenueRoles job detail drawer with description and classification",
      },
    ],
    note:
      "The interactive table and database live at revenueroles.in. This site shows verified captures and links; it does not re-host the private dataset.",
  },
  loomSlots: [
    {
      id: "intro",
      title: "Who is Ayush",
      description: "A short introduction to the work and how I approach revenue systems.",
      url: "https://www.loom.com/share/4329664a8595402a84919ec83af9dea5",
    },
    {
      id: "architecture",
      title: "GTM systems architecture",
      description: "Walk through the discovery, scoring, approval, and measurement loop.",
    },
    {
      id: "revenueroles",
      title: "RevenueRoles walkthrough",
      description: "From ATS ingest to classified listing.",
    },
    {
      id: "gtm-strato",
      title: "GTM-Strato walkthrough",
      description: "Website facts, fit score, and outbound filters.",
      url: "https://www.loom.com/share/285ed7d8d59f4e27af8e116131dad4d5?t=101",
      thumbnail: "/images/work/loom-gtm-strato.jpg",
      enhancedThumbnail: "/images/work/loom-gtm-strato.gif",
    },
    {
      id: "revenue-intelligence-engine",
      title: "Revenue Intelligence Engine walkthrough",
      description: "Scoring, research, and the human approval gate on synthetic accounts.",
    },
    {
      id: "aiworks-leads",
      title: "AIworks leads walkthrough",
      description: "Qualification rules, provenance checks, and immutable run folders.",
    },
    {
      id: "relationship-intelligence-engine",
      title: "Relationship Intelligence Engine walkthrough",
      description: "Public-source discovery with verification state on every field.",
    },
    {
      id: "agents",
      title: "Agentic automation",
      description: "Typed tools, approval gates, and verification.",
    },
  ] as const satisfies readonly LoomSlot[],
  agentFriendly: {
    title: "Built for people. Readable by agents.",
    command: "Read https://www.ayushrai.site/llms.txt",
    links: [
      { label: "llms.txt", href: "/llms.txt" },
      { label: "Full text", href: "/llms-full.txt" },
      { label: "Home Markdown", href: "/index.md" },
      { label: "AGENTS.md", href: "/AGENTS.md" },
      { label: "SKILL.md", href: "/SKILL.md" },
      { label: "Pricing", href: "/pricing" },
      { label: "Sitemap", href: "/sitemap.xml" },
      { label: "OpenAPI", href: "/openapi.json" },
      { label: "Developers", href: "/developers" },
    ],
  },
  who: {
    path: "/who-is-ayush",
    title: "Who is Ayush?",
    summary:
      "Engineer first. The path moved from software and AI evaluation into GTM systems, revenue data, and agentic automation.",
    sections: [
      {
        heading: "Where I started",
        body: [
          "I came up through software development and AI engineering, working across dataset development, model evaluation, and full-stack application engineering. I've built datasets, internal tools, AI-powered applications, dashboards, websites, and software products that solve real operational problems. I've also developed benchmarks to evaluate LLM capabilities, testing where models perform well, where they fail, and whether their outputs actually meet defined criteria.",
          "My work has involved breaking down complex coding and STEM tasks, identifying errors in seemingly fluent model responses, evaluating outputs against written rubrics, and building the interfaces, APIs, and underlying systems that businesses rely on.",
        ],
      },
      {
        heading: "What I work on now",
        body: [
          "GTM and revenue data: account scoring, lead qualification, job intelligence, and approval-gated research. The public systems are RevenueRoles, GTM-Strato, the Revenue Intelligence Engine, AIworks leads, and the Relationship Intelligence Engine.",
          "AI engineering remains active through evaluation work and agent labs such as ORBIT, where a plan stops before a write and can show the row it changed.",
        ],
      },
      {
        heading: "How I approach a business problem",
        body: [
          "Understand the business first. Name the bottleneck. Define inputs and outputs. Find reliable sources. Prefer deterministic logic where consistency matters. Use agents where reasoning helps. Validate outputs. Put a person before CRM writes and campaign sends. Measure. Revise the rubric.",
        ],
      },
    ],
    links: [
      { label: "Experience", href: "/experience" },
      { label: "AI engineering", href: "/ai-engineering" },
      { label: "Software", href: "/software-engineering" },
      { label: "How I work", href: "/how-i-work" },
      { label: "Open source", href: "/open-source" },
      { label: "GTM engineering", href: "/gtm" },
    ],
  },
} as const;

/** Favicon URL for a tool domain (Google's public favicon service). */
export function toolLogoUrl(domain: string, size = 64): string {
  return `https://www.google.com/s2/favicons?domain=${encodeURIComponent(domain)}&sz=${size}`;
}

/** Loom slot by id. */
export function getLoomSlot(id: string): LoomSlot | undefined {
  return homeGtm.loomSlots.find((slot) => slot.id === id);
}

/** One featured homepage gallery card, facts resolved from products/projects/gtm proofs. */
export interface FeaturedProjectCard {
  slug: string;
  title: string;
  summary: string;
  href: string;
  githubUrl?: string;
  demoUrl?: string;
  kind: "product" | "project";
  categoryLabel: string;
  /** Short business-problem line from the GTM proof record. */
  problem: string;
  /** Concise build line from the GTM proof blurb. */
  build: string;
  technologies: readonly string[];
  /** Scannable capability labels derived from proof `shows` headings. */
  capabilities: readonly string[];
  image: FeaturedProjectImage;
  loomId: string;
  loom?: LoomSlot;
}

/** First sentence of a longer proof string, trimmed for card scan. */
function cardSentence(text: string, max = 160): string {
  const clipped = text.trim().split(/(?<=\.)\s/)[0] ?? text.trim();
  if (clipped.length <= max) return clipped;
  return `${clipped.slice(0, max - 1).trimEnd()}…`;
}

/** Capability chip text from a long `shows` line (prefer the clause before a colon). */
function capabilityLabel(show: string): string {
  const head = show.split(":")[0]?.trim() ?? show.trim();
  return head.length > 72 ? `${head.slice(0, 71).trimEnd()}…` : head;
}

/** Featured homepage proofs resolved from products, projects, and GTM proof copy. */
export function homeFeaturedProofs(): FeaturedProjectCard[] {
  const proofsBySlug = new Map(gtmProofs().map((proof) => [proof.slug, proof]));
  const cards: FeaturedProjectCard[] = [];

  for (const entry of homeGtm.featuredSlugs) {
    const proof = proofsBySlug.get(entry.slug);
    const loom = getLoomSlot(entry.loomId);
    const image: FeaturedProjectImage = {
      src: "src" in entry.image ? entry.image.src : undefined,
      alt: entry.image.alt,
    };

    if (entry.kind === "product") {
      const product = getProductBySlug(entry.slug);
      if (!product) continue;
      const technologies = proof?.stack?.length
        ? proof.stack
        : [product.architecture?.frontend, product.architecture?.backend].filter(
            (value): value is string => Boolean(value),
          );
      cards.push({
        slug: product.slug,
        title: product.title,
        summary: product.summary,
        href: `/products/${product.slug}`,
        githubUrl: product.githubUrl,
        demoUrl: product.demoUrl,
        kind: "product",
        categoryLabel: entry.categoryLabel,
        problem: cardSentence(proof?.problem ?? product.summary),
        build: cardSentence(proof?.blurb ?? product.summary),
        technologies,
        capabilities: (proof?.shows ?? []).slice(0, 3).map(capabilityLabel),
        image,
        loomId: entry.loomId,
        loom,
      });
      continue;
    }

    const project = getProjectBySlug(entry.slug);
    if (!project) continue;
    cards.push({
      slug: project.slug,
      title: project.title,
      summary: project.summary,
      href: project.relatedWorkSlug
        ? `/work/${project.relatedWorkSlug}`
        : `/projects#${project.slug}`,
      githubUrl: project.links?.github,
      demoUrl: project.links?.demo,
      kind: "project",
      categoryLabel: entry.categoryLabel,
      problem: cardSentence(proof?.problem ?? project.summary),
      build: cardSentence(proof?.blurb ?? project.summary),
      technologies: (proof?.stack?.length ? proof.stack : project.technologies).slice(0, 6),
      capabilities: (proof?.shows ?? []).slice(0, 3).map(capabilityLabel),
      image,
      loomId: entry.loomId,
      loom,
    });
  }

  return cards;
}
