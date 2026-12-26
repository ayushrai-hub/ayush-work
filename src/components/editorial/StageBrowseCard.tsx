/**
 * Generic tinted browse card for non-product indexes (research, notes, ideas, POW, etc.).
 *
 * Reuses `.gtm-stage` pastel surfaces so list pages match Products / Work / Explore.
 *
 * Connects to:
 * - ResearchPage, WritingPage, NotesPage, IdeasPage, PowIndexPage, TimelinePage,
 *   EducationPage, LeadershipPage, RecognitionPage, ElsewherePage, ArchivePage, UsesPage, NowPage
 */
/* eslint-disable react-refresh/only-export-components -- co-exports pure toneByIndex helper beside the component */
import type { ReactNode } from "react";
import { Link } from "react-router-dom";

/** Props for StageBrowseCard. */
export interface StageBrowseCardProps {
  title: string;
  summary: string;
  /** Internal route or omit when the card is not clickable. */
  href?: string;
  /** External URL (opens in a new tab). */
  externalHref?: string;
  meta?: string[];
  /** Optional subtle icon rendered beside the meta row. */
  icon?: ReactNode;
  /** `.gtm-stage--*` tone class (without the base `gtm-stage`). */
  tone?: string;
  /** Extra actions under the summary. */
  actions?: ReactNode;
  /** When false, omit the default Open / Visit chip (title stays the sole link). */
  showOpenAction?: boolean;
  id?: string;
}

/** One compact pastel stage card for archive-style indexes. */
export default function StageBrowseCard({
  title,
  summary,
  href,
  externalHref,
  meta = [],
  icon,
  tone = "gtm-stage--slate",
  actions,
  showOpenAction = true,
  id,
}: StageBrowseCardProps) {
  const titleNode = href ? (
    <Link to={href} className="transition-colors hover:text-accent">
      {title}
    </Link>
  ) : externalHref ? (
    <a
      href={externalHref}
      target="_blank"
      rel="noopener noreferrer"
      className="transition-colors hover:text-accent"
    >
      {title}
    </a>
  ) : (
    title
  );

  const openChip =
    showOpenAction && href ? (
      <Link to={href} className="btn-action btn-projects">
        Open
      </Link>
    ) : null;
  const visitChip =
    showOpenAction && externalHref ? (
      <a
        href={externalHref}
        className="btn-action btn-architecture"
        target="_blank"
        rel="noopener noreferrer"
      >
        Visit ↗
      </a>
    ) : null;

  return (
    <article
      id={id}
      className={`gtm-stage ${tone} flex h-full flex-col border p-5 md:p-6`}
    >
      {(meta.length > 0 || icon) && (
        <p className="flex items-center gap-1.5 font-mono text-xs text-ink-faint">
          {icon}
          {meta.map((part, index) => (
            <span key={`${part}-${index}`}>
              {index > 0 ? <span aria-hidden="true"> · </span> : null}
              <span>{part}</span>
            </span>
          ))}
        </p>
      )}

      <h3 className="mt-2 font-display text-xl text-ink md:text-2xl">{titleNode}</h3>

      <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-muted md:text-[0.9375rem]">
        {summary}
      </p>

      {(openChip || visitChip || actions) && (
        <div className="mt-5 flex flex-wrap gap-2">
          {openChip}
          {visitChip}
          {actions}
        </div>
      )}
    </article>
  );
}

/** Stable tone rotation for unordered lists without a category map. */
export function toneByIndex(index: number): string {
  const tones = [
    "gtm-stage--intel",
    "gtm-stage--discovery",
    "gtm-stage--agents",
    "gtm-stage--measure",
    "gtm-stage--outbound",
    "gtm-stage--business",
    "gtm-stage--slate",
  ];
  return tones[index % tones.length];
}
