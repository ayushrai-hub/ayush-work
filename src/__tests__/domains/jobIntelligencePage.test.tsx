/**
 * Renders the job-intelligence case study and the RevenueRoles product page.
 *
 * Confirms the gallery slots, the related link, and that each Loom embed URL
 * belongs to that page.
 */
import { fireEvent, render, screen } from "@testing-library/react";
import { HelmetProvider } from "react-helmet-async";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import { AppRoutes } from "../../App";
import { ThemeProvider } from "../../contexts/ThemeContext";
import { renderPageMarkdown } from "../../lib/agent/markdown";

const JOB_EMBED = "https://www.loom.com/embed/2aa079d420e34d0cafd620f0c7a9f024";
const PIPELINE_EMBED = "https://www.loom.com/embed/f06ae556258f44cf93edadb950635628";

/** Renders the routed page and waits for its h1. */
async function renderPath(path: string, heading: string) {
  await import("../../pages/portfolio/WorkDetailPage");
  await import("../../pages/portfolio/ProductDetailPage");
  render(
    <HelmetProvider>
      <ThemeProvider>
        <MemoryRouter initialEntries={[path]}>
          <AppRoutes />
        </MemoryRouter>
      </ThemeProvider>
    </HelmetProvider>,
  );
  return screen.findByRole("heading", { level: 1, name: heading }, { timeout: 5000 });
}

describe("job intelligence and RevenueRoles pages", () => {
  it("shows the job-intelligence walkthrough, slots, and RevenueRoles link", async () => {
    await renderPath(
      "/work/job-intelligence-pipeline",
      "AI-Powered Job Intelligence & Lead Generation Pipeline",
    );
    expect(screen.getByText(/GTM Engineering · AI Automation/)).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /View larger: Daily leads automation sheet/ }),
    ).toBeInTheDocument();
    const frame = screen.getByTitle("Job Intelligence Pipeline for GTM Prospecting");
    expect(frame).toHaveAttribute("src", JOB_EMBED);
    expect(screen.queryByTitle("Building Unified GTM Job Data Pipelines")).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Decision-makers" }));
    expect(screen.getByRole("button", { name: "Decision-makers" })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    expect(
      screen.getByText("Screenshot slot for decision-maker research. Add the file, then set src."),
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "RevenueRoles" })).toHaveAttribute(
      "href",
      "/work/revenueroles",
    );
  });

  it("shows the RevenueRoles data-pipeline video on the product page", async () => {
    await renderPath("/products/revenueroles", "RevenueRoles");
    const frame = screen.getByTitle("Building Unified GTM Job Data Pipelines");
    expect(frame).toHaveAttribute("src", PIPELINE_EMBED);
    expect(screen.getByRole("link", { name: /Job Intelligence/ })).toHaveAttribute(
      "href",
      "/work/job-intelligence-pipeline",
    );
  });

  it("publishes each walkthrough on that record’s Markdown twin", () => {
    const job = renderPageMarkdown("/work/job-intelligence-pipeline") ?? "";
    const revenue = renderPageMarkdown("/work/revenueroles") ?? "";
    const product = renderPageMarkdown("/products/revenueroles") ?? "";
    expect(job).toContain("2aa079d420e34d0cafd620f0c7a9f024");
    expect(job).not.toContain("f06ae556258f44cf93edadb950635628");
    expect(revenue).toContain("f06ae556258f44cf93edadb950635628");
    expect(revenue).not.toContain("2aa079d420e34d0cafd620f0c7a9f024");
    expect(product).toContain("f06ae556258f44cf93edadb950635628");
    expect(product).toContain("/work/job-intelligence-pipeline");
  });
});
