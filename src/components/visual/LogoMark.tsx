/**
 * Single logo or mark with optional label — for tool rows and partner strips.
 *
 * Prefers a provided `src`. When only `domain` is set, falls back to the public
 * favicon service used by the tool catalog.
 *
 * Connects to:
 * - LogoRow; DesignSystemPage; ToolCatalog pattern via toolLogoUrl
 */
import { toolLogoUrl } from "../../content";

/** Props for LogoMark. */
export interface LogoMarkProps {
  /** Display name. */
  name: string;
  /** Optional local or CDN logo asset. */
  src?: string;
  /** Public domain used to resolve a favicon when `src` is omitted. */
  domain?: string;
  /** Optional short note under the name. */
  note?: string;
  /** Pixel size of the mark. */
  size?: number;
  className?: string;
}

/** One logo tile. */
export default function LogoMark({
  name,
  src,
  domain,
  note,
  size = 28,
  className = "",
}: LogoMarkProps) {
  const markSrc = src ?? (domain ? toolLogoUrl(domain, size * 2) : undefined);

  return (
    <div
      className={`logo-mark flex items-center gap-3 border border-rule bg-transparent px-3 py-2.5 ${className}`.trim()}
    >
      {markSrc ? (
        <img
          src={markSrc}
          alt=""
          width={size}
          height={size}
          className="h-7 w-7 shrink-0 rounded-sm object-contain"
          loading="lazy"
          decoding="async"
        />
      ) : (
        <span
          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-sm border border-rule font-mono text-[0.65rem] text-ink-faint"
          aria-hidden
        >
          {name.slice(0, 2).toUpperCase()}
        </span>
      )}
      <div className="min-w-0">
        <p className="truncate text-sm font-medium text-ink">{name}</p>
        {note && <p className="truncate text-xs text-ink-muted">{note}</p>}
      </div>
    </div>
  );
}
