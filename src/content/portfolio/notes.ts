/**
 * Short notes under /notes/:slug, grounded in product and AI evaluation work.
 *
 * A flat list. Each note has a plain-text body and optional `relatedSlugs`
 * pointing at work, product or experience records.
 *
 * Connects to:
 * - NotesPage and NoteDetailPage.
 * - Markdown twins /notes.md and /notes/:slug.md; search items of type
 *   "note"; sitemap and prerender routes in src/lib/publicRoutes.ts.
 * - Uses `Note` from types.ts.
 */
import type { Note } from "../core/types";

/**
 * Short seed notes grounded in real product / AI work.
 */
export const notes: Note[] = [
  {
    slug: "dpi-language-invites-skepticism",
    title: "DPI language invites skepticism. Earn it with specificity",
    kind: "learning",
    publishedAt: "2026-08-08",
    body: "Calling something Digital Public Infrastructure sets a high bar. People immediately compare you to UPI or DigiLocker. For Open Framework I learned to say what is actually shipped (a concept site and architecture direction) and what is not (national adoption). The metaphor is useful for seriousness; it is dangerous as a status claim.",
    relatedSlugs: ["the-open-framework"],
  },
  {
    slug: "eval-is-the-job",
    title: "In RLHF-shaped work, evaluation is the job",
    kind: "observation",
    publishedAt: "2026-08-08",
    body: "Model names get the headlines; judgment criteria get the results. When reviewing code-oriented LLM outputs, vague 'looks good' feedback trains noise. Explicit rubrics, correctness, edge cases, security smells, make human feedback something a training loop can use. Brand proximity to big AI labs is not a substitute for that discipline.",
    relatedSlugs: ["focdot-sde-ai", "outlier-genai"],
  },
  {
    slug: "leads-before-carts",
    title: "Leads before carts in specialty agrotech",
    kind: "process",
    publishedAt: "2026-08-08",
    body: "For AyushMushrooms, a full shop would have been premature. Growers and buyers needed credible product detail and a clean path to talk to a human. A lead plus datasheet plus CRM webhook is a smaller system that still teaches demand. Commerce can arrive when the questions from those leads stop changing every week.",
    relatedSlugs: ["ayushmushrooms"],
  },
  {
    slug: "deterministic-scoring-in-gtm",
    title: "Why lead scores must never come from an LLM prompt",
    kind: "learning",
    publishedAt: "2026-11-18",
    body: "When a language model assigns a 0–100 ICP fit score directly, two runs on the same company drift, and an operator cannot tell whether a high score came from real pricing evidence or fluent marketing copy. In GTM-Strato and the Revenue Intelligence Engine, the model is restricted to extracting structured claims and labeling whether each field was found on the website or inferred. A pure Python scoring engine then computes the 0–100 score from explicit component weights. That keeps rankings diffable in pytest and auditable by sales and RevOps teams.",
    relatedSlugs: ["gtm-strato", "revenue-intelligence-engine"],
  },
];
