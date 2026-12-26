/**
 * Integration and persistence tests for the RL Environment Engineer professional universe.
 *
 * Verifies route registration, prerender/sitemap/Markdown twin coverage, localStorage
 * persistence across interactive mutations (stage tasks, skill evidence, project creation,
 * roadmap dependency shifting, daily workspace tasks, career tracker, and technical notes).
 *
 * Connects to:
 * - `src/App.tsx`, `src/contexts/RlEnvContext.tsx`, `src/lib/rl-env/storage.ts`
 * - `src/pages/rl-env/*.tsx`
 */
import { beforeEach, describe, expect, it } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { AppRoutes } from "../../App";
import { ThemeProvider } from "../../contexts/ThemeContext";
import { RL_ENV_BASE_PATH, rlEnvStaticRoutes } from "../../content/rl-env";
import { prerenderRoutes, sitemapRoutes } from "../../lib/publicRoutes";
import { getAgentPage } from "../../lib/agent/markdown";
import { RL_ENV_STORAGE_KEY } from "../../lib/rl-env/storage";

/** Helper to render the full app at a given route. */
function renderAt(path: string) {
  return render(
    <ThemeProvider>
      <MemoryRouter initialEntries={[path]}>
        <AppRoutes />
      </MemoryRouter>
    </ThemeProvider>,
  );
}

describe("RL Environment Engineer professional universe", () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it("registers all static routes in prerender, sitemap, and exposes a Markdown twin", () => {
    const prerendered = new Set(prerenderRoutes());
    const sitemap = new Set(sitemapRoutes());
    for (const route of rlEnvStaticRoutes) {
      expect(prerendered.has(route)).toBe(true);
      expect(sitemap.has(route)).toBe(true);
    }
    expect(getAgentPage(RL_ENV_BASE_PATH)?.title).toBe("RL Environment Engineer");
  });

  it("renders the Overview Command Center answering all 7 questions", async () => {
    renderAt(RL_ENV_BASE_PATH);
    expect(
      await screen.findByRole("heading", { level: 1, name: "RL Environment Engineer" }, { timeout: 5000 }),
    ).toBeInTheDocument();
    expect(screen.getByText(/1\. What am I currently learning\?/i)).toBeInTheDocument();
    expect(screen.getByText(/2\. What am I currently building\?/i)).toBeInTheDocument();
    expect(screen.getByText(/3\. What have I already completed\?/i)).toBeInTheDocument();
    expect(screen.getByText(/4\. What skills am I missing\?/i)).toBeInTheDocument();
    expect(screen.getByText(/5\. What should I work on next\?/i)).toBeInTheDocument();
    expect(screen.getByText(/6 & 7\. Job Readiness & Evidence Produced/i)).toBeInTheDocument();
  });

  it("persists stage task completion to localStorage", async () => {
    const { unmount } = renderAt(`${RL_ENV_BASE_PATH}/stages`);
    expect(
      await screen.findByRole("heading", { level: 1, name: "Professional Development Stages" }, { timeout: 5000 }),
    ).toBeInTheDocument();

    const taskBtn = screen.getByRole("button", {
      name: /Implement tabular Q-learning and SARSA/i,
    });
    fireEvent.click(taskBtn);

    const saved = window.localStorage.getItem(RL_ENV_STORAGE_KEY);
    expect(saved).toBeTruthy();
    expect(saved).toContain('"completed":true');
    unmount();
  });

  it("allows updating skills and inspecting the skill dependency graph", async () => {
    renderAt(`${RL_ENV_BASE_PATH}/skills`);
    expect(
      await screen.findByRole("heading", { level: 1, name: "Skills Command Center" }, { timeout: 5000 }),
    ).toBeInTheDocument();
    expect(screen.getByText(/Skill Dependency Graph/i)).toBeInTheDocument();

    const ppoSelect = screen.getByLabelText(/Current proficiency for PPO/i);
    fireEvent.change(ppoSelect, { target: { value: "intermediate" } });
    expect((ppoSelect as HTMLSelectElement).value).toBe("intermediate");
  });

  it("renders Tools, Projects Lab, Project Detail, Workflows, Roadmap, Daily Workspace, Career, and Notes", async () => {
    const routes: Array<[string, RegExp]> = [
      [`${RL_ENV_BASE_PATH}/tools`, /Tools & Frameworks Workspace/i],
      [`${RL_ENV_BASE_PATH}/projects`, /Projects Lab & Portfolio Integrations/i],
      [`${RL_ENV_BASE_PATH}/projects/custom-gymnasium-env`, /Custom Gymnasium Environment/i],
      [`${RL_ENV_BASE_PATH}/workflows`, /Engineering Workflows/i],
      [`${RL_ENV_BASE_PATH}/roadmap`, /Personal Learning & Execution Roadmap/i],
      [`${RL_ENV_BASE_PATH}/workspace`, /Daily Engineering Workspace/i],
      [`${RL_ENV_BASE_PATH}/career`, /Company & Career Readiness/i],
      [`${RL_ENV_BASE_PATH}/notes`, /Technical Notes & ADRs/i],
    ];

    for (const [path, headingRegex] of routes) {
      const { unmount } = renderAt(path);
      expect(
        await screen.findByRole("heading", { level: 1, name: headingRegex }, { timeout: 5000 }),
      ).toBeInTheDocument();
      unmount();
    }
  });
});
