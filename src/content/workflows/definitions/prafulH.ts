/**
 * Praful H. — client professional portfolio (credibility-first).
 */
import type { WorkflowDocument } from "../types";

const REPO = "https://github.com/ayushrai-hub/client-portfolio-praful";

/** Leadership content → Next.js portfolio → contact → Netlify. */
export const prafulHWorkflow: WorkflowDocument = {
  id: "praful-h",
  title: "Praful H. system workflow",
  subtitle:
    "Credibility-first professional portfolio for a UK-based technology leader. Stack claims stay limited to what the marketing site actually runs.",
  productSlug: "praful-h",
  githubUrl: REPO,
  liveUrl: "https://praful-h.netlify.app/",
  positions: {
    content: { x: 0, y: 120 },
    structure: { x: 280, y: 120 },
    app: { x: 560, y: 120 },
    contact: { x: 840, y: 40 },
    seo: { x: 840, y: 200 },
    live: { x: 1120, y: 120 },
  },
  nodes: [
    {
      id: "content",
      kind: "source",
      label: "Leadership narrative",
      shortLabel: "Narrative",
      purpose: "Experience, leadership story, and evidence the client wants public.",
      inputs: ["Career timeline", "Leadership copy"],
      outputs: ["Structured portfolio content"],
      implementation: ["Client narrative and evidence framing"],
      githubPaths: [],
    },
    {
      id: "structure",
      kind: "process",
      label: "Content structure and hierarchy",
      shortLabel: "Structure",
      purpose: "Typography- and hierarchy-led IA for enterprise credibility.",
      inputs: ["Portfolio content"],
      outputs: ["Sectioned page model"],
      implementation: ["Restrained visual system", "Timeline of work"],
      githubPaths: [],
    },
    {
      id: "app",
      kind: "process",
      label: "React / Next.js portfolio",
      shortLabel: "Next.js",
      purpose: "TypeScript portfolio implementation aligned with published stack.",
      inputs: ["Sectioned page model"],
      outputs: ["Rendered portfolio pages"],
      implementation: ["React", "TypeScript", "Next.js"],
      githubPaths: [],
      note: "Older marketing lists (TensorFlow, Kubernetes, etc.) are not treated as site runtime.",
    },
    {
      id: "contact",
      kind: "output",
      label: "Contact flows",
      shortLabel: "Contact",
      purpose: "Visitor contact path for professional inquiries.",
      inputs: ["Contact form fields"],
      outputs: ["Inquiry handoff"],
      implementation: ["Contact flows on the portfolio"],
      githubPaths: [],
    },
    {
      id: "seo",
      kind: "process",
      label: "Performance and SEO basics",
      shortLabel: "SEO",
      purpose: "Performance and SEO focus for a credibility-first professional site.",
      inputs: ["Rendered pages"],
      outputs: ["Discoverable static/SSR pages"],
      implementation: ["Performance and SEO-oriented build"],
      githubPaths: [],
    },
    {
      id: "live",
      kind: "output",
      label: "Netlify deployment",
      shortLabel: "Live site",
      purpose: "Public professional site at praful-h.netlify.app.",
      inputs: ["App + contact + SEO"],
      outputs: ["Public portfolio"],
      implementation: ["Netlify hosting"],
      githubPaths: [],
      note: "Client outcomes beyond launch are theirs to describe.",
    },
  ],
  edges: [
    { id: "e1", source: "content", target: "structure", animated: true },
    { id: "e2", source: "structure", target: "app", animated: true },
    { id: "e3", source: "app", target: "contact", animated: true },
    { id: "e4", source: "app", target: "seo", animated: true },
    { id: "e5", source: "contact", target: "live", animated: true },
    { id: "e6", source: "seo", target: "live", animated: true },
  ],
};
