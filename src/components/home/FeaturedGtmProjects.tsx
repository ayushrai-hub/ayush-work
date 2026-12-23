/**
 * Homepage featured GTM proofs — universal ML-style project showcase.
 *
 * Uses UniversalProjectShowcase (same structure as /pow/ml-engineer/projects)
 * so featured cards share pastel stage frames, media column, and workflow CTAs.
 *
 * Connects to:
 * - HomePage (#gtm-projects)
 * - homeFeaturedProofs; fromFeaturedProof; UniversalProjectShowcase
 */
import { Link } from "react-router-dom";
import { homeFeaturedProofs } from "../../content";
import { fromFeaturedProof } from "../../content/core/universalProject";
import UniversalProjectShowcase from "../domain/UniversalProjectShowcase";

/** Featured GTM systems on the homepage. */
export default function FeaturedGtmProjects() {
  const proofs = homeFeaturedProofs();
  const cards = proofs.map((project, index) => fromFeaturedProof(project, index));

  return (
    <section
      id="gtm-projects"
      className="site-shell page-section scroll-mt-20 border-t border-rule bg-transparent"
      aria-labelledby="gtm-projects-heading"
    >
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-3xl">
          <p className="font-mono text-xs text-ink-faint">Selected systems</p>
          <h2
            id="gtm-projects-heading"
            className="mt-2 font-display text-3xl text-ink md:text-4xl"
          >
            GTM systems I have shipped
          </h2>
          <p className="mt-4 max-w-measure text-ink-muted leading-relaxed">
            Five public systems. Each card uses the site-wide Products &amp; Projects
            presentation: problem, solution, stack, screenshots, walkthrough slots, and
            Explore system workflow when a verified diagram exists.
          </p>
        </div>
        <Link to="/explore-projects" className="btn-action shrink-0">
          Explore all projects
        </Link>
      </div>
      <UniversalProjectShowcase projects={cards} />
    </section>
  );
}
