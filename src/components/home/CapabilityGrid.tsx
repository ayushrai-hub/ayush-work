/**
 * Capability groups for the homepage skills section.
 *
 * Plain lists, no invented proficiency scores. Categories come from homeGtm.capabilities.
 *
 * Connects to:
 * - homeGtm.capabilities in src/content/homeGtm.ts
 * - HomePage section #capabilities
 */
import { homeGtm } from "../../content";

/** Organized GTM and engineering capabilities. */
export default function CapabilityGrid() {
  return (
    <section
      id="capabilities"
      className="site-shell page-section border-t border-rule scroll-mt-20"
      aria-labelledby="capabilities-heading"
    >
      <div className="max-w-3xl">
        <p className="font-mono text-xs text-ink-faint">Capabilities</p>
        <h2
          id="capabilities-heading"
          className="mt-2 font-display text-3xl text-ink md:text-4xl"
        >
          How the work is organized
        </h2>
        <p className="mt-4 max-w-measure text-ink-muted leading-relaxed">
          Four groups. Strategy and research, data and enrichment, outbound and RevOps, then the
          agentic and software layer that makes the rest runnable.
        </p>
      </div>

      <div className="mt-10 grid gap-4 md:grid-cols-2">
        {homeGtm.capabilities.map((group, index) => (
          <div key={group.title} className="panel">
            <p className="font-mono text-xs text-ink-faint">
              {String(index + 1).padStart(2, "0")}
            </p>
            <h3 className="mt-2 font-display text-xl text-ink">{group.title}</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {group.items.map((item) => (
                <li
                  key={item}
                  className="border border-rule bg-paper px-2.5 py-1 text-sm text-ink-muted"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
