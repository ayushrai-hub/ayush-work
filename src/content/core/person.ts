/**
 * Public identity of Ayush Rai: name, contact email and phone, role lines, canonical URL, resume links and profile URLs.
 *
 * A single `person` object. Other content modules interpolate it (for example
 * policies.ts uses the email and reply time), and `siteUrl` is the canonical
 * origin used to build absolute URLs.
 *
 * Connects to:
 * - Pages: HomePage, AboutPage, ContactPage, ResumePage, WritingPage,
 *   ProductDetailPage, DomainPage; components SiteFooter and PageSEO;
 *   src/lib/seo.ts and src/lib/canonical.ts (JSON-LD, canonical URLs).
 * - Agent surfaces: Markdown twins and llms.txt (src/lib/agent/markdown.ts),
 *   API records' `htmlUrl` (projectsQuery.ts), OpenAPI document, MCP server
 *   card, API catalog, API error bodies and developer docs.
 * - Uses `Person` from types.ts.
 */
import type { Person } from "./types";

/**
 * The site owner's public identity record.
 *
 * `phone`, `phoneDisplay`, and `whatsappUrl` are published on purpose. They are the only
 * phone number allowed in public output; src/__tests__/publicOutput.test.ts fails on any other.
 */
export const person: Person = {
  name: "Ayush Rai",
  shortName: "Ayush",
  location: "Remote",
  email: "ayushrai0211@gmail.com",
  phone: "+917440567944",
  phoneDisplay: "+91 7440567944",
  whatsappUrl: "https://wa.me/917440567944",
  responseTime: "<24 hrs",
  roleTitle: "GTM × Revenue Systems × Agentic AI",
  tagline:
    "I build intelligent GTM systems for research, qualification, and outbound. The model proposes. The software decides what is allowed to stick.",
  positioning:
    "I'm Ayush Rai, a GTM engineer. I turn fragmented account data, research, and repetitive revenue workflows into systems a team can run and audit. Software development and AI evaluation sit underneath that work. The public systems are RevenueRoles, GTM-Strato, the Revenue Intelligence Engine, AIworks leads, and the Relationship Intelligence Engine. The job intelligence and lead-generation pipeline is a separate operating workflow, documented on this site. Open to global remote roles.",
  footerLine:
    "GTM engineer. Revenue systems, agentic automation, and software for businesses.",
  siteUrl: "https://www.ayushrai.site",
  // Canonical role-specific resumes. An older Drive PDF is no longer linked.
  resumeUrl: "https://life.ayushrai.site/resume",
  resumeDownloadUrl: "https://life.ayushrai.site/resume",
  portrait: "/ayush-portrait.jpg",
  deepDive: {
    label: "MyLifeOS",
    url: "https://life.ayushrai.site/",
    description:
      "Longer archive with role-specific resumes, conference notes, and the life context behind this site. Canonical resumes: https://life.ayushrai.site/resume.",
  },
  primaryProfiles: {
    github: "https://github.com/ayushrai-hub",
    linkedin: "https://www.linkedin.com/in/ayushrai02/",
    orcid: "https://orcid.org/0009-0005-7341-7856",
    huggingface: "https://huggingface.co/ayushrai02",
    medium: "https://medium.com/@ayushrai0211",
    cal: "https://calendly.com/ayushrai0211",
  },
  // Authoritative / identity URLs only, not every social profile
  sameAs: [
    "https://github.com/ayushrai-hub",
    "https://www.linkedin.com/in/ayushrai02/",
    "https://orcid.org/0009-0005-7341-7856",
    "https://huggingface.co/ayushrai02",
    "https://medium.com/@ayushrai0211",
    "https://x.com/AyushRai0211",
  ],
};
