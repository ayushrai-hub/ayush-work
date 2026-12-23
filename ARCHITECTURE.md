# Repository Architecture & Folder Map

Single-source personal portfolio, POW microsites, and Personal Knowledge Universes (`ayushrai.site`).
All human pages, Markdown twins (`.md`), lexical search, OpenAPI, and MCP servers read from `src/content/`.

```text
src/
├── App.tsx                          # Route table (SiteLayout, AiEngineeringLayout, DomainMicrositeLayout, KnowledgeUniverseLayout)
├── main.tsx                         # Client entry point
├── entry-server.tsx                 # SSR / build-time prerender entry
├── index.css                        # Design tokens, typography, editorial surfaces, footer & portrait chrome
│
├── content/                         # Single source of truth for all public data
│   ├── index.ts                     # Barrel export consumed across pages, APIs, and Markdown twins
│   ├── core/                        # Identity, types, policies, capabilities, visuals, search index
│   │   ├── person.ts                # Public identity, contact, portrait, primary profiles
│   │   ├── types.ts                 # Shared content interfaces
│   │   ├── siteMeta.ts              # Page update timestamps
│   │   ├── policies.ts              # Public API / privacy / response policies
│   │   ├── practice.ts              # Homepage practice summaries
│   │   ├── capabilities.ts          # Capability domains
│   │   ├── visuals.ts               # Verified media/image paths
│   │   ├── relatedRecords.ts        # Cross-record lookup helpers
│   │   ├── universalProject.ts      # Normalized project card adapters
│   │   └── searchIndex.ts           # Lexical search corpus
│   ├── portfolio/                   # Bio, work, products, projects, research, writing, notes, timeline
│   ├── domains/                     # GTM, AI Engineering, domain dossiers, engineering domain registry
│   ├── pow/                         # Data modules for /pow hub and all 11 POW role labs
│   ├── universes/                   # Centralized schema & content for all 13 Knowledge Universes (/pov/*)
│   └── workflows/                   # Interactive system workflow graphs & definitions
│
├── pages/                           # Route-level React pages grouped by site universe
│   ├── main/                        # Core homepage & personal pages (Home, About, WhoIsAyush, Contact, Resume, …)
│   ├── portfolio/                   # Work, Products, Projects, Research, Writing, Notes, Skills & Tools
│   ├── gtm/                         # Flagship GTM Engineering showcase (/gtm)
│   ├── ai-engineering/              # AI Engineering microsite (/ai-engineering/*)
│   ├── pow/                         # POW hub (/pow), 11 POW role homepages, RELAY, and shared POW satellites
│   ├── universes/                   # 13 Personal Knowledge Universes (/pov/*: Home, About, Topics, Projects)
│   └── platform/                    # Domain dossiers, Developers API docs, Pricing, Sandbox, Design System
│
├── components/                      # Reusable UI components grouped by ownership
│   ├── site/                        # Global shell: SiteLayout, SiteHeader (POW + Others + More), SiteFooter, SearchDialog, PageSEO
│   ├── editorial/                   # Typography & layout primitives: PageHeader, PortraitFrame, ReadingSurface, MediaFrame, StageBrowseCard
│   ├── home/                        # Homepage-specific modules: ToolCatalog, FeaturedProjectCard, AgentTerminal, RoleKeywords
│   ├── ai-engineering/              # AI Engineering microsite chrome (Layout, Header, Footer, Architecture)
│   ├── domain/                      # POW microsite chrome & shared sections (DomainMicrositeLayout, DomainHeader, DomainFooter, DomainAboutSection)
│   ├── knowledge/                   # Knowledge Universe microsite chrome (KnowledgeUniverseLayout, UniverseHeader, UniverseFooter, UniverseDiagram, UniverseIcon)
│   ├── pow/                         # All interactive POW labs consolidated in one place
│   │   ├── benchmark/               # EVALFORGE benchmark lab
│   │   ├── cloud/                   # Cloud operations lab
│   │   ├── devops/                  # DevOps delivery & pipeline lab
│   │   ├── ds/                      # AI Data Scientist Insight Lab
│   │   ├── fde/                     # Forward Deployed Engineering / RELAY lab
│   │   ├── founding/                # Founding Engineer BUILDLOG lab
│   │   ├── ml/                      # ML Engineer lifecycle lab
│   │   ├── orbit/                   # Agentic AI ORBIT workbench
│   │   └── revops/                  # RevOps REVFLOW workbench
│   ├── visual/                      # Reusable visual primitives (VisualSlot, LogoMark, LogoRow, FlowBoard, MotionReveal)
│   ├── workflow/                    # Interactive workflow canvas & explorer
│   └── layout/                      # ErrorBoundary
│
├── lib/                             # Pure logic, domain engines, agent/API generators, server helpers
│   ├── agent/                       # Markdown twin builder, MCP server, search, OpenAPI, A2A, developer/sandbox docs
│   ├── server/                      # HTTP/API handlers, rate limiting, idempotency
│   ├── benchmark/                   # EVALFORGE scoring & reliability math
│   ├── dataScience/                 # Insight Lab calculations
│   ├── mlEngineer/                  # Demand lifecycle simulation engine
│   ├── orbit/                       # Deterministic agent controller
│   ├── revops/                      # RevOps simulation logic
│   └── *.ts                         # Canonical URLs, structuredData, publicRoutes, analytics, email, formatting
│
├── contexts/                        # React contexts (ThemeContext)
├── constants/                       # Site-wide SEO defaults
└── __tests__/                       # Vitest test suites mirrored by area
    ├── app/                         # Routing, ErrorBoundary, scroll, public output guards, analytics, contact
    ├── agent/                       # Agent readiness, gaps, surfaces, search dialog, WebMCP
    ├── domains/                     # GTM, domain portfolios, surfaces, products, workflows, tool catalog
    ├── pow/                         # POW pages & interactive simulation unit tests
    └── universes/                   # Knowledge Universes & Others dropdown tests
```

## Conventions
- **Add a Knowledge Universe or note**: edit `src/content/universes/knowledgeUniverses.ts` — routes, nav dropdown, prerender, search, and `.md` twins update automatically.
- **Add or edit public facts**: edit `src/content/` so HTML, `.md` twins, search, and MCP stay synchronized.
- **Verify before pushing**: `npm run lint && npm run typecheck && npx vitest run && npm run build`.
