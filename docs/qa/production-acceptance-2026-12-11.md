# Production acceptance evidence — 11 Dec 2026

Auditor run against live `https://www.ayushrai.site` and local repo `main` (plus uncommitted local-only CSS/test fixes).

## 1. Deployment

| Check | Result |
| --- | --- |
| Production host | **Vercel** (`server: Vercel`, DNS `*.vercel-dns-017.com`) |
| Production commit | **`1a90217`** (`dpl_8vj8NJEcUZ4UQFivmRKisWeZeDXd`, READY) |
| Alias | `www.ayushrai.site`, `ayushrai.site` |
| Apex → www | HTTPS **308** to `https://www.ayushrai.site/` (no loop) |
| HTTP → HTTPS | Redirects present |
| HSTS | Present on www and apex |
| Netlify | Old `ayush-me.netlify.app` returns **404**; **does not** serve production traffic |
| CDN stale homepage | No — live HTML/Markdown show GTM identity + ARD/pricing/SKILL head links from `1a90217` |
| Inspector | https://vercel.com/the-dream-protocol/ayush-work/8vj8NJEcUZ4UQFivmRKisWeZeDXd |

## 2. Route matrix (production)

Bare paths without trailing slash return Vercel **308** → trailing slash, then **200**. Follow redirects for direct loads.

| Path | Status | Notes |
| --- | --- | --- |
| `/` | 200 HTML | GTM Engineer homepage |
| `/who-is-ayush/` | 200 | Personal intro |
| `/explore-projects/` | 200 | Project archive |
| `/pricing/` | 200 | HTML pricing (free / no paid tiers) |
| `/gtm/` | 200 | Protected GTM page intact |
| `/index.md` | 200 markdown | Matches GTM homepage |
| `/llms.txt` | 200 | GTM framing |
| `/llms-full.txt` | 200 | Present |
| `/AGENTS.md` | 200 | GTM identity + pricing |
| `/SKILL.md` + `/skill.md` | 200 | Identical md5 `c66a0ed7…` |
| `/sitemap.xml` | 200 | Includes who-is-ayush, explore-projects, pricing |
| `/robots.txt` | 200 | Allow `/`, disallow design-system + `?audience=` |
| `/.well-known/ard.json` | 200 valid JSON | |
| `/.well-known/ai-catalog.json` | 200 valid JSON | |
| `/plugin.json` `/mcp.json` `/openapi.json` | 200 valid JSON | |
| Protected POW / domain routes sampled | all 200 | fde, pm, agentic, revops, ml, ds, cloud, devops, benchmark, founding, research-eng, dossiers, now/ideas/timeline/etc. |

## 3. Agent UA negotiation

| UA | Content-Type |
| --- | --- |
| Claude-User/1.0 | `text/markdown` |
| Perplexity-User/1.0 | `text/markdown` |
| GPTBot/1.0 | `text/markdown` |
| ClaudeBot/1.0 | `text/markdown` |
| Mozilla + Accept HTML | `text/html` |

`Vary: Accept, User-Agent` on markdown responses.

## 4. MCP (`POST /api/mcp`)

- Server: `site.ayushrai/portfolio`
- tools/list: **4** tools, each with **`outputSchema`**
- `list_projects` → `structuredContent` + `nextCursor` pagination works
- `search_portfolio` (`query`) → lexical hits + `structuredContent`
- `get_project` → project payload; empty slug → `invalid_slug` `isError`
- `compare_projects` missing slugs → `missing` array
- unknown tool → JSON-RPC `-32602` `unknown_tool`

REST `GET /api/v1/search?q=agents` returns lexical results.

## 5. Local automation

| Command | Result |
| --- | --- |
| `npm run typecheck` | pass |
| `npm run lint` | pass |
| `npm run build` (Node 24 arm64) | pass, **85** prerendered routes |
| `npx vitest run` | **251/251** pass after updating stale homepage flagship assertion |

Note: use nvm Node 24 arm64; system Node 25 x64 breaks Rollup natives.

## 6. Browser smoke (production)

- Hero + portrait load; no horizontal overflow at 1391px and **390px**
- Architecture tab switch: **02 Market discovery** selects and updates panel
- Approval gates visible on stages 04/05
- Featured proofs: **5** headings
- Agent terminal Copy button clickable
- Mobile hamburger opens (aria-expanded / Close menu)
- Who is Ayush: GitHub, LinkedIn, mailto present
- Portrait `object-fit: cover`; asset 200
- Job screenshots + tool favicon requests healthy
- Loom slots are placeholders (no broken embeds); recordings not yet filled

## 7. Gaps / not fully closed

- Full Lighthouse / CWV suite not recorded in this pass
- Full multi-viewport matrix (1920/1440/1280/768/375) not exhaustively screenshot-documented
- Interactive tool-category filtering and every stage tool/IO panel not click-tested for all six stages
- Netlify project health N/A for production (Vercel is the live edge)
- Local uncommitted: content-area dots CSS + flagship test fix (not on production until commit/deploy)
- AGENTS.md says apex “HTTP 301”; live Vercel uses **308** (correct permanent redirect)

## Verdict

Production **is** on `1a90217` via Vercel and agent/API surfaces work. Do **not** mark the entire 10-section checklist complete until Lighthouse/CWV evidence and remaining interactive/responsive items are finished. Core deploy + agent acceptance for the Ora pass **is met**.
