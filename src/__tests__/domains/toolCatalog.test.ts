/**
 * Guards the GTM tool catalog: original stack preserved; extended directory present.
 */
import { describe, expect, it } from "vitest";
import { homeGtm } from "../../content/domains/homeGtm";

const ORIGINAL_GROUP_IDS = [
  "intelligence",
  "outbound",
  "automation",
  "ai-dev",
  "engineering",
  "craft",
] as const;

/** Tool catalog additive expansion contracts. */
describe("tool catalog", () => {
  it("preserves every original category and tool name", () => {
    const ids = homeGtm.toolGroups.map((group) => group.id);
    for (const id of ORIGINAL_GROUP_IDS) {
      expect(ids).toContain(id);
    }
    const intelligence = homeGtm.toolGroups.find((group) => group.id === "intelligence");
    expect(intelligence?.items.map((item) => item.name)).toEqual([
      "Clay",
      "Claygent",
      "Apollo",
      "Sales Navigator",
      "11x",
      "Overloop",
      "Common Room",
      "6sense",
      "Unify",
    ]);
    const engineering = homeGtm.toolGroups.find((group) => group.id === "engineering");
    expect(engineering?.items.some((item) => item.name === "TypeScript")).toBe(true);
    expect(engineering?.items.some((item) => item.name === "Next.js")).toBe(true);
  });

  it("adds consolidated extended GTM categories", () => {
    const titles = homeGtm.toolGroups.map((group) => group.title);
    expect(titles).toContain("Company and contact databases");
    expect(titles).toContain("Data orchestration and infrastructure");
    expect(titles).toContain("CRM and lead routing");
    expect(titles).toContain("Sequencers");
    expect(titles).toContain("Content and newsletters");
    expect(titles).toContain("AI sales assistants and GTM intelligence");
    expect(titles).toContain("Web search and extraction");
    expect(titles).toContain("Deal room");
  });

  it("keeps Clay in multiple extended categories on purpose", () => {
    const clayGroups = homeGtm.toolGroups.filter((group) =>
      group.items.some((item) => item.name === "Clay"),
    );
    expect(clayGroups.length).toBeGreaterThanOrEqual(4);
  });
});
