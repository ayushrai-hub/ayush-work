/**
 * Directional connector for workflow boards — horizontal on desktop, vertical on narrow screens.
 *
 * Pure CSS; no SVG dependency. Honors reduced-motion by dropping the pulse animation.
 *
 * Connects to:
 * - FlowBoard; CSS `.flow-arrow` in src/index.css
 */
/** Props for FlowArrow. */
export interface FlowArrowProps {
  /** Screen-reader label for the connector. */
  label?: string;
  /** Force orientation; default responds to breakpoints via CSS. */
  orientation?: "auto" | "horizontal" | "vertical";
  /** Optional approval/gate marker on the connector. */
  gate?: boolean;
  className?: string;
}

/** Arrow between flow steps. */
export default function FlowArrow({
  label = "Next step",
  orientation = "auto",
  gate = false,
  className = "",
}: FlowArrowProps) {
  const orientationClass =
    orientation === "horizontal"
      ? "flow-arrow--horizontal"
      : orientation === "vertical"
        ? "flow-arrow--vertical"
        : "flow-arrow--auto";

  return (
    <div
      className={`flow-arrow ${orientationClass} ${gate ? "flow-arrow--gate" : ""} ${className}`.trim()}
      role="presentation"
      aria-hidden={false}
      aria-label={label}
    >
      <span className="flow-arrow__line" />
      <span className="flow-arrow__head" aria-hidden />
      {gate && <span className="flow-arrow__gate">Approval</span>}
    </div>
  );
}
