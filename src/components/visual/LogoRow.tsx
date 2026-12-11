/**
 * Responsive row/grid of LogoMark tiles for stacks and partner strips.
 *
 * Connects to:
 * - LogoMark; DesignSystemPage specimens
 */
import LogoMark, { type LogoMarkProps } from "./LogoMark";

/** Props for LogoRow. */
export interface LogoRowProps {
  items: readonly LogoMarkProps[];
  /** Accessible label for the list. */
  label?: string;
  className?: string;
}

/** Grid of logo marks. */
export default function LogoRow({
  items,
  label = "Logos",
  className = "",
}: LogoRowProps) {
  return (
    <ul
      aria-label={label}
      className={`grid gap-2 sm:grid-cols-2 lg:grid-cols-3 ${className}`.trim()}
    >
      {items.map((item) => (
        <li key={`${item.name}-${item.domain ?? item.src ?? ""}`}>
          <LogoMark {...item} />
        </li>
      ))}
    </ul>
  );
}
