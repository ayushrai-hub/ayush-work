/**
 * Iha by Himani — client art-studio marketing site.
 */
import type { WorkflowDocument } from "../types";

const REPO = "https://github.com/ayushrai-hub/IHA-art-studio";

/** Studio work → gallery UI → motion → contact/email → live site. */
export const ihaByHimaniWorkflow: WorkflowDocument = {
  id: "iha-by-himani",
  title: "Iha by Himani system workflow",
  subtitle:
    "Client art-studio marketing site: gallery, services, motion, and email-integrated contact. Inquiry uplift metrics are not claimed without a verified baseline.",
  productSlug: "iha-by-himani",
  githubUrl: REPO,
  liveUrl: "https://www.ihabyhimani.com/",
  positions: {
    art: { x: 0, y: 120 },
    app: { x: 280, y: 120 },
    gallery: { x: 560, y: 40 },
    motion: { x: 560, y: 200 },
    contact: { x: 840, y: 120 },
    live: { x: 1120, y: 120 },
  },
  nodes: [
    {
      id: "art",
      kind: "source",
      label: "Studio artwork and services",
      shortLabel: "Art & services",
      purpose: "Client-provided work, service descriptions, and studio identity.",
      inputs: ["Artwork assets", "Service copy"],
      outputs: ["Gallery and services content"],
      implementation: ["Client content handoff"],
      githubPaths: [],
    },
    {
      id: "app",
      kind: "process",
      label: "React + TypeScript app",
      shortLabel: "React app",
      purpose: "Mobile-first marketing site shell with CSS Modules.",
      inputs: ["Content model"],
      outputs: ["Rendered pages"],
      implementation: ["React", "TypeScript", "CSS Modules"],
      githubPaths: [],
    },
    {
      id: "gallery",
      kind: "process",
      label: "Portfolio gallery",
      shortLabel: "Gallery",
      purpose: "Image-forward gallery so the work stays primary.",
      inputs: ["Artwork assets"],
      outputs: ["Gallery views"],
      implementation: ["Responsive gallery layout"],
      githubPaths: [],
    },
    {
      id: "motion",
      kind: "process",
      label: "Framer Motion",
      shortLabel: "Motion",
      purpose: "Restrained motion that respects performance on image-heavy pages.",
      inputs: ["UI screens"],
      outputs: ["Animated transitions"],
      implementation: ["Framer Motion"],
      githubPaths: [],
    },
    {
      id: "contact",
      kind: "output",
      label: "Email-integrated contact",
      shortLabel: "Contact",
      purpose: "Clear inquiry path with email-integrated contact form.",
      inputs: ["Visitor inquiry fields"],
      outputs: ["Email notifications / inquiries"],
      implementation: ["Contact form with email integration"],
      githubPaths: [],
    },
    {
      id: "live",
      kind: "output",
      label: "Live studio site",
      shortLabel: "ihabyhimani.com",
      purpose: "Public marketing site for the art studio.",
      inputs: ["App + gallery + contact"],
      outputs: ["Public web presence"],
      implementation: ["Deployed client site"],
      githubPaths: [],
      note: "Previous '300% inquiry' style metrics are withheld pending baseline data.",
    },
  ],
  edges: [
    { id: "e1", source: "art", target: "app", animated: true },
    { id: "e2", source: "app", target: "gallery", animated: true },
    { id: "e3", source: "app", target: "motion", animated: true },
    { id: "e4", source: "gallery", target: "contact", animated: true },
    { id: "e5", source: "motion", target: "contact", animated: true },
    { id: "e6", source: "contact", target: "live", animated: true },
  ],
};
