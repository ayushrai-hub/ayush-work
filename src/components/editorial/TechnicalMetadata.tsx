/**
 * Compact technical metadata strip for case-study Context headers.
 *
 * Renders label/value pairs on a neutral reading surface so stack, years, and
 * status stay scannable without a heavy card.
 *
 * Connects to:
 * - WorkDetailPage (replaces bare MetaList chrome for case studies)
 */
/** One metadata field. */
export interface TechnicalMetaItem {
  label: string;
  value: string;
}

/** Props for TechnicalMetadata. */
export interface TechnicalMetadataProps {
  items: TechnicalMetaItem[];
  className?: string;
}

/** Two-column technical facts strip. */
export default function TechnicalMetadata({
  items,
  className = "",
}: TechnicalMetadataProps) {
  return (
    <dl className={`tech-meta ${className}`.trim()}>
      {items.map((item) => (
        <div key={item.label} className="tech-meta__item">
          <dt>{item.label}</dt>
          <dd>{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}
