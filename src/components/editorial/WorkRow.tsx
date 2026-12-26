/**
 * One row in a work list: title, type badge, year range, and summary, linking to `/work/<slug>`.
 *
 * Stateless. Renders an <li>, so callers must place it inside a <ul> or <ol>. The whole row is a
 * single router Link. The type badge is color-coded by work type via semantic theme tokens.
 *
 * Connects to:
 * - Rendered by WorkPage (full list) and HomePage (selected work, reordered by `?audience=`)
 * - content: WorkItem type, projectTypeLabels; lib/format: yearLabel
 */
import { Link } from "react-router-dom";
import { projectTypeLabels, type WorkItem } from "../../content";
import { yearLabel } from "../../lib/format";

const TYPE_ACCENT: Record<string, { fg: string; bg: string; border: string }> = {
  product: { fg: "var(--stage-measure)", bg: "var(--surface-violet)", border: "var(--border-violet)" },
  project: { fg: "var(--stage-intel)", bg: "var(--surface-green)", border: "var(--border-green)" },
  client: { fg: "var(--stage-outbound)", bg: "var(--surface-rose)", border: "var(--border-rose)" },
  experiment: { fg: "var(--stage-business)", bg: "var(--surface-amber)", border: "var(--border-amber)" },
  "open-source": { fg: "var(--stage-discovery)", bg: "var(--surface-blue)", border: "var(--border-blue)" },
};

/** Props for WorkRow; only the WorkItem fields the row displays. */
interface WorkRowProps {
  item: Pick<
    WorkItem,
    "slug" | "title" | "type" | "summary" | "yearStart" | "yearEnd"
  >;
}

/** Linked list item for one work entry. */
export default function WorkRow({ item }: WorkRowProps) {
  const tone = TYPE_ACCENT[item.type] ?? {
    fg: "var(--accent-blue)",
    bg: "var(--surface-slate)",
    border: "var(--border-slate)",
  };
  return (
    <li className="border-t border-rule">
      <Link
        to={`/work/${item.slug}`}
        className="group block border-l-2 border-transparent py-5 pl-3 -ml-3 transition-colors hover:bg-[var(--surface-primary)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
        style={{ ["--row-accent" as string]: tone.fg }}
        onMouseEnter={(e) => {
          e.currentTarget.style.borderLeftColor = tone.fg;
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.borderLeftColor = "transparent";
        }}
      >
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <h3 className="font-display text-xl text-ink group-hover:text-accent transition-colors">
            {item.title}
          </h3>
          <p className="meta-row flex items-center gap-2">
            <span
              className="rounded-sm border px-2 py-0.5 font-mono text-[0.7rem] font-medium capitalize"
              style={{
                color: tone.fg,
                backgroundColor: tone.bg,
                borderColor: tone.border,
              }}
            >
              {projectTypeLabels[item.type] ?? item.type}
            </span>
            <span className="font-mono text-xs text-ink-faint">
              {yearLabel(item.yearStart, item.yearEnd)}
            </span>
          </p>
        </div>
        <p className="mt-2 max-w-measure text-ink-muted leading-relaxed">
          {item.summary}
        </p>
      </Link>
    </li>
  );
}
