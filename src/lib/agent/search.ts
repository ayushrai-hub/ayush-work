/**
 * Lexical search over the site's search index, shared by the on-site dialog, the REST API, and MCP.
 *
 * Each record gets a fixed score by where the normalized query appears (exact title, title
 * substring, tag or type, any field). Matches are sorted by score with ties in content order.
 * There is no stemming, tokenizing, or semantic matching; the whole query is one substring.
 *
 * Connects to:
 * - `src/components/site/SearchDialog.tsx` (`searchPortfolio`), `http.ts` for `/api/search` and
 *   `/api/v1/search` (`searchPayload`), and `searchTool.ts` for MCP `search_portfolio` and WebMCP.
 * - `openapi.ts` and `validate.ts` read `SEARCH_TYPES` and `SEARCH_MAX_QUERY`.
 * - Depends on `searchIndex` and `SEARCH_ITEM_TYPES` from `src/content`, and `pagination.ts`.
 */
import type { SearchItem } from "../../content";
import { SEARCH_ITEM_TYPES, searchIndex } from "../../content";
import { paginate } from "./pagination";

/** Empty-query size used by the search dialog. */
export const SEARCH_DEFAULT_LIMIT = 8;
/** Match limit used by the search dialog and API when `limit` is omitted. */
export const SEARCH_QUERY_LIMIT = 12;
/** Largest page size `clampLimit` allows. */
export const SEARCH_MAX_LIMIT = 20;
/** Longest accepted query, in characters. Enforced by `validateQuery`. */
export const SEARCH_MAX_QUERY = 200;

/** Record types accepted by the `type` filter: the content layer's `SEARCH_ITEM_TYPES`, not a copy. */
export const SEARCH_TYPES = SEARCH_ITEM_TYPES;

/** Optional record type and page size. */
export interface SearchFilters {
  type?: string;
  limit?: number;
}

/** Trims, lowercases, and collapses whitespace runs to single spaces. */
export function normalizeQuery(query: string): string {
  return query.trim().toLowerCase().replace(/\s+/g, " ");
}

/** Integer page size in 1..`SEARCH_MAX_LIMIT`; `fallback` when the value is missing or NaN. */
export function clampLimit(value: number | undefined, fallback: number): number {
  if (value === undefined || Number.isNaN(value)) return fallback;
  return Math.min(SEARCH_MAX_LIMIT, Math.max(1, Math.trunc(value)));
}

/** Common technical abbreviations mapped to canonical terms for lexical fallback. */
const SEARCH_ALIASES: Readonly<Record<string, readonly string[]>> = {
  k8s: ["kubernetes"],
  rag: ["retrieval"],
  rlhf: ["evaluation", "rlhf"],
  revops: ["revenue operations", "revops"],
  fde: ["forward deployed", "fde"],
  pm: ["product management"],
  ml: ["machine learning"],
  rl: ["reinforcement learning", "rl environment"],
  llm: ["language model", "ai engineering"],
};

/** Direct lexical score for a single normalized query string. */
function directLexicalScore(item: SearchItem, query: string): number {
  const title = item.title.toLowerCase();
  const summary = item.summary.toLowerCase();
  const tags = item.tags.join(" ").toLowerCase();
  const type = item.type.toLowerCase();
  if (title === query) return 100;
  if (title.includes(query)) return 80;
  if (type === query || tags.includes(query)) return 50;
  const combined = `${title} ${summary} ${type} ${tags}`;
  if (combined.includes(query)) return 20;

  // Multi-word queries: match when every token appears across the record's fields.
  const tokens = query.split(" ").filter((token) => token.length > 0);
  if (tokens.length > 1) {
    if (tokens.every((token) => title.includes(token))) return 35;
    if (tokens.every((token) => combined.includes(token))) return 25;
  }
  return 0;
}

/**
 * Lexical score only. This is not semantic or model-based search.
 * Exact title (100), title phrase (80), tag or type phrase (50), all tokens in title (35),
 * all tokens across title/tags/type/summary (25), then full phrase in summary (20).
 * Falls back to canonical alias expansion (scaled to 15) when a known abbreviation has no direct hit.
 * Ties keep the original content order. `query` must already be normalized.
 */
export function lexicalScore(item: SearchItem, query: string): number {
  const direct = directLexicalScore(item, query);
  if (direct > 0) return direct;

  const aliases = SEARCH_ALIASES[query];
  if (!aliases) return 0;
  for (const alias of aliases) {
    if (directLexicalScore(item, alias) > 0) return 15;
  }
  return 0;
}

/** Page size for a query: the requested limit, else 12 with a query and 8 without. */
function searchLimit(query: string, filters: SearchFilters): number {
  const fallback = normalizeQuery(query) ? SEARCH_QUERY_LIMIT : SEARCH_DEFAULT_LIMIT;
  return clampLimit(filters.limit, fallback);
}

/** Every match in ranked order. An empty query keeps content order. */
function rankPortfolio(query: string, type: string | undefined, items: SearchItem[]): SearchItem[] {
  const q = normalizeQuery(query);
  let pool = items;
  if (type) {
    const wanted = type.trim().toLowerCase();
    pool = pool.filter((item) => item.type === wanted);
  }
  if (!q) return pool;

  return pool
    .map((item, index) => ({ item, index, score: lexicalScore(item, q) }))
    .filter((row) => row.score > 0)
    .sort((a, b) => b.score - a.score || a.index - b.index)
    .map((row) => row.item);
}

/** First page of ranked matches as a plain array. Used by the on-site search dialog. */
export function searchPortfolio(
  query: string,
  filters: SearchFilters = {},
  items: SearchItem[] = searchIndex,
): SearchItem[] {
  return rankPortfolio(query, filters.type, items).slice(0, searchLimit(query, filters));
}

/**
 * JSON body for the search API and search tools: the query, a description of the ranking,
 * one page of results from `offset`, and `nextCursor`. Matches the `SearchResponse` schema.
 */
export function searchPayload(query: string, filters: SearchFilters & { offset?: number } = {}) {
  const page = paginate(
    rankPortfolio(query, filters.type, searchIndex),
    filters.offset ?? 0,
    searchLimit(query, filters),
  );
  return {
    query,
    match: "lexical",
    ranking:
      "Lexical only: exact title, title substring, tag or type, then summary. Ties keep content order. This is not semantic search.",
    results: page.items,
    nextCursor: page.nextCursor,
  };
}
