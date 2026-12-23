/**
 * Paid roles, internships and titled programs.
 *
 * `experience` is a flat list in display order (not strictly chronological).
 * Each role has a narrative for /about, bullet
 * highlights for /resume, and technologies used as search tags. Ended roles
 * keep `current: false` and a concrete `end` month.
 *
 * Connects to:
 * - AboutPage, ResumePage and DomainPage (the /experience dossier and others).
 * - AI Engineering experience page (`/ai-engineering/experience`) via aiEngExperience.
 * - Markdown twins /about.md and /resume.md; search items of type
 *   "experience" linking to /about#slug.
 * - Slugs are cited by timeline.ts, notes.ts and capabilities.ts.
 * - Uses `Experience` from types.ts.
 */
import type { Experience } from "../core/types";

/** All roles, in display order. */
export const experience: Experience[] = [
  {
    slug: "caudal-snorkel",
    title: "AI Evaluation Engineer & Senior Reviewer",
    organization: "Caudal AI / Snorkel AI Projects",
    location: "Remote",
    start: "2026-01",
    end: "present",
    type: "contract",
    current: true,
    narrative:
      "AI evaluation and training programs across coding, reasoning, LLM evaluation, and structured data-quality workflows. Senior reviewer work on contributor submissions, ambiguous cases, and calibration. Contract / program work through Caudal AI on Snorkel-related projects — not direct Snorkel employment.",
    highlights: [
      "1,500+ evaluation and training tasks delivered and reviewed across stacks",
      "Senior reviewer and leadership responsibilities on ambiguous evaluation cases",
      "Task specs, evaluation criteria, preference judgments, and dataset validation",
      "Reviewer calibration and recurring error-pattern analysis",
    ],
    technologies: [
      "Python",
      "LLM evaluation",
      "RLHF",
      "Preference ranking",
      "Dataset quality",
      "Quality control",
    ],
  },
  {
    slug: "wootzapp-benchmark",
    title: "Benchmark Engineer & RL Infrastructure Engineer",
    organization: "WootzApp",
    location: "Remote",
    start: "2026-01",
    end: "2026-04",
    type: "full-time",
    current: false,
    narrative:
      "Benchmarking and evaluation infrastructure for Slack-based reinforcement learning workflows. Controlled browser-based environments to assess agent behavior and end-to-end task completion, including security-conscious evaluation considerations.",
    highlights: [
      "Browser-based RL benchmarking and evaluation workflows",
      "Task specifications, execution environments, and structured assessment",
      "Agent evaluation and RL data infrastructure contributions",
      "Security-conscious evaluation workflows (OWASP-related considerations)",
    ],
    technologies: [
      "Benchmark engineering",
      "Agent evaluation",
      "Browser automation",
      "RL infrastructure",
      "Task validation",
      "Security",
    ],
  },
  {
    slug: "outlier-genai",
    title: "Generative AI Engineer",
    organization: "Outlier AI",
    location: "Remote",
    start: "2025-08",
    end: "2025-12",
    type: "contract",
    current: false,
    narrative:
      "Contract LLM training and evaluation across coding, reasoning, and AI-assistance workflows. RLHF and SFT execution, senior review, and structured criteria. Frontier labs are not the employer.",
    highlights: [
      "5,000+ LLM training and evaluation tasks completed and reviewed",
      "RLHF and SFT workflows in Python and JavaScript/TypeScript",
      "Senior reviewer and team-lead responsibilities",
      "Evaluation for correctness, reasoning, instruction adherence, and failure modes",
    ],
    technologies: [
      "Python",
      "JavaScript",
      "TypeScript",
      "LLMs",
      "RLHF",
      "SFT",
      "Prompt engineering",
    ],
  },
  {
    slug: "focdot-sde-ai",
    title: "AI Engineer",
    organization: "FoCDoT Technologies Pvt. Ltd",
    location: "Bhopal, India",
    start: "2023-04",
    end: "2025-09",
    type: "full-time",
    current: false,
    narrative:
      "Built AI systems while owning LLM evaluation, RLHF data, benchmark, and quality workflows for client programs. Turing-related volumes refer to client program work, not direct Turing employment.",
    highlights: [
      "Production-oriented AI engineering and evaluation ownership",
      "2,000+ tasks and dataset units on Turing-related client programs",
      "Evaluation rubrics, task specifications, and reference solutions",
      "Quality-control processes and evaluation standards",
      "Python and FastAPI services connecting models, Postgres, and external APIs for research, extraction, enrichment, and verification",
      "Multi-step agent workflows with tool calls, conditional routing, retrieval, and fallback handling",
    ],
    technologies: [
      "Python",
      "FastAPI",
      "PostgreSQL",
      "REST APIs",
      "RLHF",
      "Machine Learning",
      "LLM evaluation",
      "Benchmark development",
      "Quality engineering",
    ],
  },
  {
    slug: "uipath-champion",
    title: "Student Developer Champion",
    organization: "UiPath",
    location: "Remote",
    start: "2022-07",
    end: "2023-07",
    type: "leadership",
    current: false,
    narrative:
      "Student Developer Champion for RPA and automation. Workshops, mentoring, and community events. The useful part was teaching the tool without turning the room into a sales pitch.",
    highlights: [
      "Community workshops on automation / RPA",
      "Mentoring students exploring UiPath",
      "Hackathons and educational content",
    ],
    technologies: ["UiPath", "RPA", "Community management", "Workshop delivery"],
    link: "https://drive.google.com/file/d/1Nx4TJZIvOUrA12zj0JuXeZGHhDgBDCPp/view?usp=sharing",
  },
  {
    slug: "salesforce-virtual",
    title: "Virtual Intern",
    organization: "Salesforce",
    location: "Remote",
    start: "2022-10",
    end: "2022-12",
    type: "internship",
    current: false,
    narrative:
      "Virtual internship on CRM concepts and Salesforce platform fundamentals. Coursework, platform orientation, and certification practice.",
    highlights: [
      "CRM and cloud project coursework",
      "Salesforce platform fundamentals",
      "Certification-oriented practice",
    ],
    technologies: ["Salesforce", "CRM", "Cloud", "Apex"],
    link: "https://drive.google.com/file/d/1WQIAEc7387yi-bh6Eq4LqtCZd4RnGqR7/view?usp=sharing",
  },
];
