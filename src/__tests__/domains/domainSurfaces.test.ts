/**
 * Domain tint lookup: section color follows the subject, and unknown ids stay readable.
 *
 * Connects to:
 * - src/components/editorial/domainSurfaces.tsx
 */
import { describe, expect, it } from "vitest";
import {
  asDomainKey,
  bandClass,
  heroBandClass,
  heroTone,
  toneFor,
} from "../../components/editorial/domainSurfaces";

describe("domain surface tones", () => {
  it("picks a subject tone inside the domain map", () => {
    expect(toneFor("fde", "fde-tech-skills")).toBe("slate");
    expect(toneFor("fde", "problem")).toBe("rose");
    expect(toneFor("cloud", "cloud-operations-lab")).toBe("blue");
    expect(toneFor("cloud", "security")).toBe("rose");
    expect(toneFor("revops", "enrichment")).toBe("green");
    expect(toneFor("benchmark", "thesis")).toBe("violet");
    expect(toneFor("agents", "thesis")).toBe("violet");
    expect(toneFor("ml", "evaluation")).toBe("green");
    expect(toneFor("data", "errors")).toBe("rose");
    expect(toneFor("founding", "buildlog")).toBe("blue");
  });

  it("keeps an unknown section on the neutral surface", () => {
    expect(toneFor("product", "not-a-section")).toBe("neutral");
    expect(toneFor(null, "thesis")).toBe("neutral");
  });

  it("does not reuse another domain's tone for a shared id", () => {
    expect(toneFor("fde", "architecture")).toBe("slate");
    expect(toneFor("agents", "architecture")).toBe("violet");
    expect(toneFor("ml", "architecture")).toBe("violet");
    expect(toneFor("research", "architecture")).toBe("violet");
  });

  it("builds a hero band and a section band from complete class names", () => {
    expect(heroTone("devops")).toBe("slate");
    expect(heroBandClass("devops")).toContain("tint-band--slate");
    expect(heroBandClass("founding")).toContain("tint-band--hero");
    expect(bandClass("product", "metrics")).toContain("tint-band--green");
    expect(bandClass("data", "question")).toContain("scroll-mt-28");
  });

  it("maps unknown engineering ids onto the dossier", () => {
    expect(asDomainKey("cloud")).toBe("cloud");
    expect(asDomainKey("gtm")).toBe("dossier");
  });
});
