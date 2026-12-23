/**
 * Guards workflow registry: eligible slugs, RevenueRoles sources, edge integrity.
 */
import { describe, expect, it } from "vitest";
import {
  getWorkflowBySlug,
  revenuerolesWorkflow,
  workflowDocuments,
  workflowSlugs,
} from "../../content/workflows/revenuerolesWorkflow";

/** Site-wide workflow registry contracts. */
describe("workflow registry", () => {
  it("registers core engineering systems and full product/project inventory", () => {
    const slugs = workflowSlugs();
    expect(slugs).toContain("revenueroles");
    expect(slugs).toContain("gtm-strato");
    expect(slugs).toContain("revenue-intelligence-engine");
    expect(slugs).toContain("medvoice");
    expect(slugs).toContain("praful-h");
    expect(slugs).toContain("ayushmushrooms");
    expect(getWorkflowBySlug("gtm-strato")?.id).toBe("gtm-strato-icp");
  });

  it("keeps every edge endpoint on a declared node for all workflows", () => {
    for (const doc of workflowDocuments) {
      const ids = new Set(doc.nodes.map((node) => node.id));
      for (const edge of doc.edges) {
        expect(ids.has(edge.source), `${doc.id} missing ${edge.source}`).toBe(true);
        expect(ids.has(edge.target), `${doc.id} missing ${edge.target}`).toBe(true);
      }
      for (const node of doc.nodes) {
        expect(doc.positions[node.id], `${doc.id} missing position for ${node.id}`).toBeTruthy();
      }
    }
  });
});

/** RevenueRoles-specific source set. */
describe("RevenueRoles workflow", () => {
  it("includes the four published ATS/public sources and omits YC Jobs", () => {
    const sourceIds = revenuerolesWorkflow.nodes
      .filter((node) => node.kind === "source")
      .map((node) => node.id)
      .sort();
    expect(sourceIds).toEqual(["ashby", "greenhouse", "lever", "remoteok"]);
    expect(revenuerolesWorkflow.nodes.some((node) => /yc/i.test(node.id))).toBe(false);
  });

  it("covers the verified DECV and publish path", () => {
    const ids = new Set(revenuerolesWorkflow.nodes.map((node) => node.id));
    for (const required of [
      "discovery",
      "normalize",
      "extract",
      "classify",
      "verify",
      "dedupe",
      "supabase",
      "frontend",
    ]) {
      expect(ids.has(required)).toBe(true);
    }
  });
});
