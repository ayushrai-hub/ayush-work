/**
 * Featured homepage case studies: five proofs, real links only, Loom slots honest.
 */
import { describe, expect, it } from "vitest";
import { getLoomSlot, homeFeaturedProofs, homeGtm } from "../../content";

describe("homeFeaturedProofs case studies", () => {
  it("returns exactly five featured systems in homepage order", () => {
    const cards = homeFeaturedProofs();
    expect(cards).toHaveLength(5);
    expect(cards.map((card) => card.slug)).toEqual(
      homeGtm.featuredSlugs.map((entry) => entry.slug),
    );
  });

  it("gives every card a Loom slot without inventing recordings", () => {
    for (const card of homeFeaturedProofs()) {
      const slot = getLoomSlot(card.loomId);
      expect(slot).toBeDefined();
      expect(card.loom?.id).toBe(card.loomId);
      if (card.loomId === "gtm-strato") {
        expect(card.loom?.url).toContain("loom.com/share/");
      }
      if (card.slug === "revenueroles") {
        expect(card.loomId).toBe("revenueroles-pipeline");
        expect(card.loom?.url).toContain("f06ae556258f44cf93edadb950635628");
        expect(card.loom?.thumbnail).toBe("/images/work/loom-revenueroles-pipeline.gif");
      }
    }
    expect(getLoomSlot("revenueroles")?.url).toBeUndefined();
  });

  it("only exposes demo and GitHub URLs that exist on the source records", () => {
    const cards = homeFeaturedProofs();
    const revenueroles = cards.find((card) => card.slug === "revenueroles");
    expect(revenueroles?.demoUrl).toBe("https://revenueroles.in");
    expect(revenueroles?.githubUrl).toContain("RevenueRoles");
    expect(revenueroles?.image.src).toBe("/images/ssdd/job-table.webp");

    const strato = cards.find((card) => card.slug === "gtm-strato");
    expect(strato?.demoUrl).toBeUndefined();
    expect(strato?.githubUrl).toContain("GTM-Strato");
    expect(strato?.image.src).toBe("/images/work/loom-gtm-strato.jpg");
    expect(strato?.loom?.thumbnail).toBe("/images/work/loom-gtm-strato.jpg");
    expect(strato?.loom?.enhancedThumbnail).toBe("/images/work/loom-gtm-strato.gif");
  });
});
