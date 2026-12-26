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
import { getProductBySlug } from "../portfolio/products";
import { getProjectBySlug } from "../portfolio/projects";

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
  gtm2027Predictions: {
    eyebrow: "Perspective · GTM 2027",
    title: "My predictions for GTM in 2027",
    videoUrl: "https://drive.google.com/file/d/1tqXSWXBHic741O22oWhXUfdhCLk-MA_A/view?usp=sharing",
    videoTitle: "Ayush Rai — Predictions for GTM in 2027",
    thumbnailSrc: "/images/work/gtm-2027-predictions-thumb.jpg",
    caption: "Recorded take responding to Clay’s 33 predictions for GTM in 2027.",
    lead: "Clay recently published 33 predictions for GTM in 2027 from operators and founders across the industry. I wasn’t on the list, so here is my take.",
    paragraphs: [
      "The future of GTM is a fusion of precision, software engineering, autonomous agents (such as Grok Bot paired with explicit decision layers like #jev), and human creativity.",
      "As AI makes outreach effortless, volume stops being an advantage — precision becomes the bar. Teams will increasingly run outbound loops aimed at agents as well as people, yet the final buying decision will still belong to a human. That shifts what matters most: clarity, simplicity, cutting verbosity, giving the right context, and earning real conversations.",
      "We will automate far more of the execution layer, and reinvest that leverage into what software cannot fake: deep customer understanding, communities, storytelling, content, relationships, and word-of-mouth trust that closes deals before a sequence ever lands.",
      "The real edge in 2027 won’t be automating everything. It will be knowing what to automate, what to delegate, and where human judgment makes the difference — executed at scale, with depth and precision.",
    ],
    closingBet: "More automation. Better judgment. A more human GTM.",
    references: [
      { label: "Clay", url: "https://www.linkedin.com/company/grow-with-clay/" },
      { label: "Grok Bot", url: "https://www.linkedin.com/company/grokbot/" },
      {
        label: "#jev",
        url: "https://www.linkedin.com/search/results/all/?keywords=%23jev&origin=HASH_TAG_FROM_FEED",
      },
    ],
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
        { name: "Clay", domain: "clay.com", status: "used", note: "Enrichment tables on the job intelligence pipeline. No public Clay repo." },
        { name: "Claygent", domain: "clay.com", status: "used", note: "Agent-style research inside that Clay workflow." },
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
        { name: "HubSpot", domain: "hubspot.com", status: "used", note: "System of record on the job intelligence pipeline, with Sheets. Public demos do not write to a live CRM." },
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
    /*
     * Extended GTM directory (additive). Similar jobs are consolidated into fewer
     * groups to keep vertical length manageable. Tools may repeat across groups on
     * purpose (Clay, HubSpot, Nooks, etc.). Status stays explored unless already
     * established above — no invented usage claims.
     */
    {
      id: "company-contact-db",
      title: "Company and contact databases",
      description: "Firmographic and people databases for list building.",
      items: [
        { name: "AI Ark", domain: "ai-ark.com", status: "explored", note: "B2B company and people database with lookalike search." },
        { name: "DiscoLike", domain: "discolike.com", status: "explored", note: "Lookalike company discovery." },
        { name: "Ocean.io", domain: "ocean.io", status: "explored", note: "Company lookalikes and firmographic search." },
        { name: "MoltSets", domain: "moltbook.com", status: "explored", note: "Contact dataset reference for outbound lists." },
        { name: "Landbase", domain: "landbase.com", status: "explored", note: "Contact and account data for GTM lists." },
      ],
    },
    {
      id: "all-in-one-prospecting",
      title: "All-in-one prospecting",
      description: "Bundled search, enrichment, and outreach surfaces.",
      items: [
        { name: "ZoomInfo", domain: "zoominfo.com", status: "explored", note: "Enterprise B2B database and intent suite." },
        { name: "Rox", domain: "rox.com", status: "explored", note: "AI sales workspace for account research and outreach." },
        { name: "Monaco", domain: "monaco.ai", status: "explored", note: "Prospecting workspace for modern GTM teams." },
      ],
    },
    {
      id: "contact-enrichment",
      title: "Contact enrichment",
      description: "Find and verify emails and phones on known people.",
      items: [
        { name: "Findymail", domain: "findymail.com", status: "explored", note: "Email finder and verification for outbound." },
        { name: "BetterContact", domain: "bettercontact.rocks", status: "explored", note: "Waterfall contact enrichment." },
        { name: "Clay", domain: "clay.com", status: "used", note: "Table enrichment and Claygent research on the job intelligence pipeline." },
      ],
    },
    {
      id: "web-search",
      title: "Web search and extraction",
      description: "Crawl, scrape, and semantic web search for research agents.",
      items: [
        { name: "Apify", domain: "apify.com", status: "used", note: "Scraping and extraction in prospecting workflows. No public actor is linked from this site." },
        { name: "Firecrawl", domain: "firecrawl.dev", status: "explored", note: "LLM-oriented crawl and scrape APIs." },
        { name: "Exa", domain: "exa.ai", status: "explored", note: "Neural web search for research agents." },
      ],
    },
    {
      id: "buying-signals",
      title: "Buying signals",
      description: "Intent, hiring, and trigger events for prioritization.",
      items: [
        { name: "Clay", domain: "clay.com", status: "used", note: "Hiring and fit signals on the job intelligence pipeline." },
        { name: "Findymail", domain: "findymail.com", status: "explored", note: "Signal-oriented contact discovery." },
        { name: "Rodz", domain: "rodz.ai", status: "explored", note: "Buying-signal monitoring for GTM." },
      ],
    },
    {
      id: "website-visitor-id",
      title: "Website visitor identification",
      description: "Deanonymize or enrich site visitors for outbound.",
      items: [
        { name: "Albacross", domain: "albacross.com", status: "explored", note: "B2B website visitor identification." },
        { name: "DataMoon", domain: "datamoon.io", status: "explored", note: "Visitor identification for GTM." },
        { name: "RB2B", domain: "rb2b.com", status: "explored", note: "Person-level website visitor identification." },
      ],
    },
    {
      id: "ads-tracking",
      title: "Ads tracking and ABM measurement",
      description: "Attribute ad and ABM influence across accounts.",
      items: [
        { name: "Fibbler", domain: "fibbler.co", status: "explored", note: "LinkedIn ads attribution for B2B." },
        { name: "ZenABM", domain: "zenabm.com", status: "explored", note: "ABM analytics and campaign measurement." },
        { name: "Factors", domain: "factors.ai", status: "explored", note: "Account journey and marketing attribution." },
      ],
    },
    {
      id: "data-orch-infra",
      title: "Data orchestration and infrastructure",
      description: "Sync, reverse ETL, and GTM data plumbing between systems.",
      items: [
        { name: "Clay", domain: "clay.com", status: "explored", note: "Orchestrates enrichment waterfalls in tables." },
        { name: "Loopster", domain: "loopster.ai", status: "explored", note: "GTM data orchestration reference." },
        { name: "Freckle.io", domain: "freckle.io", status: "explored", note: "GTM data workflows and sync." },
        { name: "Polytomic", domain: "polytomic.com", status: "explored", note: "ETL and reverse ETL for operational data." },
        { name: "Fivetran", domain: "fivetran.com", status: "explored", note: "Managed ELT into warehouses." },
        { name: "Hightouch", domain: "hightouch.com", status: "explored", note: "Reverse ETL from warehouse to GTM tools." },
      ],
    },
    {
      id: "crm-routing",
      title: "CRM and lead routing",
      description: "Systems of record and meeting/router handoff.",
      items: [
        { name: "HubSpot", domain: "hubspot.com", status: "used", note: "CRM system of record on the job intelligence pipeline. Marketing Hub stays a study." },
        { name: "Salesforce", domain: "salesforce.com", status: "explored", note: "Enterprise CRM reference architecture." },
        { name: "Attio", domain: "attio.com", status: "explored", note: "Flexible CRM for modern GTM teams." },
        { name: "Chili Piper", domain: "chilipiper.com", status: "explored", note: "Inbound routing and meeting scheduling." },
        { name: "Default", domain: "default.com", status: "explored", note: "Inbound lead routing and enrichment." },
        { name: "RevenueHero", domain: "revenuehero.io", status: "explored", note: "Meeting routing for inbound demos." },
      ],
    },
    {
      id: "sequencers",
      title: "Sequencers",
      description: "Automated and rep-led multichannel outreach sequences.",
      items: [
        { name: "Instantly", domain: "instantly.ai", status: "explored", note: "Automated cold email sequencing." },
        { name: "HeyReach", domain: "heyreach.io", status: "explored", note: "LinkedIn outreach sequencing." },
        { name: "Clay", domain: "clay.com", status: "explored", note: "Sequence and enrichment orchestration in tables." },
        { name: "Nooks", domain: "nooks.ai", status: "explored", note: "Sales floor and dialer-assisted sequencing." },
        { name: "HubSpot", domain: "hubspot.com", status: "explored", note: "Sequences inside the CRM." },
        { name: "Apollo.io", domain: "apollo.io", status: "used", note: "Prospecting sequences; also used for filters and lists." },
      ],
    },
    {
      id: "outbound-dialer",
      title: "Outbound dialer",
      description: "Power dialers and parallel dial for SDR teams.",
      items: [
        { name: "Nooks", domain: "nooks.ai", status: "explored", note: "Virtual sales floor and dialing." },
        { name: "Salesfinity", domain: "salesfinity.com", status: "explored", note: "Outbound dialer for SDR teams." },
        { name: "Orum", domain: "orum.com", status: "explored", note: "Parallel dialer for live conversations." },
      ],
    },
    {
      id: "abm-orchestration",
      title: "ABM orchestration",
      description: "Account-based plays across ads, agents, and data tables.",
      items: [
        { name: "Vector", domain: "vector.co", status: "explored", note: "ABM and website visitor orchestration." },
        { name: "Claude Code", domain: "anthropic.com", status: "used", note: "Agentic coding for custom ABM tooling." },
        { name: "Clay", domain: "clay.com", status: "used", note: "Account lists on the job intelligence pipeline." },
      ],
    },
    {
      id: "content-newsletters",
      title: "Content and newsletters",
      description: "LinkedIn publishing and owned-audience newsletters.",
      items: [
        { name: "MagicPost", domain: "magicpost.in", status: "explored", note: "LinkedIn content drafting assistant." },
        { name: "Ordinal", domain: "ordinal.com", status: "explored", note: "LinkedIn content workflow tool." },
        { name: "AuthoredUp", domain: "authoredup.com", status: "explored", note: "LinkedIn post formatting and scheduling." },
        { name: "beehiiv", domain: "beehiiv.com", status: "explored", note: "Newsletter publishing and growth." },
        { name: "Substack", domain: "substack.com", status: "explored", note: "Writer-owned newsletter platform." },
        { name: "Kit", domain: "kit.com", status: "explored", note: "Creator email marketing (formerly ConvertKit)." },
      ],
    },
    {
      id: "seo-ai-search",
      title: "SEO and AI search",
      description: "Organic search research and content optimization.",
      items: [
        { name: "Ahrefs", domain: "ahrefs.com", status: "explored", note: "Backlink and keyword research." },
        { name: "Surfer SEO", domain: "surferseo.com", status: "explored", note: "On-page content optimization." },
        { name: "Semrush", domain: "semrush.com", status: "explored", note: "SEO and competitive research suite." },
      ],
    },
    {
      id: "marketing-automation",
      title: "Marketing automation",
      description: "Lifecycle email and campaign automation platforms.",
      items: [
        { name: "ActiveCampaign", domain: "activecampaign.com", status: "explored", note: "Email and CRM automation." },
        { name: "Customer.io", domain: "customer.io", status: "explored", note: "Behavioral messaging for product-led teams." },
        { name: "HubSpot", domain: "hubspot.com", status: "explored", note: "Marketing automation alongside CRM." },
      ],
    },
    {
      id: "ai-gtm-assistants",
      title: "AI sales assistants and GTM intelligence",
      description: "Assistants, notetakers, and revenue intelligence copilots.",
      items: [
        { name: "Mutiny", domain: "mutinyhq.com", status: "explored", note: "Web personalization for B2B accounts." },
        { name: "Ergo", domain: "ergo.ai", status: "explored", note: "AI assistant for sales and GTM workflows." },
        { name: "GTM Buddy", domain: "gtmbuddy.ai", status: "explored", note: "Enablement and GTM knowledge assistant." },
        { name: "Granola", domain: "granola.ai", status: "explored", note: "AI meeting notes for conversations." },
        { name: "Claude", domain: "anthropic.com", status: "used", note: "General reasoning and drafting assistant." },
        { name: "HockeyStack", domain: "hockeystack.com", status: "explored", note: "GTM analytics and revenue attribution." },
        { name: "Nooks", domain: "nooks.ai", status: "explored", note: "Live sales intelligence on the floor." },
      ],
    },
    {
      id: "deal-room",
      title: "Deal room",
      description: "Buyer-facing proposal and mutual-action workspaces.",
      items: [
        { name: "Qwilr", domain: "qwilr.com", status: "explored", note: "Interactive proposals and quotes." },
        { name: "Aligned", domain: "aligned.co", status: "explored", note: "Digital sales rooms for deals." },
        { name: "trumpet", domain: "trumpet.app", status: "explored", note: "Buyer engagement rooms for sales." },
      ],
    },
    {
      id: "dev-automation-gtm",
      title: "Development and automation",
      description: "Agentic coding and workflow automation for GTM systems work.",
      items: [
        { name: "Claude Code", domain: "anthropic.com", status: "used", note: "Day-to-day agentic coding." },
        { name: "n8n", domain: "n8n.io", status: "used", note: "Used for orchestration experiments; no public project yet." },
        { name: "Codex", domain: "openai.com", status: "used", note: "Coding agents and reviews." },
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
      loomId: "revenueroles-pipeline",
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
        src: "/images/projects/job-intelligence/pipeline.webp",
        alt: "Daily leads automation sheet with job title, organization, source, verification, and fit score",
      },
      {
        src: "/images/projects/revenueroles/repository.webp",
        alt: "GitHub repository ayushrai-hub/RevenueRoles, with apps, the AI pipeline, and production deploys",
      },
      {
        src: "/images/ssdd/job-table.webp",
        alt: "RevenueRoles job table with relevance, score, role family, and work-mode columns",
      },
    ],
    walkthroughs: [
      {
        loomId: "job-intelligence-pipeline",
        href: "/work/job-intelligence-pipeline",
        linkLabel: "Case study",
      },
      {
        loomId: "revenueroles-pipeline",
        href: "/work/revenueroles",
        linkLabel: "Case study",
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
      id: "revenueroles-pipeline",
      title: "Building Unified GTM Job Data Pipelines",
      description:
        "How RevenueRoles discovers, normalizes, classifies, verifies, and deduplicates job postings before they reach the public listing.",
      url: "https://www.loom.com/share/f06ae556258f44cf93edadb950635628",
      thumbnail: "/images/work/loom-revenueroles-pipeline.gif",
      enhancedThumbnail: "/images/work/loom-revenueroles-pipeline.gif",
    },
    {
      id: "job-intelligence-pipeline",
      title: "Job Intelligence Pipeline for GTM Prospecting",
      description:
        "How the job intelligence pipeline collects postings, qualifies them against an ICP, enriches companies, and prioritizes decision-makers.",
      url: "https://www.loom.com/share/2aa079d420e34d0cafd620f0c7a9f024",
      thumbnail: "/images/work/loom-job-intelligence.gif",
      enhancedThumbnail: "/images/work/loom-job-intelligence.gif",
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
          "GTM and revenue data: account scoring, lead qualification, job intelligence, and approval-gated research. The public systems are RevenueRoles, GTM-Strato, the Revenue Intelligence Engine, AIworks leads, and the Relationship Intelligence Engine. The job intelligence and lead-generation pipeline is a separate operating workflow, with its own case study.",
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
