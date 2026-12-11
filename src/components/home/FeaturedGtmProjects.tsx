/**
 * Homepage case-study strip for at most five featured GTM systems.
 *
 * Horizontal rows (copy left, media right) sit on the dotted canvas — no solid
 * card fills. Facts resolve from products/projects/gtm proofs; Loom and
 * screenshots come from homeGtm featured meta and loomSlots.
 *
 * Connects to:
 * - homeFeaturedProofs in src/content/homeGtm.ts
 * - FeaturedProjectCard, MediaFrame / MediaLightbox
 * - HomePage section #gtm-projects
 * - /explore-projects archive link
 */
import { Link } from "react-router-dom";
import { homeFeaturedProofs } from "../../content";
import FeaturedProjectCard from "./FeaturedProjectCard";

/** Featured GTM projects case-study section for the homepage. */
export default function FeaturedGtmProjects() {
  const proofs = homeFeaturedProofs();

  return (
    <section
      id="gtm-projects"
      className="site-shell page-section border-t border-rule scroll-mt-20 bg-transparent"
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
            Five public systems. Each one states the problem, the build, and where to go next —
            with a screenshot or walkthrough on the right.
          </p>
        </div>
        <Link to="/explore-projects" className="link-accent text-sm shrink-0">
          Explore all projects
        </Link>
      </div>

      <ol className="featured-cases mt-4 divide-y divide-rule border-y border-rule">
        {proofs.map((project, index) => (
          <li key={project.slug} className="min-w-0">
            <FeaturedProjectCard project={project} index={index + 1} />
          </li>
        ))}
      </ol>
    </section>
  );
}
