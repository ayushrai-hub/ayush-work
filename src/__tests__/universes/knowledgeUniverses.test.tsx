/**
 * Tests for the 13 Personal Knowledge Universes (`/pov/*`) and their microsite satellites.
 *
 * Verifies registry integrity, prerender/sitemap/Markdown twin coverage for all 13 homes and
 * 39 satellites, the desktop "Others" dropdown in SiteHeader, and microsite rendering across
 * Home, About, Topics & Reading, and Notes & Projects pages.
 *
 * Connects to:
 * - `src/content/knowledgeUniverses.ts`
 * - `src/components/knowledge/KnowledgeUniverseLayout.tsx`
 * - `src/pages/KnowledgeUniversePage.tsx`, `UniverseAboutPage.tsx`, `UniverseTopicsPage.tsx`, `UniverseProjectsPage.tsx`
 * - `src/components/site/SiteHeader.tsx`
 */
import { describe, expect, it } from "vitest";
import { fireEvent, render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { axe } from "jest-axe";
import { AppRoutes } from "../../App";
import { ThemeProvider } from "../../contexts/ThemeContext";
import { knowledgeUniverses } from "../../content/universes/knowledgeUniverses";
import { prerenderRoutes, sitemapRoutes } from "../../lib/publicRoutes";
import { getAgentPage } from "../../lib/agent/markdown";

/** Renders the app at a target route inside MemoryRouter + ThemeProvider. */
function renderAt(path: string) {
  return render(
    <ThemeProvider>
      <MemoryRouter initialEntries={[path]}>
        <AppRoutes />
      </MemoryRouter>
    </ThemeProvider>,
  );
}

describe("Knowledge Universes registry & routes", () => {
  it("defines all 13 universes with unique slugs, satellite routes, and Markdown twins", () => {
    expect(knowledgeUniverses).toHaveLength(13);
    const slugs = new Set(knowledgeUniverses.map((u) => u.slug));
    expect(slugs.size).toBe(13);

    const prerendered = new Set(prerenderRoutes());
    const sitemap = new Set(sitemapRoutes());

    for (const u of knowledgeUniverses) {
      expect(u.path).toBe(`/pov/${u.slug}`);
      for (const route of [u.path, `${u.path}/about`, `${u.path}/topics`, `${u.path}/projects`]) {
        expect(prerendered.has(route)).toBe(true);
        expect(sitemap.has(route)).toBe(true);
      }
      expect(getAgentPage(u.path)?.title).toBe(u.title);
      expect(u.introduction.length).toBeGreaterThan(0);
      expect(u.coreTopics.length).toBeGreaterThan(0);
      expect(u.readingList.length).toBeGreaterThan(0);
      for (const rel of u.relatedSlugs) {
        expect(slugs.has(rel)).toBe(true);
      }
    }
  });
});

describe("Others dropdown navigation", () => {
  it("opens the Others dropdown with all 13 /pov/* links, closes on Escape, and passes axe", async () => {
    const { container } = renderAt("/");
    const othersGroup = await screen.findByRole("group", { name: "Others" }, { timeout: 5000 });
    const header = container.querySelector("header") as HTMLElement;
    const trigger = within(othersGroup).getByRole("button", { name: /Others/i });
    expect(trigger).toHaveAttribute("aria-expanded", "false");

    fireEvent.click(trigger);
    expect(trigger).toHaveAttribute("aria-expanded", "true");

    for (const u of knowledgeUniverses) {
      const link = within(othersGroup).getByRole("link", { name: u.title });
      expect(link).toHaveAttribute("href", `/pov/${u.slug}`);
    }

    expect(await axe(header)).toHaveNoViolations();

    fireEvent.keyDown(document, { key: "Escape" });
    expect(trigger).toHaveAttribute("aria-expanded", "false");
    expect(trigger).toHaveFocus();
  });
});

describe("KnowledgeUniverse microsite rendering", () => {
  it("renders AI Evaluation Engineering with verified experience and interactive filtering", async () => {
    renderAt("/pov/ai-evals");
    expect(
      await screen.findByRole("heading", { level: 1, name: "AI Evaluation Engineering" }, { timeout: 5000 }),
    ).toBeInTheDocument();
    expect(screen.getAllByText(/WootzApp/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/Caudal AI/i).length).toBeGreaterThan(0);

    const filterInput = screen.getByPlaceholderText(/Filter AI Evals topics/i);
    fireEvent.change(filterInput, { target: { value: "browser" } });
    expect(screen.getByText(/Browser and computer-use agent evaluations/i)).toBeInTheDocument();
  });

  it("renders Inference Engineering honestly as a public learning universe and redirects /pow/ alias", async () => {
    renderAt("/pow/inference-engineering");
    expect(
      await screen.findByRole("heading", { level: 1, name: "Inference Engineering" }, { timeout: 5000 }),
    ).toBeInTheDocument();
    expect(screen.getAllByText(/Public learning universe/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/PagedAttention/i).length).toBeGreaterThan(0);
  });

  it("renders dedicated microsite chrome and satellite pages (/about, /topics, /projects)", async () => {
    const { unmount } = renderAt("/pov/ai-evals/about");
    expect(
      await screen.findByRole("heading", { level: 1, name: /Ayush Rai — AI Evaluation Engineering/i }, { timeout: 5000 }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("navigation", { name: "AI Evaluation Engineering navigation" }),
    ).toBeInTheDocument();
    unmount();

    const topicsRender = renderAt("/pov/inference-engineering/topics");
    expect(
      await screen.findByRole("heading", { level: 1, name: "Topics & Reading" }, { timeout: 5000 }),
    ).toBeInTheDocument();
    expect(screen.getAllByText(/PagedAttention/i).length).toBeGreaterThan(0);
    topicsRender.unmount();

    renderAt("/pov/web4/projects");
    expect(
      await screen.findByRole("heading", { level: 1, name: "Notes, Projects & Deep Dives" }, { timeout: 5000 }),
    ).toBeInTheDocument();
    expect(screen.getByText(/Agent-Readable Portfolio Surfaces/i)).toBeInTheDocument();
  });
});
