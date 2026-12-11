/**
 * Homepage gallery of at most five featured GTM systems.
 *
 * Image-led cards resolve titles, links, and proof copy from products.ts,
 * projects.ts, and gtm proofs so the homepage cannot invent a second biography.
 * Loom walkthroughs open in a modal when a recording URL exists.
 *
 * Connects to:
 * - homeFeaturedProofs in src/content/homeGtm.ts
 * - FeaturedProjectCard, ProjectVideoModal
 * - HomePage section #gtm-projects
 * - /explore-projects archive link
 */
import { Link } from "react-router-dom";
import { homeFeaturedProofs } from "../../content";
import FeaturedProjectCard from "./FeaturedProjectCard";

/** Featured GTM projects gallery for the homepage. */
export default function FeaturedGtmProjects() {
  const proofs = homeFeaturedProofs();

  return (
    <section
      id="gtm-projects"
      className="site-shell page-section border-t border-rule scroll-mt-20"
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
            Five public systems. Each card shows the problem, the build, the stack, and where to go next.
          </p>
        </div>
        <Link to="/explore-projects" className="link-accent text-sm shrink-0">
          Explore all projects
        </Link>
      </div>

      <ul className="featured-gallery mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
        {proofs.map((project) => (
          <li key={project.slug} className="min-w-0">
            <FeaturedProjectCard project={project} />
          </li>
        ))}
      </ul>
    </section>
  );
}
