/**
 * Pastel domain-card grid — same visual language as AI Engineering
 * “Core engineering domains” (gtm-stage tones, two-column layout).
 *
 * Connects to:
 * - domainPortfolios.domainCards; DomainAboutPage / DomainHomeExtras
 * - AiEngineeringHomePage (visual reference; not replaced)
 */
import { Link } from "react-router-dom";
import type { DomainCardEntry } from "../../content/domains/domainPortfolios";
import { toneBandClass, type SurfaceTone } from "../editorial/domainSurfaces";

/** Props for the pastel card grid. */
export interface DomainCardGridProps {
  headingId: string;
  eyebrow: string;
  title: string;
  dek: string;
  cards: readonly DomainCardEntry[];
  /** Section surface. Cards keep their own stage tones on top of this band. */
  tone?: SurfaceTone;
  className?: string;
}

/** Two-column pastel domain cards with left-border tones. */
export default function DomainCardGrid({
  headingId,
  eyebrow,
  title,
  dek,
  cards,
  tone = "neutral",
  className = "",
}: DomainCardGridProps) {
  if (cards.length === 0) return null;

  return (
    <section
      className={toneBandClass(tone, className)}
      aria-labelledby={headingId}
    >
      <div className="max-w-3xl">
        <p className="font-mono text-xs text-ink-faint">{eyebrow}</p>
        <h2 id={headingId} className="mt-2 font-display text-3xl text-ink md:text-4xl">
          {title}
        </h2>
        <p className="copy-block copy-block--flush mt-4">{dek}</p>
      </div>
      <ul className="mt-10 grid gap-3 md:grid-cols-2">
        {cards.map((card) => (
          <li key={card.title}>
            <Link
              to={card.href}
              className={`gtm-stage ${card.tone} block h-full border p-5 transition-opacity hover:opacity-95`}
            >
              <h3 className="font-display text-xl text-ink">{card.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">{card.summary}</p>
              <p className="mt-3 font-mono text-xs text-ink-faint">{card.tools}</p>
              <p className="mt-4">
                <span className="btn-action btn-projects">{card.evidenceLabel}</span>
              </p>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
