/**
 * Job intelligence pipeline and the RevenueRoles data-pipeline Loom stay on their own records.
 *
 * Guards the two share URLs, empty screenshot slots, the workflow registration, and the
 * cross-links. Neither video may be attached to the other project.
 */
import { describe, expect, it } from "vitest";
import {
  getLoomSlot,
  getProjectBySlug,
  getRecordVisuals,
  getWorkBySlug,
  getWorkflowBySlug,
  relatedRecordLinks,
  videoEmbedUrl,
} from "../../content";

const JOB_LOOM = "https://www.loom.com/share/2aa079d420e34d0cafd620f0c7a9f024";
const PIPELINE_LOOM = "https://www.loom.com/share/f06ae556258f44cf93edadb950635628";

describe("job intelligence and RevenueRoles walkthroughs", () => {
  it("keeps each Loom on its own slot", () => {
    expect(getLoomSlot("job-intelligence-pipeline")?.url).toBe(JOB_LOOM);
    expect(getLoomSlot("revenueroles-pipeline")?.url).toBe(PIPELINE_LOOM);
    expect(getLoomSlot("revenueroles")?.url).toBeUndefined();
    expect(getWorkBySlug("job-intelligence-pipeline")?.loomId).toBe("job-intelligence-pipeline");
    expect(getWorkBySlug("revenueroles")?.loomId).toBe("revenueroles-pipeline");
    expect(videoEmbedUrl(JOB_LOOM)).toBe(
      "https://www.loom.com/embed/2aa079d420e34d0cafd620f0c7a9f024",
    );
    expect(videoEmbedUrl(PIPELINE_LOOM)).toBe(
      "https://www.loom.com/embed/f06ae556258f44cf93edadb950635628",
    );
  });

  it("links the two case studies without pointing a page at itself", () => {
    const jobRelated = relatedRecordLinks(
      getWorkBySlug("job-intelligence-pipeline")?.relatedSlugs,
      "job-intelligence-pipeline",
    );
    const revenueRelated = relatedRecordLinks(
      getWorkBySlug("revenueroles")?.relatedSlugs,
      "revenueroles",
    );
    expect(jobRelated.map((link) => link.href)).toEqual(["/work/revenueroles"]);
    expect(revenueRelated.map((link) => link.href)).toContain(
      "/work/job-intelligence-pipeline",
    );
    expect(revenueRelated.map((link) => link.href)).not.toContain("/work/revenueroles");
  });

  it("publishes the supplied screenshots and leaves the other slots empty", () => {
    const job = getRecordVisuals("job-intelligence-pipeline");
    expect(job?.diagram).toContain("YC Jobs");
    const jobShot = job?.gallery.find((item) => item.src);
    const jobSlots = job?.gallery.filter((item) => !item.src) ?? [];
    expect(jobShot?.src).toBe("/images/projects/job-intelligence/pipeline.webp");
    expect(jobShot?.alt).toMatch(/fit score/);
    expect(jobSlots.length).toBeGreaterThan(0);
    for (const item of jobSlots) {
      expect(item.slot).toBeTruthy();
      expect(item.assetDir).toBe("public/images/projects/job-intelligence/");
    }

    const revenue = getRecordVisuals("revenueroles");
    expect(
      revenue?.gallery.some((item) => item.src === "/images/projects/revenueroles/repository.webp"),
    ).toBe(true);
    const slots = revenue?.gallery.filter((item) => !item.src) ?? [];
    expect(slots.length).toBeGreaterThan(0);
    for (const item of slots) {
      expect(item.assetDir).toBe("public/images/projects/revenueroles/");
    }
  });

  it("registers a project record and a workflow with no invented repository", () => {
    const project = getProjectBySlug("job-intelligence-pipeline");
    expect(project?.relatedWorkSlug).toBe("job-intelligence-pipeline");
    expect(project?.links?.github).toBeUndefined();
    const workflow = getWorkflowBySlug("job-intelligence-pipeline");
    expect(workflow?.nodes.length).toBeGreaterThan(0);
    expect(workflow?.githubUrl).toBe("");
    expect(workflow?.nodes.every((node) => node.githubPaths.length === 0)).toBe(true);
  });
});
