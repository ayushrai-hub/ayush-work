/**
 * Ensures every product and project slug has a registered interactive workflow.
 */
import { describe, expect, it } from "vitest";
import { products } from "../../content/portfolio/products";
import { projects } from "../../content/portfolio/projects";
import { getWorkflowBySlug, workflowDocuments, workflowSlugs } from "../../content/workflows/registry";

/** Full /products + /projects workflow coverage. */
describe("workflow coverage", () => {
  it("registers a unique workflow for every product", () => {
    for (const product of products) {
      const doc = getWorkflowBySlug(product.slug);
      expect(doc, `missing workflow for product ${product.slug}`).toBeDefined();
      expect(doc?.productSlug).toBe(product.slug);
      expect(doc?.nodes.length).toBeGreaterThan(0);
      expect(doc?.edges.length).toBeGreaterThan(0);
    }
  });

  it("registers a unique workflow for every project including archives", () => {
    for (const project of projects) {
      const doc = getWorkflowBySlug(project.slug);
      expect(doc, `missing workflow for project ${project.slug}`).toBeDefined();
      expect(doc?.productSlug).toBe(project.slug);
      expect(doc?.nodes.length).toBeGreaterThan(0);
      expect(doc?.edges.length).toBeGreaterThan(0);
    }
  });

  it("keeps one document per slug with connected edges", () => {
    const slugs = workflowSlugs();
    expect(new Set(slugs).size).toBe(slugs.length);
    expect(workflowDocuments.length).toBe(
      new Set([...products.map((p) => p.slug), ...projects.map((p) => p.slug)]).size,
    );

    for (const doc of workflowDocuments) {
      const nodeIds = new Set(doc.nodes.map((node) => node.id));
      for (const edge of doc.edges) {
        expect(nodeIds.has(edge.source), `${doc.id} edge ${edge.id} bad source`).toBe(true);
        expect(nodeIds.has(edge.target), `${doc.id} edge ${edge.id} bad target`).toBe(true);
      }
      for (const node of doc.nodes) {
        expect(doc.positions[node.id], `${doc.id} missing position for ${node.id}`).toBeDefined();
      }
    }
  });
});
