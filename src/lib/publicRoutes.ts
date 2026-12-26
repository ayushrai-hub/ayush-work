/**
 * Single list of public HTML routes for the prerender step and the sitemap.
 *
 * Static pages are listed by hand; detail pages are generated from src/content (domains, work,
 * products and their logs, research, notes, writing). Writing detail pages (`/writing/:slug`) only
 * point to external hubs today, so they are prerendered (their Markdown twins link to them) but kept
 * out of the sitemap.
 *
 * Connects to:
 * - src/entry-server.tsx (getRoutes, getSitemapRoutes), called by scripts/prerender.mjs.
 * - src/__tests__/domainSurfaces.test.tsx.
 * - src/content/{domains,notes,products,research,work,writing}.ts.
 */
import { domains } from "../content/domains/domains";
import { powMicrositeDomains } from "../content/domains/engineeringDomains";
import { knowledgeUniverses } from "../content/universes/knowledgeUniverses";
import { initialRlProjects, RL_ENV_BASE_PATH, rlEnvStaticRoutes } from "../content/rl-env";
import { notes } from "../content/portfolio/notes";
import { products } from "../content/portfolio/products";
import { research } from "../content/portfolio/research";
import { work } from "../content/portfolio/work";
import { writing } from "../content/portfolio/writing";

/** About / Skills / Projects satellites for every POW microsite. */
const POW_SATELLITE_PAGES = powMicrositeDomains.flatMap((domain) => [
  `${domain.homePath}/about`,
  `${domain.homePath}/skills`,
  `${domain.homePath}/projects`,
]);

/** About / Topics / Projects satellites for every Knowledge Universe microsite (`/pov/*`). */
const KNOWLEDGE_UNIVERSE_PAGES = knowledgeUniverses.flatMap((u) => [
  u.path,
  `${u.path}/about`,
  `${u.path}/topics`,
  `${u.path}/projects`,
]);

/** Hand-maintained indexable top-level pages routed in src/App.tsx (`/design-system` is added in prerenderRoutes). */
const STATIC_PAGES = [
  "/",
  "/who-is-ayush",
  "/explore-projects",
  "/about",
  "/work",
  "/products",
  "/projects",
  "/research",
  "/writing",
  "/notes",
  "/gallery",
  "/now",
  "/ideas",
  "/principles",
  "/how-i-work",
  "/timeline",
  "/education",
  "/leadership",
  "/recognition",
  "/elsewhere",
  "/contact",
  "/archive",
  "/uses",
  "/skills-and-tools",
  "/ai-engineering",
  "/ai-engineering/about",
  "/ai-engineering/experience",
  "/ai-engineering/skills",
  ...rlEnvStaticRoutes,
  "/resume",
  "/developers",
  "/pricing",
  "/sandbox",
  "/privacy",
  "/gtm",
  "/gtm-knowledge-map",
  "/pow",
  "/pow/fde",
  "/pow/fde/relay",
  "/pow/agentic-ai",
  "/pow/revops-engineering",
  "/pow/product-management",
  "/pow/ai-benchmark",
  "/pow/ai-research-engineering",
  "/pow/founding-engineer",
  "/pow/devops-engineer",
  "/pow/cloud-engineer",
  "/pow/ml-engineer",
  "/pow/ai-data-scientist",
  ...KNOWLEDGE_UNIVERSE_PAGES,
  ...POW_SATELLITE_PAGES,
];

/** HTML routes that belong in the sitemap. Product logs are included only when they have entries. */
export function sitemapRoutes(): string[] {
  return [
    ...STATIC_PAGES,
    ...domains.map((page) => page.path),
    ...work.map((item) => `/work/${item.slug}`),
    ...products.map((item) => `/products/${item.slug}`),
    ...products
      .filter((item) => item.log.length > 0)
      .map((item) => `/products/${item.slug}/log`),
    ...research.map((item) => `/research/${item.slug}`),
    ...notes.map((item) => `/notes/${item.slug}`),
    ...initialRlProjects.map((item) => `${RL_ENV_BASE_PATH}/projects/${item.slug}`),
  ];
}

/**
 * Routes to prerender: the sitemap routes plus every product log (even empty ones), every writing
 * detail page, and the noindex `/design-system` page, deduplicated. A route missing here has no HTML
 * file and gets the host's 404.
 */
export function prerenderRoutes(): string[] {
  const logs = products.map((item) => `/products/${item.slug}/log`);
  const writingPages = writing.map((item) => `/writing/${item.slug}`);
  return [...new Set([...sitemapRoutes(), ...logs, ...writingPages, "/design-system"])];
}
