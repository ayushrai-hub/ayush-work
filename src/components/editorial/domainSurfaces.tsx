/**
 * Domain tint bands: one readable surface per section, colored for the subject.
 *
 * The dotted canvas stays the page. A band is an opaque Layer-2 fill (neutral,
 * warm, green, blue, rose, violet, slate, amber) so headings, prose, tables,
 * and labs share a surface. Tone is chosen from the section id inside a domain
 * map, not from a single global wash.
 *
 * Connects to:
 * - tokens.css (`--surface-*`, `--border-*`); unlayered `.tint-band*` in index.css
 * - NotebookSection, local POW Section helpers, DomainCardGrid, DomainWorkflowExplorer
 * - POW pages, DomainPage, PowIndexPage
 */
/* eslint-disable react-refresh/only-export-components -- co-exports domain tone lookup helpers beside the provider */
import { createContext, useContext, type ReactNode } from "react";

/** Semantic surface tones. Class names are complete literals so Tailwind keeps them. */
export const SURFACE_TONES = [
  "neutral",
  "warm",
  "green",
  "blue",
  "rose",
  "violet",
  "slate",
  "amber",
] as const;

/** One tint from the surface scale. */
export type SurfaceTone = (typeof SURFACE_TONES)[number];

/** Professional domains that receive a section tone map. */
export const DOMAIN_KEYS = [
  "fde",
  "product",
  "devops",
  "cloud",
  "benchmark",
  "agents",
  "revops",
  "research",
  "founding",
  "ml",
  "data",
  "dossier",
  "index",
] as const;

/** Key into the section tone maps. */
export type DomainKey = (typeof DOMAIN_KEYS)[number];

/** Full class string per tone. Dynamic `tint-band--${tone}` would be purged. */
const TONE_CLASS: Record<SurfaceTone, string> = {
  neutral: "tint-band tint-band--neutral",
  warm: "tint-band tint-band--warm",
  green: "tint-band tint-band--green",
  blue: "tint-band tint-band--blue",
  rose: "tint-band tint-band--rose",
  violet: "tint-band tint-band--violet",
  slate: "tint-band tint-band--slate",
  amber: "tint-band tint-band--amber",
};

/** Hero fill for each domain. */
const HERO: Record<DomainKey, SurfaceTone> = {
  fde: "blue",
  product: "neutral",
  devops: "slate",
  cloud: "blue",
  benchmark: "violet",
  agents: "violet",
  revops: "green",
  research: "neutral",
  founding: "warm",
  ml: "blue",
  data: "green",
  dossier: "neutral",
  index: "warm",
};

/**
 * Section id → tone. Ids collide across domains (`thesis`, `architecture`),
 * so the lookup is always domain-scoped.
 */
const SECTIONS: Record<DomainKey, Record<string, SurfaceTone>> = {
  fde: {
    "fde-tech-skills": "slate",
    "fde-soft-skills": "blue",
    "fde-projects-table": "blue",
    "fde-project-details": "neutral",
    "fde-experience": "warm",
    "fde-relay": "green",
    thesis: "blue",
    problem: "rose",
    solution: "green",
    preview: "neutral",
    architecture: "slate",
    decisions: "amber",
    failures: "rose",
    deployment: "blue",
    roadmap: "warm",
    related: "neutral",
    close: "green",
    "core-capabilities": "blue",
    "domain-workflow": "slate",
    "universe-nav": "neutral",
  },
  product: {
    framework: "blue",
    "case-study": "neutral",
    discovery: "warm",
    journey: "blue",
    prioritize: "amber",
    prd: "neutral",
    metrics: "green",
    experiment: "violet",
    analytics: "slate",
    engineering: "blue",
    roadmap: "warm",
    learnings: "rose",
    "other-work": "neutral",
    close: "green",
    "core-capabilities": "neutral",
    "domain-workflow": "blue",
    "universe-nav": "warm",
  },
  devops: {
    principles: "amber",
    "control-room": "slate",
    pipeline: "blue",
    actions: "blue",
    artifacts: "slate",
    containers: "slate",
    strategies: "blue",
    gates: "green",
    evidence: "neutral",
    limits: "rose",
    "core-capabilities": "slate",
    "domain-workflow": "blue",
    "universe-nav": "neutral",
  },
  cloud: {
    "cloud-operations-lab": "blue",
    deployments: "slate",
    "infrastructure-as-code": "slate",
    containers: "blue",
    networking: "slate",
    cicd: "blue",
    observability: "green",
    security: "rose",
    cost: "amber",
    scaling: "blue",
    "case-studies": "neutral",
    decisions: "amber",
    troubleshooting: "rose",
    roadmap: "warm",
    "core-capabilities": "blue",
    "domain-workflow": "slate",
    "universe-nav": "neutral",
  },
  benchmark: {
    thesis: "violet",
    lifecycle: "blue",
    specification: "slate",
    dataset: "neutral",
    playground: "violet",
    scoring: "slate",
    results: "green",
    reliability: "amber",
    provenance: "rose",
    "core-capabilities": "violet",
    "domain-workflow": "slate",
    "universe-nav": "neutral",
  },
  agents: {
    thesis: "violet",
    workbench: "blue",
    trace: "slate",
    tools: "blue",
    state: "slate",
    architecture: "violet",
    decisions: "amber",
    failures: "rose",
    approval: "amber",
    evaluation: "violet",
    observability: "green",
    security: "rose",
    roadmap: "warm",
    related: "neutral",
    closing: "green",
    "domain-stats": "slate",
    "domain-journey": "violet",
    "domain-skills": "blue",
    "domain-benchmarks": "slate",
    "domain-solutions": "neutral",
    "domain-walkthrough": "violet",
    "domain-agent-access": "slate",
    "domain-evidence": "warm",
    "domain-prose": "neutral",
    "core-capabilities": "violet",
    "domain-workflow": "blue",
    "universe-nav": "neutral",
  },
  revops: {
    thesis: "green",
    workbench: "blue",
    ingestion: "slate",
    dedupe: "slate",
    enrichment: "green",
    scoring: "amber",
    routing: "blue",
    crm: "green",
    workflow: "blue",
    failures: "rose",
    analytics: "green",
    funnel: "amber",
    architecture: "blue",
    contracts: "slate",
    decisions: "amber",
    testing: "slate",
    governance: "rose",
    "case-study": "neutral",
    related: "neutral",
    roadmap: "warm",
    close: "green",
    "core-capabilities": "green",
    "domain-workflow": "blue",
    "universe-nav": "warm",
  },
  research: {
    philosophy: "violet",
    specification: "slate",
    dataset: "neutral",
    method: "violet",
    evaluation: "blue",
    results: "green",
    failures: "rose",
    preference: "amber",
    reproducibility: "slate",
    literature: "neutral",
    engineering: "blue",
    architecture: "violet",
    decisions: "amber",
    roadmap: "warm",
    projects: "neutral",
    "core-capabilities": "violet",
    "domain-workflow": "slate",
    "universe-nav": "neutral",
  },
  founding: {
    "founding-means": "warm",
    buildlog: "blue",
    "case-studies": "neutral",
    decisions: "amber",
    timeline: "warm",
    production: "rose",
    constraints: "slate",
    testing: "slate",
    ai: "violet",
    stack: "blue",
    loop: "green",
    principles: "amber",
    next: "warm",
    "core-capabilities": "warm",
    "domain-workflow": "blue",
    "universe-nav": "neutral",
  },
  ml: {
    problem: "blue",
    data: "slate",
    features: "violet",
    training: "blue",
    experiments: "violet",
    evaluation: "green",
    registry: "slate",
    inference: "blue",
    performance: "slate",
    monitoring: "green",
    retraining: "amber",
    architecture: "violet",
    failures: "rose",
    testing: "slate",
    "case-studies": "neutral",
    tradeoffs: "amber",
    roadmap: "warm",
    "core-capabilities": "blue",
    "domain-workflow": "violet",
    "universe-nav": "neutral",
  },
  data: {
    philosophy: "green",
    projects: "neutral",
    question: "green",
    inspect: "slate",
    quality: "amber",
    eda: "blue",
    inference: "violet",
    features: "blue",
    models: "slate",
    errors: "rose",
    pricing: "amber",
    series: "blue",
    experiment: "violet",
    explain: "neutral",
    manifest: "slate",
    "core-capabilities": "green",
    "domain-workflow": "blue",
    "universe-nav": "neutral",
  },
  dossier: {
    "domain-stats": "slate",
    "domain-journey": "neutral",
    "domain-skills": "blue",
    "domain-benchmarks": "slate",
    "domain-solutions": "warm",
    "domain-walkthrough": "neutral",
    "domain-agent-access": "slate",
    "domain-evidence": "warm",
    "domain-prose": "neutral",
  },
  index: {
    catalog: "slate",
  },
};

const DomainToneContext = createContext<DomainKey | null>(null);

/** Map an engineering-domain id onto a tone map. Unknown ids use the dossier map. */
export function asDomainKey(id: string): DomainKey {
  return (DOMAIN_KEYS as readonly string[]).includes(id) ? (id as DomainKey) : "dossier";
}

/** Tone for a section. Unknown ids stay neutral so a new section is still readable. */
export function toneFor(domain: DomainKey | null | undefined, id: string): SurfaceTone {
  if (!domain) return "neutral";
  return SECTIONS[domain][id] ?? "neutral";
}

/** Hero tone for a domain. */
export function heroTone(domain: DomainKey): SurfaceTone {
  return HERO[domain];
}

/** Band classes for a known tone. */
export function toneBandClass(tone: SurfaceTone, extra = ""): string {
  return [TONE_CLASS[tone], "scroll-mt-28", extra].filter(Boolean).join(" ");
}

/** Band classes for a domain section. */
export function bandClass(domain: DomainKey, id: string, extra = ""): string {
  return toneBandClass(toneFor(domain, id), extra);
}

/** Hero band. No top margin, so it sits under the chrome. */
export function heroBandClass(domain: DomainKey, extra = ""): string {
  return [TONE_CLASS[heroTone(domain)], "tint-band--hero", extra].filter(Boolean).join(" ");
}

/** Provides the active domain to nested NotebookSection and lab blocks. */
export function DomainCanvas({
  domain,
  children,
}: {
  domain: DomainKey;
  children: ReactNode;
}) {
  return <DomainToneContext.Provider value={domain}>{children}</DomainToneContext.Provider>;
}

/** Band class for the current domain and a section id. Neutral when no provider is mounted. */
export function useBandClass(id: string, extra = ""): string {
  const domain = useContext(DomainToneContext);
  return bandClass(domain ?? "dossier", id, extra);
}
