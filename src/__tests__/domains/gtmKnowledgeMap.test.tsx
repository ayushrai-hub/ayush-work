/**
 * Tests the 12-domain GTM Knowledge Map across `/gtm-knowledge-map`, `/gtm`, `/`,
 * Markdown twins, sitemap, prerender list, and search index.
 *
 * Connects to:
 * - src/content/domains/gtmKnowledgeMap.ts
 * - src/components/gtm/GtmKnowledgeMap.tsx
 * - src/pages/gtm/GtmKnowledgeMapPage.tsx, src/pages/gtm/GtmPage.tsx, src/pages/main/HomePage.tsx
 * - src/lib/agent/markdown.ts, src/lib/publicRoutes.ts, src/content/core/searchIndex.ts
 */
import { fireEvent, render, screen } from "@testing-library/react";
import { HelmetProvider } from "react-helmet-async";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import { AppRoutes } from "../../App";
import {
  GTM_KNOWLEDGE_MAP_PATH,
  gtmKnowledgeDomains,
  gtmKnowledgeMapMeta,
  searchIndex,
} from "../../content";
import { ThemeProvider } from "../../contexts/ThemeContext";
import { buildAgentModeDocument } from "../../lib/agent/agentMode";
import { renderPageMarkdown } from "../../lib/agent/markdown";
import { renderSchemaFeed } from "../../lib/agent/schemaFeed";
import { searchPayload } from "../../lib/agent/search";
import { prerenderRoutes, sitemapRoutes } from "../../lib/publicRoutes";

/** Renders AppRoutes at a given path with HelmetProvider and ThemeProvider. */
async function renderRoute(path: string, headingName: string) {
  if (path === GTM_KNOWLEDGE_MAP_PATH) {
    await import("../../pages/gtm/GtmKnowledgeMapPage");
  } else if (path === "/gtm") {
    await import("../../pages/gtm/GtmPage");
  } else if (path === "/") {
    await import("../../pages/main/HomePage");
  }
  render(
    <HelmetProvider>
      <ThemeProvider>
        <MemoryRouter initialEntries={[path]}>
          <AppRoutes />
        </MemoryRouter>
      </ThemeProvider>
    </HelmetProvider>,
  );
  return screen.findByRole("heading", { level: 1, name: headingName }, { timeout: 5000 });
}

describe("GTM knowledge map", () => {
  it("contains all 12 numbered domains from business fundamentals to technical execution", () => {
    expect(gtmKnowledgeDomains).toHaveLength(12);
    expect(gtmKnowledgeDomains.map((d) => d.number)).toEqual([
      "01",
      "02",
      "03",
      "04",
      "05",
      "06",
      "07",
      "08",
      "09",
      "10",
      "11",
      "12",
    ]);
    expect(gtmKnowledgeDomains[0]?.title).toBe("GTM Fundamentals");
    expect(gtmKnowledgeDomains[11]?.title).toBe("GTM Analytics & Experimentation");
  });

  it("renders the standalone /gtm-knowledge-map page with all 12 domains and working filters", async () => {
    expect(
      await renderRoute(GTM_KNOWLEDGE_MAP_PATH, gtmKnowledgeMapMeta.title),
    ).toBeInTheDocument();

    for (const domain of gtmKnowledgeDomains) {
      expect(
        screen.getByRole("heading", { level: 3, name: domain.title }),
      ).toBeInTheDocument();
    }

    // Filter by phase
    fireEvent.click(screen.getByRole("button", { name: /Engineering, retention & analytics/i }));
    expect(screen.getByRole("heading", { level: 3, name: "GTM Engineering & Automation" })).toBeInTheDocument();
    expect(screen.queryByRole("heading", { level: 3, name: "GTM Fundamentals" })).toBeNull();

    // Reset to all and filter by topic query
    fireEvent.click(screen.getByRole("button", { name: /^All \(12\)$/i }));
    const input = screen.getByRole("searchbox", {
      name: /Filter GTM knowledge map domains and topics/i,
    });
    fireEvent.change(input, { target: { value: "MEDDIC" } });
    expect(screen.getByRole("heading", { level: 3, name: "Sales Process & Enablement" })).toBeInTheDocument();
    expect(screen.queryByRole("heading", { level: 3, name: "GTM Fundamentals" })).toBeNull();
  }, 15000);

  it("renders the GTM knowledge map section inside /gtm", async () => {
    expect(await renderRoute("/gtm", "GTM engineering")).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 2, name: new RegExp(gtmKnowledgeMapMeta.title, "i") }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 3, name: "GTM Engineering & Automation" }),
    ).toBeInTheDocument();
  }, 15000);

  it("links to /gtm-knowledge-map from the main homepage", async () => {
    expect(await renderRoute("/", "Ayush Rai")).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 2, name: new RegExp(gtmKnowledgeMapMeta.title, "i") }),
    ).toBeInTheDocument();
    const mapLinks = screen.getAllByRole("link", { name: /GTM knowledge map/i });
    expect(mapLinks.some((link) => link.getAttribute("href") === GTM_KNOWLEDGE_MAP_PATH)).toBe(true);
  }, 15000);

  it("publishes Markdown twins, prerendered route, sitemap entry, and search index entry", () => {
    const mapMd = renderPageMarkdown(GTM_KNOWLEDGE_MAP_PATH) ?? "";
    expect(mapMd).toContain("12 domains you must understand");
    expect(mapMd).toContain("### 01. GTM Fundamentals");
    expect(mapMd).toContain("### 12. GTM Analytics & Experimentation");
    expect(mapMd).toContain("waterfall enrichment");

    const gtmMd = renderPageMarkdown("/gtm") ?? "";
    expect(gtmMd).toContain("## The GTM knowledge map");
    expect(gtmMd).toContain("GTM Engineering & Automation");

    expect(prerenderRoutes()).toContain(GTM_KNOWLEDGE_MAP_PATH);
    expect(sitemapRoutes()).toContain(GTM_KNOWLEDGE_MAP_PATH);
    expect(searchIndex.some((item) => item.href === GTM_KNOWLEDGE_MAP_PATH)).toBe(true);
  });

  it("exposes the GTM knowledge map across agent-mode JSON, schema feed, index.md, and topic search", () => {
    const agentMode = buildAgentModeDocument();
    expect(agentMode.pages.gtmKnowledgeMap).toMatch(/\/gtm-knowledge-map\/$/);
    expect(agentMode.markdown.gtmKnowledgeMap).toMatch(/\/gtm-knowledge-map\.md$/);

    const feed = renderSchemaFeed();
    expect(feed).toContain(`"${gtmKnowledgeMapMeta.title}"`);
    expect(feed).toContain(`"DefinedTerm"`);
    expect(feed).toContain(`"GTM Engineering & Automation"`);

    const homeMd = renderPageMarkdown("/") ?? "";
    expect(homeMd).toContain(`## ${gtmKnowledgeMapMeta.title}`);
    expect(homeMd).toContain("My predictions for GTM in 2027");

    const meddicHits = searchPayload("MEDDIC").results;
    expect(meddicHits.some((item) => item.href === GTM_KNOWLEDGE_MAP_PATH)).toBe(true);
    const waterfallHits = searchPayload("waterfall enrichment").results;
    expect(waterfallHits.some((item) => item.href === GTM_KNOWLEDGE_MAP_PATH)).toBe(true);
  });
});
