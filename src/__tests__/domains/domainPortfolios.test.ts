/**
 * Guards domain portfolio satellites: every POW microsite has portfolio content
 * and prerendered About / Skills / Projects routes.
 */
import { describe, expect, it } from "vitest";
import { domainPortfolios, getDomainPortfolio } from "../../content/domains/domainPortfolios";
import { powMicrositeDomains } from "../../content/domains/engineeringDomains";
import { prerenderRoutes, sitemapRoutes } from "../../lib/publicRoutes";
import { getAgentPage } from "../../lib/agent/markdown";

describe("domainPortfolios", () => {
  it("covers every POW microsite domain", () => {
    for (const domain of powMicrositeDomains) {
      const portfolio = getDomainPortfolio(domain.id);
      expect(portfolio, domain.id).toBeDefined();
      expect(portfolio!.toolGroups.length).toBeGreaterThan(0);
      expect(portfolio!.projects.length).toBeGreaterThan(0);
      expect(portfolio!.workflow.stages.length).toBe(6);
      expect(portfolio!.domainCards.length).toBeGreaterThan(0);
    }
    expect(Object.keys(domainPortfolios).sort()).toEqual(
      [...powMicrositeDomains.map((d) => d.id)].sort(),
    );
  });

  it("prerenders and markdown-twins every satellite route", () => {
    const prerendered = new Set(prerenderRoutes());
    const sitemap = new Set(sitemapRoutes());
    for (const domain of powMicrositeDomains) {
      for (const kind of ["about", "skills", "projects"] as const) {
        const path = `${domain.homePath}/${kind}`;
        expect(prerendered.has(path), path).toBe(true);
        expect(sitemap.has(path), path).toBe(true);
        expect(getAgentPage(path)?.path).toBe(path);
      }
    }
  });
});
