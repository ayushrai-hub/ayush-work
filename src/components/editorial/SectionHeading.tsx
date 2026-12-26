/**
 * Section heading with an optional section number, accent color marker, and trailing link.
 *
 * Stateless. Renders `title` as an <h2> by default, or <h3> via `as`. `number` is shown in mono
 * with the section accent color before the title, and `link` renders a router Link aligned to
 * the right (for example a "see all" link).
 *
 * Connects to:
 * - Rendered by HomePage, AboutPage, ContactPage, DevelopersPage, PrivacyPage, DomainPage, and AI Engineering pages
 */
import { Link } from "react-router-dom";

/** Accent tone options mapped to semantic theme tokens in src/tokens.css. */
export type SectionHeadingTone =
  | "green"
  | "blue"
  | "rose"
  | "violet"
  | "warm"
  | "amber"
  | "slate";

const TONE_ACCENT_VAR: Record<SectionHeadingTone, string> = {
  green: "var(--accent-primary)",
  blue: "var(--stage-discovery)",
  rose: "var(--stage-outbound)",
  violet: "var(--stage-measure)",
  warm: "var(--stage-business)",
  amber: "var(--stage-business)",
  slate: "var(--accent-blue)",
};

/** Props for SectionHeading. */
interface SectionHeadingProps {
  number?: string;
  title: string;
  link?: { to: string; label: string };
  as?: "h2" | "h3";
  /** Accent color for the number/marker dot (defaults to green). */
  tone?: SectionHeadingTone;
}

/** Section heading row; `as` picks the heading level. */
export default function SectionHeading({
  number,
  title,
  link,
  as: Tag = "h2",
  tone = "green",
}: SectionHeadingProps) {
  const accentColor = TONE_ACCENT_VAR[tone];
  return (
    <div className="mb-6 flex flex-wrap items-baseline justify-between gap-3">
      <Tag className="flex items-baseline gap-2.5 font-display text-2xl md:text-[1.75rem] text-ink">
        {number ? (
          <span
            className="shrink-0 rounded-sm border px-1.5 py-0.5 font-mono text-xs font-medium"
            style={{
              color: accentColor,
              borderColor: `color-mix(in srgb, ${accentColor} 38%, var(--border-primary))`,
              backgroundColor: `color-mix(in srgb, ${accentColor} 12%, var(--surface-primary))`,
            }}
          >
            {number}
          </span>
        ) : (
          <span
            className="mt-1 inline-block h-2 w-2 shrink-0 self-center rounded-full"
            style={{ backgroundColor: accentColor }}
            aria-hidden="true"
          />
        )}
        <span>{title}</span>
      </Tag>
      {link && (
        <Link to={link.to} className="btn-action text-sm shrink-0">
          {link.label}
        </Link>
      )}
    </div>
  );
}
