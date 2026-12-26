# Ayush Rai — GTM × Revenue Systems × Agentic AI

Production source for **[www.ayushrai.site](https://www.ayushrai.site)** — the personal portfolio, GTM & revenue systems showcase, GTM knowledge map, AI Engineering microsite, RL Environment Engineer workspace, interactive Proof-of-Work (POW) labs, 13 Personal Knowledge Universes (`/pov/*`), REST API, and MCP servers for **Ayush Rai**.

Every public fact lives in `src/content/` as typed TypeScript records. Human HTML pages, Markdown twins (`/*.md`), `llms.txt`, `llms-full.txt`, lexical search (`/api/v1/search`, `/ask`, on-site command search), REST endpoints (`/api/v1/projects`), Schema Feeds (`/feeds/portfolio.jsonl`), and MCP servers (`/api/mcp`, `/api/mcp/docs`) all read from that single source of truth.

---

## Positioning & Universes

The site is organized as one cohesive portfolio with dedicated spaces that share a single Editorial Ledger design system (`src/tokens.css` + `src/index.css`):

| Space / Universe | Routes | Purpose |
| --- | --- | --- |
| **Main Portfolio & GTM** | `/`, `/gtm`, `/gtm-knowledge-map`, `/skills-and-tools`, `/who-is-ayush`, `/how-i-work`, `/about`, `/work`, `/products`, `/projects`, `/gallery`, `/contact` | Primary identity (`GTM × Revenue Systems × Agentic AI`), 12-domain GTM Knowledge Map, GTM architecture, shipped revenue systems, and personal archive. |
| **AI Engineering Microsite** | `/ai-engineering`, `/ai-engineering/about`, `/ai-engineering/experience`, `/ai-engineering/skills`, plus domain dossiers | Dedicated hiring-focused AI Engineering showcase (LLM evaluation, RLHF, agents, retrieval, human-gated systems). |
| **RL Environment Engineer** | `/rl-environment-engineer/*` (overview, stages, skills, tools, projects, workflows, roadmap, workspace, career, notes) | Interactive RL environment engineering curriculum, project workspaces, workflows, and reference notes. |
| **Proof-of-Work Spaces (`/pow`)** | `/pow` index + 11 role microsites (`/pow/revops-engineering`, `/pow/agentic-ai`, `/pow/fde`, `/pow/fde/relay`, `/pow/founding-engineer`, `/pow/product-management`, `/pow/ai-benchmark`, `/pow/ai-research-engineering`, `/pow/ml-engineer`, `/pow/ai-data-scientist`, `/pow/devops-engineer`, `/pow/cloud-engineer`) | Interactive local engineering workbenches (REVFLOW, ORBIT, RELAY, EVALFORGE, BUILDLOG, Insight Lab) with dedicated About/Skills/Projects satellites. |
| **Personal Knowledge Universes (`/pov/*`)** | 13 topic universes (`finance`, `ai`, `systems`, etc.) with Home, About, Topics, and Projects satellites | Structured personal learning universes accessible via the header **Others** menu. |
| **Domain Dossiers** | `/gtm-revops`, `/software-engineering`, `/software-services`, `/experience`, `/open-source` | Evidence-backed technical dossiers and service documentation. |
| **Developers & Agent Surfaces** | `/developers`, `/pricing`, `/sandbox`, `/privacy`, `/design-system` (`noindex`) | OpenAPI 3.1, MCP Server Cards, ARD v0.91, A2A, sandbox API docs, and design tokens specimen. |

---

## Tech Stack

- **Frontend**: Vite 7, React 18, TypeScript, React Router v7 (lazy-loaded pages and microsite layouts), Tailwind CSS with centralized semantic design tokens (`src/tokens.css`)
- **Design System**: Editorial Ledger (light warm technical-paper & solid charcoal dark mode with synchronous anti-FOUC theme bootstrap in `index.html`, `Source Serif 4`, `Source Sans 3`, `IBM Plex Mono`, per-universe colored footers `.site-footer--*`, `.tint-band--*` / `ReadingSurface` semantic color surfaces on every page, `.gtm-stage` tinted rails, WCAG 2.2 AA contrast & `prefers-reduced-motion` support)
- **SEO, AEO & GEO**: `react-helmet-async`, canonical URLs, Open Graph & Twitter cards, automatic `BreadcrumbList` JSON-LD on every non-root page, `WebSite`, `Person`, `ProfilePage`, `CreativeWork`, `ItemList`/`DefinedTerm` (GTM Knowledge Map), `Service`, `FAQPage`, Schema Feed (`/feeds/portfolio.jsonl`), `sitemap.xml`, `robots.txt`, and `llms.txt`
- **Build & Prerender**: Static SSR prerendering of **217 public routes** (`scripts/prerender.mjs`) + esbuild serverless bundling for Vercel Node ESM (`scripts/bundle-api.mjs`)
- **Edge & Serverless**: Self-contained Vercel Edge Middleware (`middleware.ts`) + serverless API endpoints (`api/*.ts`)
- **Agent Protocol Layer**: `@modelcontextprotocol/sdk` (Portfolio MCP + Docs MCP over stateless Streamable HTTP and stdio), OpenAPI 3.1 (`/openapi.json`), ARD v0.91 (`/.well-known/ard.json`), RFC 9727 API Catalog (`/.well-known/api-catalog`), A2A (`/.well-known/agent-card.json`, `POST /api/a2a`), WebMCP (`/webmcp.js`)
- **Testing**: Vitest + React Testing Library + `jest-axe` (50+ test suites, 313+ tests, V8 coverage gates) and Playwright Chromium E2E (`e2e/`)

Node `^20.19.0 || >=22.12.0`.

---

## Directory Structure

| Path | Responsibility |
| --- | --- |
| `src/content/core/` | Identity (`person.ts`, `practice.ts`), freshness (`siteMeta.ts`), search index (`searchIndex.ts`), shared types, visuals, and universal project adapters. |
| `src/content/domains/` | GTM showcase (`gtm.ts`), 12-domain GTM Knowledge Map (`gtmKnowledgeMap.ts`), homepage GTM data (`homeGtm.ts`), AI Engineering microsite, and domain dossiers. |
| `src/content/portfolio/` | Products, projects, case studies (`work.ts`), research, writing, notes, gallery, timeline, experience, and `howIWork.ts`. |
| `src/content/pow/` | Proof-of-Work microsite records and interactive workbench fixtures. |
| `src/content/rl-env/` | RL Environment Engineer stages, skills, tools, workflows, and projects. |
| `src/content/universes/` | 13 Personal Knowledge Universes (`/pov/*`). |
| `src/components/site/` | Global shell (`SiteLayout`, `SiteHeader`, `SiteFooter`), modal search (`SearchDialog`), `PageSEO`, lazy-loaded `AgentView`, `PortfolioWebMcp`. |
| `src/components/editorial/` | Reusable editorial primitives (`PageHeader`, `SectionHeading`, `ReadingSurface`, `Prose`, `VideoEmbed`, `MediaGallery`, `MediaFrame`, `PortraitFrame`). |
| `src/components/gtm/` & `src/components/home/` | GTM Knowledge Map (`GtmKnowledgeMap`), GTM Architecture, homepage teasers, featured GTM projects, and agent terminal. |
| `src/components/pow/`, `ai-engineering/`, `domain/`, `knowledge/`, `rl-env/` | Universe-specific chrome and interactive engineering workbenches. |
| `src/lib/agent/` | Markdown twin generator (`markdown.ts`), lexical search (`search.ts`), REST handlers (`http.ts`), Portfolio & Docs MCP servers, OpenAPI, Schema Feed (`schemaFeed.ts`), and `agentMode.ts`. |
| `src/lib/structuredData.ts` | Shared Schema.org JSON-LD builders (`websiteNode`, `personNode`, `breadcrumbListNode`, `gtmKnowledgeMapNode`, `workNode`, `productNode`). |
| `api/` | Serverless Vercel/Node endpoints (`search`, `projects`, `batch`, `ask`, `mcp`, `mcp-docs`, `a2a`, `agent-auth`, `send-email`, discovery cards). |
| `scripts/` | Static SSR prerenderer (`prerender.mjs`) and Vercel API bundler (`bundle-api.mjs`). |
| `packages/cli/` | Zero-dependency Node CLI (`node packages/cli/bin/ayushrai.mjs search gtm`) over `/api/v1`. |

---

## Search & Indexing Architecture

- **Single shared index**: `src/content/core/searchIndex.ts` indexes pages, case studies, products, projects, research, notes, writing, capabilities, RL-Env, POW spaces, Knowledge Universes, and all 12 GTM Knowledge Map domains + topics.
- **Lexical ranking (`src/lib/agent/search.ts`)**: Ranks exact title (100) → title phrase (80) → tag/type phrase (50) → all multi-word tokens in title (35) → all multi-word tokens across fields (25) → summary phrase (20) → canonical alias expansion (15, e.g., `k8s`, `rag`, `rlhf`, `revops`, `fde`, `pm`, `ml`, `rl`, `llm`), preserving content order on ties.
- **Surfaces**: The same `searchPortfolio` / `searchPayload` engine powers the keyboard-accessible `SearchDialog` (`/` or `⌘K`/`Ctrl+K` with type filter pills and highlighted match terms), `GET /api/v1/search`, `POST /ask`, `POST /api/a2a`, MCP `search_portfolio` / `search_docs`, and WebMCP `search_portfolio_projects`.

---

## Performance Strategy

- **Static SSR prerendering**: All 217 routes ship as complete static HTML with metadata, headings, and JSON-LD before JavaScript hydrates.
- **Route & layout code-splitting**: All pages, all 4 microsite layouts (`AiEngineeringLayout`, `DomainMicrositeLayout`, `KnowledgeUniverseLayout`, `RlEnvLayout`), and `AgentView` (`?agent=1`) across every layout are lazy-loaded so visitors on `/` do not download unrelated universes or the full Markdown generator. Global search shortcuts (`/` and `⌘K`/`Ctrl+K`) are shared via `src/hooks/useSearchShortcuts.ts`.
- **Conditional WebMCP loading**: `PortfolioWebMcp` dynamically imports the search tool only when `document.modelContext` or `navigator.modelContext` is present.
- **Media optimization**: Explicit `width`/`height` dimensions prevent CLS; below-the-fold images lazy-load; video embeds support click-to-play poster thumbnails (`posterBeforePlay`).
- **Bundle splitting**: `vite.config.ts` splits `react-vendor`, `router`, and `ui` chunks with `cssCodeSplit` and Terser minification.

---

## Quick Start & Quality Gates

```bash
npm install
npm run dev          # http://localhost:5173 (SPA + /api/* + *.md twins + llms.txt + .well-known/*)
```

| Script | Description |
| --- | --- |
| `npm run dev` | Start Vite dev server with the local agent middleware plugin (`src/lib/agent/vitePlugin.ts`). |
| `npm run build` | Build client bundle, build SSR bundle (`dist-server/`), prerender all 217 routes + Markdown twins + feeds (`scripts/prerender.mjs`), and bundle `api/*.ts` (`scripts/bundle-api.mjs`). |
| `npm run preview` | Preview the built `dist/` directory locally. |
| `npm run lint` | Run ESLint across the repository. |
| `npm run typecheck` | Run TypeScript project references (`tsc -b`). |
| `npx vitest run` | Run all Vitest unit, integration, and `jest-axe` accessibility suites. |
| `npm run test:coverage` | Run Vitest with V8 coverage thresholds (`95%` lines/statements, `85%` branches, `90%` functions). |
| `npm run test:e2e` | Run Playwright Chromium end-to-end tests (`e2e/`). |
| `npm run mcp` | Start the portfolio MCP server over stdio (`mcp/server.ts`). |

---

## Adding a New Page, Project, or Universe

1. **Add content in `src/content/`** and re-export it from `src/content/index.ts`.
2. **Add the React page** under `src/pages/` using `PageSEO` (which automatically emits canonical URLs, Open Graph/Twitter cards, `.md` alternates, and `BreadcrumbList` JSON-LD).
3. **Register the route** in `src/App.tsx` (lazy-loaded) and add its path to `src/lib/publicRoutes.ts` (`STATIC_PAGES` or the relevant generator) so it is prerendered and included in `sitemap.xml`.
4. **Wire agent & search surfaces**: add a Markdown twin in `src/lib/agent/markdown.ts`, add a search entry in `src/content/core/searchIndex.ts`, and link the page from navigation (`SiteHeader`, `SiteFooter`, or its parent universe index) so it is never orphaned.
5. **Verify**: run `npm run lint`, `npm run typecheck`, `npx vitest run`, and `npm run build`.
