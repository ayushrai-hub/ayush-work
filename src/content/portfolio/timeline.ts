/**
 * Chronological spine of education, roles, projects, products, leadership, recognition and life markers.
 *
 * A flat list; consumers sort it newest first by `date` string, so array
 * order does not matter. `relatedSlug` points into other modules (education,
 * experience, work, leadership, recognition, research) and TimelinePage turns
 * it into a link based on `kind`.
 *
 * Connects to:
 * - TimelinePage.
 * - Markdown twin /timeline.md. Not indexed for search.
 * - Uses `TimelineEntry` from types.ts.
 */
import type { TimelineEntry } from "../core/types";

/**
 * Chronological spine 2019–2026. Prefer cautious summaries. For "project"
 * and "product" entries, `relatedSlug` must be a work.ts slug because it is
 * linked as /work/:slug.
 */
export const timeline: TimelineEntry[] = [
  {
    id: "2019-hsc",
    date: "2019",
    endDate: "2020",
    kind: "education",
    title: "Higher Secondary (PCM)",
    summary: "Mission English Higher Secondary School, Seoni.",
    relatedSlug: "mission-higher-secondary",
  },
  {
    id: "2020-btech-start",
    date: "2020-09",
    endDate: "2024-07",
    kind: "education",
    title: "B.Tech CSE, LNCTS Bhopal",
    summary: "Computer Science Engineering; graduated 2024.",
    relatedSlug: "lncts-btech-cse",
  },
  {
    id: "2020-gcp",
    date: "2020",
    kind: "recognition",
    title: "Google Cloud training path",
    summary: "30 Days of Google Cloud program (certificate on file).",
    relatedSlug: "google-cloud-30-days",
  },
  {
    id: "2021-aws-ml",
    date: "2021-04",
    kind: "recognition",
    title: "AWS Introduction to Machine Learning",
    summary: "Foundational ML course completion.",
    relatedSlug: "aws-intro-ml",
  },
  {
    id: "2022-mun",
    date: "2022-03",
    endDate: "2022-09",
    kind: "leadership",
    title: "MUN core organizing, LNCT",
    summary: "Conference operations and outreach.",
    relatedSlug: "mun-lnct",
  },
  {
    id: "2022-uipath",
    date: "2022-07",
    endDate: "2023-07",
    kind: "role",
    title: "UiPath Student Developer Champion",
    summary: "Workshops, mentoring, and RPA community work.",
    relatedSlug: "uipath-champion",
  },
  {
    id: "2022-bachpan",
    date: "2022-06",
    endDate: "2023-01",
    kind: "leadership",
    title: "BachpanShala / We Care tutoring",
    summary: "Education support for children, grounded volunteering.",
    relatedSlug: "bachpanshala",
  },
  {
    id: "2022-salesforce",
    date: "2022-10",
    endDate: "2022-12",
    kind: "role",
    title: "Salesforce virtual internship",
    summary: "CRM / platform fundamentals and projects.",
    relatedSlug: "salesforce-virtual",
  },
  {
    id: "2023-iha",
    date: "2023-01",
    endDate: "2023-02",
    kind: "project",
    title: "Iha by Himani client site",
    summary: "Art studio marketing site shipped.",
    relatedSlug: "iha-by-himani",
  },
  {
    id: "2023-cisco",
    date: "2023-07",
    kind: "recognition",
    title: "Cisco CyberOps Associate",
    summary: "Networking Academy cybersecurity operations cert.",
    relatedSlug: "cisco-cyberops-associate",
  },
  {
    id: "2023-legal-nlp",
    date: "2023-08",
    endDate: "2023-12",
    kind: "project",
    title: "Legal NLP investigation",
    summary: "Exploratory NLP for contracts, not a publication.",
    relatedSlug: "legal-nlp-contracts",
  },
  {
    id: "2023-focdot",
    date: "2023-04",
    endDate: "2025-09",
    kind: "role",
    title: "AI Engineer at FoCDoT",
    summary:
      "AI systems plus LLM evaluation, RLHF data, benchmark, and quality workflows for client programs.",
    relatedSlug: "focdot-sde-ai",
  },
  {
    id: "2024-products",
    date: "2024",
    endDate: "present",
    kind: "product",
    title: "Open Framework + AyushMushrooms MVPs",
    summary: "Civil society DPI concept and agrotech brand site.",
    relatedSlug: "the-open-framework",
  },
  {
    id: "2024-selected-projects",
    date: "2024",
    endDate: "present",
    kind: "project",
    title: "Shiksha-Mitra, Expert-O, Overlay Text Box",
    summary: "Education platform, studio site, and Chrome extension.",
  },
  {
    id: "2024-praful",
    date: "2024",
    kind: "project",
    title: "Praful H. professional site",
    summary: "Client portfolio for a UK-based technology leader.",
    relatedSlug: "praful-h",
  },
  {
    id: "2024-grad",
    date: "2024-07",
    kind: "education",
    title: "B.Tech graduation",
    summary: "Completed CSE at LNCTS Bhopal.",
    relatedSlug: "lncts-btech-cse",
  },
  {
    id: "2025-outlier",
    date: "2025-08",
    endDate: "2025-12",
    kind: "role",
    title: "Generative AI Engineer (contract), Outlier AI",
    summary: "LLM training and evaluation, RLHF/SFT, senior review.",
    relatedSlug: "outlier-genai",
  },
  {
    id: "2026-wootzapp",
    date: "2026-01",
    endDate: "2026-04",
    kind: "role",
    title: "Benchmark & RL Infrastructure Engineer, WootzApp",
    summary:
      "Browser-based RL benchmarking, agent evaluation, and security-conscious validation.",
    relatedSlug: "wootzapp-benchmark",
  },
  {
    id: "2026-caudal",
    date: "2026-01",
    endDate: "present",
    kind: "role",
    title: "AI Evaluation Engineer & Senior Reviewer, Caudal / Snorkel projects",
    summary:
      "1,500+ evaluation and training tasks; senior review and calibration. Contract via Caudal AI.",
    relatedSlug: "caudal-snorkel",
  },
  {
    id: "2026-content-layer",
    date: "2026-08",
    kind: "life",
    title: "Structured content layer for digital home",
    summary:
      "Portfolio content moved into typed modules as a single source of truth.",
  },
  {
    id: "2026-revenueroles",
    date: "2026-07",
    endDate: "present",
    kind: "product",
    title: "RevenueRoles, technical revenue job discovery",
    summary:
      "Multi-source ATS ingestion and work-based classification for GTM, RevOps, and FDE roles.",
    relatedSlug: "revenueroles",
  },
  {
    id: "2026-devcon-8",
    date: "2026-11",
    endDate: "2026-11",
    kind: "life",
    title: "Devcon 8, Mumbai",
    summary:
      "Attended Devcon 8, the Ethereum developer conference, at Jio World Centre. Session notes stay on https://life.ayushrai.site/sites/conferences/devcon-8.",
  },
  {
    id: "2026-job-intelligence",
    date: "2026-12",
    endDate: "present",
    kind: "project",
    title: "Job intelligence and lead-generation pipeline",
    summary:
      "Operating prospecting workflow: company and decision-maker records, separate from RevenueRoles.",
    relatedSlug: "job-intelligence-pipeline",
  },
  {
    id: "2026-gtm-systems",
    date: "2026-11",
    endDate: "present",
    kind: "project",
    title: "GTM-Strato, AIworks Lead Pipeline & Revenue Intelligence systems",
    summary:
      "Fact-grounded ICP discovery, zero-dependency lead verification, and human-gated GTM scoring engines.",
    relatedSlug: "gtm-strato",
  },
];
