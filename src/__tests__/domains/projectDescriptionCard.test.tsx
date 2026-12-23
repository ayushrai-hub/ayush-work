/**
 * ProjectDescriptionCard: category tones and preserved archive links.
 */
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import ProjectDescriptionCard, {
  archiveCardFromProduct,
  archiveCardFromProject,
  archiveCardFromWork,
  toneForProductCategory,
  toneForProjectCategory,
  toneForWorkType,
} from "../../components/editorial/ProjectDescriptionCard";
import type { Product, Project, WorkItem } from "../../content";

const sampleProject: Project = {
  slug: "sample-tool",
  title: "Sample Tool",
  summary: "A full summary that must remain intact on the card surface.",
  type: "project",
  category: "tooling",
  status: "active",
  yearStart: 2025,
  yearEnd: "present",
  technologies: ["TypeScript"],
  links: {
    github: "https://github.com/ayushrai-hub/sample",
    demo: "https://example.com/demo",
  },
  relatedWorkSlug: "sample-tool",
};

const sampleWork = {
  slug: "revenueroles",
  title: "RevenueRoles",
  summary: "Case study summary stays intact.",
  type: "product" as const,
  status: "shipped" as const,
  yearStart: 2025,
  yearEnd: "present" as const,
  technologies: [],
  problem: "",
  context: "",
  role: "",
  thinking: "",
  execution: "",
  outcome: "",
  lessons: [],
  selected: true,
  links: { github: "https://github.com/ayushrai-hub/rr" },
} satisfies WorkItem;

const sampleProduct = {
  slug: "agenyra",
  title: "AGENYRA",
  summary: "Product summary stays intact.",
  stage: "mvp" as const,
  stageExplanation: "MVP",
  category: "platform" as const,
  audience: [],
  architecture: {},
  openQuestions: [],
  problem: "",
  approach: "",
  log: [],
  demoUrl: "https://example.com/agenyra",
  githubUrl: "https://github.com/ayushrai-hub/agenyra",
} satisfies Product;

describe("tone helpers", () => {
  it("maps project, work, and product categories to gtm-stage tones", () => {
    expect(toneForProjectCategory("data")).toBe("gtm-stage--intel");
    expect(toneForProjectCategory("client")).toBe("gtm-stage--outbound");
    expect(toneForWorkType("product")).toBe("gtm-stage--agents");
    expect(toneForWorkType("project")).toBe("gtm-stage--intel");
    expect(toneForProductCategory("enterprise")).toBe("gtm-stage--outbound");
    expect(toneForProductCategory("platform")).toBe("gtm-stage--discovery");
  });
});

describe("ProjectDescriptionCard", () => {
  it("renders project, work, and product archive cards with preserved links", () => {
    const { container, rerender } = render(
      <MemoryRouter>
        <ProjectDescriptionCard card={archiveCardFromProject(sampleProject)} />
      </MemoryRouter>,
    );

    expect(container.querySelector("article")?.className).toContain("gtm-stage--discovery");
    expect(screen.getByText(sampleProject.summary)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "GitHub" })).toHaveAttribute(
      "href",
      sampleProject.links?.github,
    );

    rerender(
      <MemoryRouter>
        <ProjectDescriptionCard card={archiveCardFromWork(sampleWork)} />
      </MemoryRouter>,
    );
    expect(screen.getByRole("link", { name: sampleWork.title })).toHaveAttribute(
      "href",
      "/work/revenueroles",
    );
    expect(screen.getByText(sampleWork.summary)).toBeInTheDocument();

    rerender(
      <MemoryRouter>
        <ProjectDescriptionCard card={archiveCardFromProduct(sampleProduct)} />
      </MemoryRouter>,
    );
    expect(screen.getByRole("link", { name: sampleProduct.title })).toHaveAttribute(
      "href",
      "/products/agenyra",
    );
    expect(screen.getByRole("link", { name: "Demo" })).toHaveAttribute(
      "href",
      sampleProduct.demoUrl,
    );
  });
});
