/**
 * Categorized tool catalog with brand favicons.
 *
 * Defaults to the GTM/home tool directory. AI Engineering (and other hosts) can
 * pass their own groups and status labels without duplicating card chrome.
 *
 * Status badges distinguish shipped public code, tools used without a public
 * project, and tools still being explored. Logos come from Google's favicon
 * service for the tool's public domain.
 *
 * Connects to:
 * - homeGtm.toolGroups and toolLogoUrl in src/content/homeGtm.ts
 * - SkillsAndToolsPage; AiEngineeringSkillsPage; HomePage teaser links
 */
import {
  homeGtm,
  toolLogoUrl,
  type GtmToolGroup,
  type GtmToolItem,
} from "../../content";

const DEFAULT_STATUS_LABEL: Record<GtmToolItem["status"], string> = {
  shipped: "In public code",
  used: "Used",
  explored: "Explored",
};

/** Props for ToolCatalog. */
export interface ToolCatalogProps {
  /**
   * When true, omit the outer page-section chrome and primary heading
   * (the host page already provides a PageHeader).
   */
  embedded?: boolean;
  /** Override catalog groups. Defaults to homeGtm.toolGroups. */
  groups?: readonly GtmToolGroup[];
  /** Override status badge copy (e.g. AI microsite “Built with”). */
  statusLabels?: Partial<Record<GtmToolItem["status"], string>>;
  /** Show a badge for explored items (default: hide, matching GTM). */
  showExploredBadge?: boolean;
  /** Optional heading block when not embedded. */
  heading?: {
    eyebrow?: string;
    title: string;
    dek: string;
  };
  /** Section id when not embedded. */
  sectionId?: string;
}

/** Treg-inspired categorized tool catalog (GTM default; reusable elsewhere). */
export default function ToolCatalog({
  embedded = false,
  groups = homeGtm.toolGroups,
  statusLabels,
  showExploredBadge = false,
  heading,
  sectionId = "tool-catalog",
}: ToolCatalogProps) {
  const labels = { ...DEFAULT_STATUS_LABEL, ...statusLabels };

  const groupList = (
    <div className="space-y-12">
      {groups.map((group) => (
        <div key={group.id} id={`tools-${group.id}`} className="scroll-mt-24">
          <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-rule pb-3">
            <div>
              <h3 className="font-display text-xl text-ink">{group.title}</h3>
              <p className="mt-1 text-sm text-ink-muted">{group.description}</p>
            </div>
            <p className="font-mono text-xs text-ink-faint">
              {group.items.length} tools
            </p>
          </div>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {group.items.map((item) => (
              <li
                key={`${group.id}-${item.name}`}
                className="flex gap-3 border border-rule bg-paper-elevated p-4 transition-colors hover:border-ink-faint"
              >
                <img
                  src={toolLogoUrl(item.domain)}
                  alt=""
                  width={28}
                  height={28}
                  className="mt-0.5 h-7 w-7 shrink-0 rounded-sm bg-paper object-contain"
                  loading="lazy"
                  decoding="async"
                />
                <div className="min-w-0">
                  <div className="flex flex-wrap items-baseline gap-2">
                    <p className="font-medium text-ink">{item.name}</p>
                    {(item.status !== "explored" || showExploredBadge) && (
                      <span className="font-mono text-[0.65rem] text-ink-faint">
                        {labels[item.status]}
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-sm leading-relaxed text-ink-muted">
                    {item.note}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );

  if (embedded) {
    return <div className="site-shell pb-16">{groupList}</div>;
  }

  const title = heading?.title ?? "Modern GTM and engineering tools";
  const eyebrow = heading?.eyebrow ?? "Stack";
  const dek =
    heading?.dek ??
    "Grouped by job. Logos are the vendors' public marks. Where a tool ships in public code or is used in practice, that status is marked; tools still under study carry no badge.";

  return (
    <section
      id={sectionId}
      className="site-shell page-section border-t border-rule scroll-mt-20"
      aria-labelledby={`${sectionId}-heading`}
    >
      <div className="max-w-3xl">
        <p className="font-mono text-xs text-ink-faint">{eyebrow}</p>
        <h2
          id={`${sectionId}-heading`}
          className="mt-2 font-display text-3xl text-ink md:text-4xl"
        >
          {title}
        </h2>
        <p className="mt-4 max-w-measure text-ink-muted leading-relaxed">{dek}</p>
      </div>
      <div className="mt-10">{groupList}</div>
    </section>
  );
}
