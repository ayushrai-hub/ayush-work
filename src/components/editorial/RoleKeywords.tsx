/**
 * Colored keyword chips for the role line under the name.
 *
 * Splits `person.roleTitle` on " × " and paints each word as its own chip.
 * The chips drift on a slow loop. A visually hidden copy keeps the full line,
 * including the separators, in the page text. The global reduced-motion rule
 * in src/index.css stops the drift.
 *
 * Connects to:
 * - Rendered on the homepage from `person.roleTitle` in src/content/person.ts.
 * - Chip colors and motion live in src/index.css (`.role-keyword`).
 */
/** Props for RoleKeywords. `title` is the full role line, separators included. */
interface RoleKeywordsProps {
  title: string;
}

const KEYWORD_TONES = ["role-keyword-a", "role-keyword-b", "role-keyword-c"] as const;

/** Renders one colored, drifting chip per word in the role line. */
export default function RoleKeywords({ title }: RoleKeywordsProps) {
  const words = title.split(" × ").filter(Boolean);

  return (
    <p className="role-keywords mt-5">
      <span className="sr-only">{title}</span>
      {words.map((word, index) => (
        <span
          key={word}
          className={`role-keyword ${KEYWORD_TONES[index] ?? KEYWORD_TONES[0]}`}
          aria-hidden="true"
        >
          {word}
        </span>
      ))}
    </p>
  );
}
