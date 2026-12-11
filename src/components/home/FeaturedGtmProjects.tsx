/**
 * Homepage strip of at most five GTM proofs with Loom placeholders and links.
 *
 * Resolves titles and summaries from products.ts and projects.ts so the homepage
 * cannot invent a second biography of each system.
 *
 * Connects to:
 * - homeFeaturedProofs and getLoomSlot in src/content/homeGtm.ts
 * - VideoEmbed for walkthrough slots
 * - HomePage section #gtm-projects
 */
import { Link } from "react-router-dom";
import VideoEmbed from "../editorial/VideoEmbed";
import { getLoomSlot, homeFeaturedProofs } from "../../content";

/** Featured GTM projects for the homepage. */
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
            Five public systems. Each one states the problem, the build, and where it stops.
          </p>
        </div>
        <Link to="/explore-projects" className="link-accent text-sm shrink-0">
          Explore all projects
        </Link>
      </div>

      <ol className="mt-10 divide-y divide-rule border-y border-rule">
        {proofs.map((proof, index) => {
          const loom = proof.loomId ? getLoomSlot(proof.loomId) : undefined;
          return (
            <li key={proof.slug} className="grid gap-6 py-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
              <div>
                <p className="font-mono text-xs text-ink-faint">
                  {String(index + 1).padStart(2, "0")} · {proof.kind}
                </p>
                <h3 className="mt-2 font-display text-2xl text-ink">
                  <Link to={proof.href} className="hover:text-accent">
                    {proof.title}
                  </Link>
                </h3>
                <p className="mt-3 max-w-measure text-ink-muted leading-relaxed">
                  {proof.summary}
                </p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <Link to={proof.href} className="sheet-action">
                    On this site
                  </Link>
                  {proof.githubUrl && (
                    <a
                      href={proof.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="sheet-action"
                    >
                      GitHub
                    </a>
                  )}
                  {proof.demoUrl && (
                    <a
                      href={proof.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="sheet-action"
                    >
                      Live
                    </a>
                  )}
                </div>
              </div>
              {loom && (
                <VideoEmbed
                  url={loom.url}
                  title={loom.title}
                  caption={loom.description}
                  placeholderHeading={`${loom.title} · recording coming soon`}
                  plannedTopics={[loom.description]}
                  slot={`loom-${loom.id}`}
                />
              )}
            </li>
          );
        })}
      </ol>
    </section>
  );
}
