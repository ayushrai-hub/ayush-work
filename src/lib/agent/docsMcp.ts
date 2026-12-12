/**
 * Documentation MCP server: read published Markdown pages and search the public site index.
 *
 * This is the learn surface. The portfolio server at `/api/mcp` is the do surface (projects and
 * search tools). Tools here return the same Markdown twins and lexical search results as the site.
 * Nothing is written. Unknown tools and zod-invalid arguments are JSON-RPC `-32602` with
 * `data.code` (same split as the portfolio MCP). Successful calls return JSON text plus matching
 * `structuredContent` / `outputSchema`.
 *
 * Connects to:
 * - `mcpHttp.ts` serves it at POST /api/mcp/docs, with a Server Card at /api/mcp/docs/server-card.
 * - `docsMcpCard.ts` for identity and card. `markdown.ts` and `search.ts` supply data.
 */
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import {
  CallToolRequestSchema,
  ErrorCode,
  McpError,
  type CallToolResult,
} from "@modelcontextprotocol/sdk/types.js";
import { z } from "zod";
import { DOCS_MCP_INSTRUCTIONS, DOCS_MCP_SERVER_INFO } from "./docsMcpCard";
import { getAgentPage, listAgentPages } from "./markdown";
import { searchPayload } from "./search";

export * from "./docsMcpCard";

/** Tool result with JSON text and matching structuredContent. */
function structured(value: Record<string, unknown>): CallToolResult {
  return {
    content: [{ type: "text" as const, text: JSON.stringify(value, null, 2) }],
    structuredContent: value,
  };
}

/** Tool result flagged isError with a stable code in structuredContent. */
function toolError(message: string, code: string): CallToolResult {
  const payload = { error: { code, message } };
  return {
    isError: true,
    content: [{ type: "text" as const, text: `${code}: ${message}` }],
    structuredContent: payload,
  };
}

/** Human-readable summary of zod issues. */
function describeIssues(issues: z.core.$ZodIssue[]): string {
  return issues.map((issue) => `${issue.path.join(".") || "arguments"}: ${issue.message}`).join("; ");
}

const listPagesOutput = {
  pages: z.array(
    z.object({
      path: z.string(),
      title: z.string(),
      description: z.string(),
    }),
  ),
} as const;

const getPageOutput = {
  path: z.string(),
  title: z.string(),
  markdown: z.string(),
} as const;

const searchDocsOutput = {
  query: z.string(),
  match: z.string(),
  ranking: z.string(),
  results: z.array(
    z
      .object({
        id: z.string(),
        title: z.string(),
        summary: z.string().optional(),
        type: z.string().optional(),
        href: z.string().optional(),
        tags: z.array(z.string()).optional(),
      })
      .passthrough(),
  ),
  nextCursor: z.string().nullable(),
} as const;

type ToolShape = z.ZodRawShape;
type ToolRunner = (args: Record<string, unknown>) => CallToolResult | Promise<CallToolResult>;

/**
 * A new unconnected docs server. The caller attaches a transport.
 * Tools are read-only and use the published page list and search index.
 */
export function createDocsMcpServer() {
  const server = new McpServer({ ...DOCS_MCP_SERVER_INFO }, { instructions: DOCS_MCP_INSTRUCTIONS });
  const tools = new Map<string, { schema: z.ZodObject<ToolShape>; run: ToolRunner }>();

  const registerTool = <S extends ToolShape, O extends ToolShape>(
    name: string,
    config: {
      description: string;
      inputSchema: S;
      outputSchema: O;
      annotations: { readOnlyHint: boolean };
    },
    run: (args: z.infer<z.ZodObject<S>>) => CallToolResult | Promise<CallToolResult>,
  ) => {
    server.registerTool(name, config, run as never);
    tools.set(name, { schema: z.object(config.inputSchema), run: run as ToolRunner });
  };

  registerTool(
    "list_pages",
    {
      description:
        "List every published Markdown twin on ayushrai.site (path, title, description). Use this when you need an inventory of pages before fetching one with get_page. Same coverage as /llms.txt. Returns { pages: [{ path, title, description }] }.",
      inputSchema: {},
      outputSchema: listPagesOutput,
      annotations: { readOnlyHint: true },
    },
    async () =>
      structured({
        pages: listAgentPages().map((page) => ({
          path: page.path,
          title: page.title,
          description: page.description,
        })),
      }),
  );

  registerTool(
    "get_page",
    {
      description:
        "Return one published page as Markdown when you already know the site path (for example /about or /developers). Use after list_pages or a search hit. Returns { path, title, markdown }. Unknown paths return isError with code not_found.",
      inputSchema: {
        path: z
          .string()
          .describe("Site path such as /about or /developers, with or without a trailing slash"),
      },
      outputSchema: getPageOutput,
      annotations: { readOnlyHint: true },
    },
    async ({ path }) => {
      const page = getAgentPage(path.startsWith("/") ? path : `/${path}`);
      if (!page) return toolError(`No published page at ${path}.`, "not_found");
      return structured({ path: page.path, title: page.title, markdown: page.markdown });
    },
  );

  registerTool(
    "search_docs",
    {
      description:
        "Lexical search over the published site index when you need pages by keyword (work, products, projects, research, notes). Same ranking as GET /api/v1/search — not semantic. Returns { query, match, ranking, results, nextCursor }. Prefer short keywords over full sentences.",
      inputSchema: {
        query: z
          .string()
          .max(200)
          .describe("Search text. Empty returns the dialog's default first slice."),
        limit: z
          .number()
          .int()
          .min(1)
          .max(20)
          .optional()
          .describe("Maximum results to return (1–20). Defaults to the API default slice size."),
      },
      outputSchema: searchDocsOutput,
      annotations: { readOnlyHint: true },
    },
    async ({ query, limit }) => structured(searchPayload(query, { limit }) as Record<string, unknown>),
  );

  server.server.setRequestHandler(CallToolRequestSchema, async (request) => {
    const { name, arguments: rawArgs } = request.params;
    const tool = tools.get(name);
    if (!tool) {
      throw new McpError(
        ErrorCode.InvalidParams,
        `Unknown tool "${name}". Call tools/list for the available tools.`,
        { code: "unknown_tool", tools: [...tools.keys()] },
      );
    }
    const parsed = tool.schema.safeParse(rawArgs ?? {});
    if (!parsed.success) {
      throw new McpError(
        ErrorCode.InvalidParams,
        `Invalid arguments for ${name}: ${describeIssues(parsed.error.issues)}`,
        {
          code: "invalid_arguments",
          issues: parsed.error.issues.map((issue) => ({
            path: issue.path.join("."),
            message: issue.message,
          })),
        },
      );
    }
    return tool.run(parsed.data);
  });

  return server;
}
