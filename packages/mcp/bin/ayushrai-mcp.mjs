#!/usr/bin/env node
/**
 * Stdio MCP server for Ayush Rai's public portfolio.
 *
 * Tools call the live REST API at https://www.ayushrai.site (or AYUSHRAI_BASE_URL).
 * Run: npx ayushrai-mcp
 *
 * Connects to: published package `ayushrai-mcp`; remote /api/v1/* reads.
 */
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";

const BASE = (process.env.AYUSHRAI_BASE_URL || "https://www.ayushrai.site").replace(/\/+$/, "");
const sandbox = process.env.AYUSHRAI_SANDBOX === "1" || process.env.AYUSHRAI_SANDBOX === "true";
const apiPrefix = sandbox ? "/api/sandbox/v1" : "/api/v1";

/** JSON GET against the portfolio API. */
async function getJson(path) {
  const response = await fetch(`${BASE}${path}`, {
    headers: { Accept: "application/json" },
  });
  const data = await response.json();
  if (!response.ok) {
    const message = data?.error?.message || `HTTP ${response.status}`;
    const err = new Error(message);
    err.code = data?.error?.code || "http_error";
    throw err;
  }
  return data;
}

/** MCP tool result with text + structuredContent. */
function structured(value) {
  return {
    content: [{ type: "text", text: JSON.stringify(value, null, 2) }],
    structuredContent: value,
  };
}

/** MCP tool error result. */
function toolError(message, code = "tool_error") {
  const payload = { error: { code, message } };
  return {
    isError: true,
    content: [{ type: "text", text: `${code}: ${message}` }],
    structuredContent: payload,
  };
}

const projectFields = {
  slug: z.string(),
  title: z.string(),
  summary: z.string().optional(),
  category: z.string().optional(),
  type: z.string().optional(),
  status: z.string().optional(),
  href: z.string().optional(),
  htmlUrl: z.string().optional(),
  githubUrl: z.string().optional(),
  demoUrl: z.string().optional(),
  technologies: z.array(z.string()).optional(),
  archived: z.boolean().optional(),
};

const server = new McpServer(
  { name: "site.ayushrai/portfolio", version: "1.0.0" },
  {
    instructions:
      "Read-only tools over Ayush Rai's public portfolio at https://www.ayushrai.site. Search is lexical. Set AYUSHRAI_SANDBOX=1 to use /api/sandbox/v1/*.",
  },
);

server.registerTool(
  "list_projects",
  {
    description:
      "List public projects from Ayush Rai's portfolio when you need a browsable page of work. Archived records are omitted unless includeArchive is true. Same records as GET /api/v1/projects. Returns { projects, count, nextCursor }.",
    inputSchema: {
      category: z.string().optional().describe("Project category filter, such as tooling or data"),
      type: z.string().optional().describe("Project type filter, such as open-source"),
      limit: z.number().int().min(1).max(20).optional().describe("Page size from 1 to 20"),
      cursor: z.string().optional().describe("Opaque nextCursor from a previous call"),
      includeArchive: z.boolean().optional().describe("When true, include archived projects"),
    },
    outputSchema: {
      projects: z.array(z.object(projectFields)),
      count: z.number().int(),
      nextCursor: z.string().nullable(),
    },
    annotations: { readOnlyHint: true },
  },
  async (args) => {
    try {
      const query = new URLSearchParams();
      if (args.category) query.set("category", args.category);
      if (args.type) query.set("type", args.type);
      if (args.limit != null) query.set("limit", String(args.limit));
      if (args.cursor) query.set("cursor", args.cursor);
      if (args.includeArchive) query.set("archive", "1");
      const qs = query.toString();
      const data = await getJson(`${apiPrefix}/projects${qs ? `?${qs}` : ""}`);
      const projects = data.projects || data.items || [];
      return structured({
        projects,
        count: projects.length,
        nextCursor: data.nextCursor ?? null,
      });
    } catch (error) {
      return toolError(error.message, error.code || "tool_error");
    }
  },
);

server.registerTool(
  "get_project",
  {
    description:
      "Fetch one public project by slug when you already know the id. Same record as GET /api/v1/projects/{slug}. Returns { project } or isError not_found.",
    inputSchema: {
      slug: z.string().describe("Project slug, such as overlay-text-box"),
      includeArchive: z.boolean().optional().describe("When true, allow archived slugs"),
    },
    outputSchema: { project: z.object(projectFields) },
    annotations: { readOnlyHint: true },
  },
  async ({ slug, includeArchive }) => {
    try {
      const query = includeArchive ? "?archive=1" : "";
      const data = await getJson(`${apiPrefix}/projects/${encodeURIComponent(slug)}${query}`);
      return structured({ project: data.project || data });
    } catch (error) {
      return toolError(error.message, error.code || "not_found");
    }
  },
);

server.registerTool(
  "compare_projects",
  {
    description:
      "Compare two to four public projects by slug. Same as GET /api/v1/compare?slugs=. Returns { projects, missing }.",
    inputSchema: {
      slugs: z.array(z.string()).min(2).max(4).describe("Two to four distinct project slugs"),
      includeArchive: z.boolean().optional().describe("When true, resolve archived slugs"),
    },
    outputSchema: {
      projects: z.array(z.object(projectFields)),
      missing: z.array(z.string()),
    },
    annotations: { readOnlyHint: true },
  },
  async ({ slugs, includeArchive }) => {
    try {
      const query = new URLSearchParams({ slugs: slugs.join(",") });
      if (includeArchive) query.set("archive", "1");
      const data = await getJson(`${apiPrefix}/compare?${query}`);
      return structured({
        projects: data.projects || [],
        missing: data.missing || [],
      });
    } catch (error) {
      return toolError(error.message, error.code || "invalid_compare");
    }
  },
);

server.registerTool(
  "search_portfolio",
  {
    description:
      "Search Ayush Rai's public site index with short keywords. Lexical only — same as GET /api/v1/search, not semantic. Returns { query, match, ranking, results, nextCursor }.",
    inputSchema: {
      query: z.string().max(200).describe("Search text. Empty returns the default slice."),
      type: z.string().optional().describe("Optional record type filter"),
      limit: z.number().int().min(1).max(20).optional().describe("Results per page (1–20)"),
      cursor: z.string().optional().describe("Opaque nextCursor from a previous call"),
    },
    outputSchema: {
      query: z.string(),
      match: z.string(),
      ranking: z.string(),
      results: z.array(z.object({ id: z.string(), title: z.string() }).passthrough()),
      nextCursor: z.string().nullable(),
    },
    annotations: { readOnlyHint: true },
  },
  async (args) => {
    try {
      const query = new URLSearchParams();
      if (args.query != null) query.set("q", args.query);
      if (args.type) query.set("type", args.type);
      if (args.limit != null) query.set("limit", String(args.limit));
      if (args.cursor) query.set("cursor", args.cursor);
      const qs = query.toString();
      const data = await getJson(`${apiPrefix}/search${qs ? `?${qs}` : ""}`);
      return structured({
        query: data.query ?? args.query ?? "",
        match: data.match ?? "lexical",
        ranking: data.ranking ?? "lexical",
        results: data.results ?? [],
        nextCursor: data.nextCursor ?? null,
      });
    } catch (error) {
      return toolError(error.message, error.code || "tool_error");
    }
  },
);

const transport = new StdioServerTransport();
await server.connect(transport);
