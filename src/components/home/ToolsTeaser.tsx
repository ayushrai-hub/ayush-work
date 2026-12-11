/**
 * Homepage teaser that points to the full Skills and tools directory.
 *
 * Keeps the homepage light while preserving a clear path to the expanded
 * Modern GTM and engineering tools catalog.
 *
 * Connects to:
 * - HomePage
 * - /skills-and-tools (SkillsAndToolsPage)
 * - homeGtm.toolGroups for counts
 */
import { Link } from "react-router-dom";
import { homeGtm } from "../../content";

/** Compact CTA into the skills and tools page. */
export default function ToolsTeaser() {
  const categories = homeGtm.toolGroups.length;
  const entries = homeGtm.toolGroups.reduce((sum, group) => sum + group.items.length, 0);

  return (
    <section
      id="tool-catalog"
      className="site-shell page-section border-t border-rule scroll-mt-20"
      aria-labelledby="tools-teaser-heading"
    >
      <div className="grid gap-8 md:grid-cols-[minmax(0,1.4fr)_minmax(0,0.8fr)] md:items-end">
        <div className="max-w-3xl">
          <p className="font-mono text-xs text-ink-faint">Stack</p>
          <h2
            id="tools-teaser-heading"
            className="mt-2 font-display text-3xl text-ink md:text-4xl"
          >
            Modern GTM and engineering tools
          </h2>
          <p className="mt-4 max-w-measure text-ink-muted leading-relaxed">
            The full directory — including the original stack and an expanded GTM tools map —
            lives on its own page so this homepage stays readable.
          </p>
          <p className="mt-3 font-mono text-xs text-ink-faint">
            {categories} categories · {entries} category entries
          </p>
        </div>
        <div className="md:justify-self-end">
          <Link to="/skills-and-tools" className="btn-primary inline-flex">
            Skills and tools ↗
          </Link>
        </div>
      </div>
    </section>
  );
}
