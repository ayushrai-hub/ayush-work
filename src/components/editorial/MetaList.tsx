/**
 * Two-column label/value list for the facts block on detail pages.
 *
 * Stateless. Renders `items` as a tinted <dl> panel with an accent rail and colored labels.
 *
 * Connects to:
 * - Rendered by WorkDetailPage, ProductDetailPage, and ResearchDetailPage
 */

/** One label/value pair. */
interface MetaItem {
  label: string;
  value: string;
}

/** Props for MetaList. */
interface MetaListProps {
  items: MetaItem[];
}

/** Definition list of label/value pairs, two columns from the `sm` breakpoint up. */
export default function MetaList({ items }: MetaListProps) {
  return (
    <dl
      className="my-8 grid gap-4 border px-5 py-5 sm:grid-cols-2"
      style={{
        borderColor: "var(--border-slate)",
        borderLeftWidth: "3px",
        borderLeftColor: "var(--accent-blue)",
        backgroundColor: "color-mix(in srgb, var(--surface-slate) 78%, var(--surface-primary))",
      }}
    >
      {items.map((item) => (
        <div key={item.label}>
          <dt
            className="label mb-1 font-mono text-[0.7rem] uppercase tracking-wider"
            style={{ color: "var(--accent-blue)" }}
          >
            {item.label}
          </dt>
          <dd className="text-ink font-medium">{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}
