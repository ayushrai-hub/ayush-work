/**
 * Guards the universal project showcase adapters and workflow slug resolution.
 */
import { describe, expect, it } from "vitest";
import { getDomainPortfolio } from "../../content/domains/domainPortfolios";
import {
  fromDomainProject,
  fromProduct,
  resolveWorkflowSlug,
} from "../../content/core/universalProject";
import { products } from "../../content/portfolio/products";
import { getWorkflowBySlug } from "../../content/workflows/registry";

describe("universal project adapters", () => {
  it("resolves registered workflow slugs from id and href", () => {
    expect(resolveWorkflowSlug({ id: "gtm-strato" })).toBe("gtm-strato");
    expect(resolveWorkflowSlug({ href: "/work/revenueroles" })).toBe("revenueroles");
    expect(resolveWorkflowSlug({ id: "not-a-real-slug" })).toBeUndefined();
  });

  it("maps ML domain projects to cards with workflow when registered", () => {
    const portfolio = getDomainPortfolio("ml");
    expect(portfolio).toBeDefined();
    const cards = portfolio!.projects.map((project, index) =>
      fromDomainProject(project, index),
    );
    expect(cards.length).toBeGreaterThan(0);
    expect(cards.every((card) => card.problem && card.solution)).toBe(true);
    const withWorkflow = cards.filter(
      (card) => card.workflowSlug && getWorkflowBySlug(card.workflowSlug),
    );
    expect(withWorkflow.length).toBeGreaterThan(0);
  });

  it("attaches the recorded walkthroughs and captures to listed GTM projects", () => {
    const fde = getDomainPortfolio("fde");
    const revenue = fde?.projects.find((project) => project.id === "revenueroles");
    const job = fde?.projects.find((project) => project.id === "job-intelligence-pipeline");
    expect(revenue?.loomId).toBe("revenueroles-pipeline");
    expect(revenue?.gallerySrcs).toContain("/images/projects/revenueroles/repository.webp");
    expect(job?.loomId).toBe("job-intelligence-pipeline");
    expect(job?.imageSrc).toBe("/images/projects/job-intelligence/pipeline.webp");
    const card = fromDomainProject(revenue!, 0);
    expect(card.loomId).toBe("revenueroles-pipeline");
    expect(card.gallerySrcs).toContain("/images/ssdd/job-table.webp");
  });

  it("maps products to /products/:slug case-study hrefs", () => {
    const card = fromProduct(products[0]!, 0);
    expect(card.href).toBe(`/products/${products[0]!.slug}`);
    expect(card.workflowSlug).toBe(products[0]!.slug);
  });
});
