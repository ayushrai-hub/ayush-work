/**
 * Guards the engineering domain registry: every POW menu destination maps to a domain home.
 */
import { describe, expect, it } from "vitest";
import {
  engineeringDomains,
  getDomainByPathname,
  powMicrositeDomains,
} from "../../content/domains/engineeringDomains";
import { powMenu } from "../../content/pow/powPages";

describe("engineeringDomains", () => {
  it("registers GTM and AI outside the POW microsite layout", () => {
    expect(engineeringDomains.find((d) => d.id === "gtm")?.layout).toBe("main-site");
    expect(engineeringDomains.find((d) => d.id === "ai-engineering")?.layout).toBe(
      "ai-microsite",
    );
    expect(powMicrositeDomains.every((d) => d.layout === "pow-microsite")).toBe(true);
  });

  it("maps every POW menu entry to a registered home path", () => {
    const homes = new Set(engineeringDomains.map((d) => d.homePath));
    for (const item of powMenu) {
      expect(homes.has(item.to)).toBe(true);
    }
  });

  it("resolves FDE home and RELAY child to the FDE domain", () => {
    expect(getDomainByPathname("/pow/fde")?.id).toBe("fde");
    expect(getDomainByPathname("/pow/fde/relay")?.id).toBe("fde");
  });

  it("gives every POW microsite About, Skills, and Projects satellites", () => {
    for (const domain of powMicrositeDomains) {
      const paths = domain.nav.map((item) => item.to);
      expect(paths).toContain(`${domain.homePath}/about`);
      expect(paths).toContain(`${domain.homePath}/skills`);
      expect(paths).toContain(`${domain.homePath}/projects`);
      expect(getDomainByPathname(`${domain.homePath}/skills`)?.id).toBe(domain.id);
    }
  });

  it("does not invent a GM Engineering domain (GTM covers that label)", () => {
    expect(engineeringDomains.some((d) => /gm engineering/i.test(d.label))).toBe(false);
    expect(engineeringDomains.some((d) => d.short === "GTM")).toBe(true);
  });
});

