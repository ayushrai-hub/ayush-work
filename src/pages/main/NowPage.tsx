/**
 * `/now`: current status page listing what Ayush is working on, researching, learning,
 * thinking about, reading, and prioritizing.
 *
 * Each list sits on a tinted reading surface so bullets are not raw on the dotted canvas.
 *
 * Connects to:
 * - Routed in src/App.tsx as `now`; prerendered via STATIC_PAGES in src/lib/publicRoutes.ts.
 *   HomePage's "Now" section shows the first three `workingOn` items and links here.
 * - Content from src/content (`now`, `pageUpdatedAt("now")`); components PageSEO, PageHeader,
 *   EmptyNote, ReadingSurface.
 * - Markdown twin `/now.md` built in `buildPages()` in src/lib/agent/markdown.ts.
 */
import { Link } from "react-router-dom";
import PageSEO from "../../components/site/PageSEO";
import PageHeader from "../../components/editorial/PageHeader";
import EmptyNote from "../../components/editorial/EmptyNote";
import ReadingSurface, {
  type ReadingSurfaceVariant,
} from "../../components/editorial/ReadingSurface";
import { now, pageUpdatedAt } from "../../content";

const SECTION_TONES: ReadingSurfaceVariant[] = [
  "green",
  "blue",
  "warm",
  "neutral",
  "rose",
  "blue",
];

/** Titled bullet list for one `now` field on a reading surface. */
function NowList({
  title,
  items,
  variant,
}: {
  title: string;
  items: string[];
  variant: ReadingSurfaceVariant;
}) {
  return (
    <section className="mb-8">
      <h2 className="label mb-3">{title}</h2>
      <ReadingSurface variant={variant} rail flush>
        <ul className="max-w-measure space-y-2 text-ink-muted leading-relaxed">
          {items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        {items.some((i) => i.toLowerCase().includes("todo")) && (
          <div className="mt-3">
            <EmptyNote />
          </div>
        )}
      </ReadingSurface>
    </section>
  );
}

/** Now page component. Lazy-loaded by the `now` route in src/App.tsx. */
export default function NowPage() {
  const sections: Array<{ title: string; items: string[] }> = [
    { title: "Working on", items: now.workingOn },
    { title: "Researching", items: now.researching },
    { title: "Learning", items: now.learning },
    { title: "Thinking about", items: now.thinking },
    { title: "Reading", items: now.reading },
    { title: "Priorities", items: now.priorities },
  ];

  return (
    <>
      <PageSEO
        title="Now"
        description="What Ayush is working on, learning, and prioritizing right now."
        path="/now"
      />
      <div className="site-shell page-section">
        <PageHeader
          label="Now"
          title="What I’m focused on"
          dek="Living status page. Change the bullets when reality changes."
          updated={pageUpdatedAt("now")}
        />

        {sections.map((section, index) => (
          <NowList
            key={section.title}
            title={section.title}
            items={section.items}
            variant={SECTION_TONES[index] ?? "neutral"}
          />
        ))}

        <p className="mt-8">
          <Link to="/" className="btn-action">
            ← Home
          </Link>
        </p>
      </div>
    </>
  );
}
