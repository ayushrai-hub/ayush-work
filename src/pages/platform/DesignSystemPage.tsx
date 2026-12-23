/**
 * `/design-system`: internal specimen page for color tokens, type families, and button/link styles.
 *
 * Static render; no state. Marked `noIndex` through PageSEO and not linked from any page.
 *
 * Connects to:
 * - Routed in src/App.tsx as `design-system`. Prerendered via `prerenderRoutes()` in
 *   src/lib/publicRoutes.ts but excluded from `sitemapRoutes()`.
 * - Components PageSEO, PageHeader. Swatch class names map to Tailwind theme colors.
 * - No Markdown twin: src/lib/agent/markdown.ts has no `/design-system` page, so it stays HTML-only.
 */
import PageSEO from "../../components/site/PageSEO";
import PageHeader from "../../components/editorial/PageHeader";
import MediaFigure from "../../components/editorial/MediaFigure";
import MediaGallery from "../../components/editorial/MediaGallery";
import VideoEmbed from "../../components/editorial/VideoEmbed";
import {
  FlowBoard,
  LogoRow,
  MotionReveal,
  VisualSlot,
} from "../../components/visual";
import { getRecordVisuals } from "../../content";

/** Color tokens to show. `className` is the Tailwind background (plus a border for pale tokens). */
const SWATCHES = [
  { name: "paper", className: "bg-paper border border-rule" },
  { name: "paper-elevated", className: "bg-paper-elevated border border-rule" },
  { name: "ink", className: "bg-ink" },
  { name: "ink-muted", className: "bg-ink-muted" },
  { name: "ink-faint", className: "bg-ink-faint" },
  { name: "rule", className: "bg-rule" },
  { name: "accent", className: "bg-accent" },
  { name: "accent-soft", className: "bg-accent-soft border border-rule" },
  { name: "signal", className: "bg-signal" },
  { name: "focus", className: "bg-focus" },
] as const;

/** Design system page component. Lazy-loaded by the `design-system` route in src/App.tsx. */
export default function DesignSystemPage() {
  return (
    <>
      <PageSEO
        title="Design system"
        description="Internal token swatches and type specimens."
        path="/design-system"
        noIndex
      />
      <div className="site-shell page-section">
        <PageHeader
          label="Internal"
          title="Design system"
          dek="Tokens, type, and buttons for the editorial rebuild. Not linked in primary nav."
        />

        <section className="mb-16">
          <h2 className="font-display text-xl text-ink font-semibold mb-4">Color</h2>
          <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
            {SWATCHES.map((s) => (
              <li key={s.name}>
                <div className={`h-16 rounded-sm ${s.className}`} />
                <p className="mt-2 text-xs text-ink-faint">{s.name}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="mb-16">
          <h2 className="font-display text-xl text-ink font-semibold mb-4">Typography</h2>
          <p className="font-display text-4xl text-ink mb-4">
            Source Serif 4, Display
          </p>
          <p className="font-sans text-lg text-ink-muted mb-4">
            Source Sans 3, Body and UI. The quick brown fox jumps over the lazy
            dog.
          </p>
          <p className="text-sm text-ink-faint">
            IBM Plex Mono for numerals, code, and timestamps: 2026-08-08
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl text-ink font-semibold mb-4">Buttons</h2>
          <div className="flex flex-wrap gap-2">
            <button type="button" className="btn-primary">
              Primary
            </button>
            <button type="button" className="btn-secondary">
              Secondary
            </button>
            <button type="button" className="btn-action">
              Compact action
            </button>
            <button type="button" className="btn-ghost">
              Ghost
            </button>
            <button type="button" className="btn btn-active" aria-pressed="true">
              Selected
            </button>
          </div>
          <p className="mt-4 text-sm text-ink-faint">Purpose tones (homepage language)</p>
          <div className="mt-2 flex flex-wrap gap-2">
            <button type="button" className="btn btn-projects">
              Projects
            </button>
            <button type="button" className="btn btn-contact">
              Contact
            </button>
            <button type="button" className="btn btn-github">
              GitHub
            </button>
            <button type="button" className="btn btn-linkedin">
              LinkedIn
            </button>
            <button type="button" className="btn btn-email">
              Email
            </button>
            <button type="button" className="btn btn-calendly">
              Calendly
            </button>
            <button type="button" className="btn btn-gtm">
              GTM
            </button>
            <button type="button" className="btn btn-ai">
              AI Engineering
            </button>
            <button type="button" className="btn btn-who">
              Who is Ayush?
            </button>
            <button type="button" className="btn btn-architecture">
              Architecture
            </button>
          </div>
          <p className="mt-6">
            <a href="#main" className="link-underline">
              Underline link
            </a>
            {" · "}
            <a href="#main" className="link-accent">
              Accent link
            </a>
          </p>
        </section>

        <section className="mt-16">
          <h2 className="font-display text-xl text-ink font-semibold mb-4">Media &amp; video specimens</h2>
          <div className="grid gap-6 lg:grid-cols-2">
            <MediaFigure
              alt="Specimen placeholder slot showing replacement slot metadata"
              slot="specimen-figure-slot"
              badge="Specimen slot"
              caption="MediaFigure renders either a real screenshot or an explicit replacement slot."
            />
            <VideoEmbed
              title="Loom / YouTube embed specimen"
              slot="specimen-video-slot"
              caption="VideoEmbed frames Loom or YouTube share links with MediaFrame, opens MediaLightbox on play, or renders a replacement slot."
            />
          </div>
          {getRecordVisuals("revenueroles") && (
            <div className="mt-6 max-w-3xl">
              <MediaGallery
                items={getRecordVisuals("revenueroles")!.gallery}
                heading="MediaGallery specimen"
                ariaLabel="Design system gallery specimen"
              />
            </div>
          )}
        </section>

        <section className="mt-16">
          <h2 className="font-display text-xl text-ink font-semibold mb-4">
            Visual composition
          </h2>
          <p className="copy-block copy-block--flush mb-6 text-sm">
            Reusable primitives under <code className="font-mono text-xs">src/components/visual/</code>:
            image slots, logo rows, workflow boards with arrows, and light motion wrappers.
          </p>
          <MotionReveal>
            <div className="grid gap-6 lg:grid-cols-2">
              <VisualSlot
                slot="specimen-diagram"
                placeholderTitle="Diagram or GIF"
                placeholderHint="Pass src to drop in a workflow screenshot, animation, or illustration."
                caption="VisualSlot — empty until an asset is ready"
              />
              <VisualSlot
                src="/ayush-portrait.jpg"
                alt="Specimen filled visual slot using the public portrait"
                aspectClassName="aspect-[4/5]"
                className="max-w-[17rem]"
                caption="VisualSlot — filled example (4:5 portrait)"
              />
            </div>
          </MotionReveal>
          <div className="mt-8">
            <h3 className="mb-3 font-display text-lg text-ink">Logo row</h3>
            <LogoRow
              label="Specimen logos"
              items={[
                { name: "Claude Code", domain: "anthropic.com" },
                { name: "Cursor", domain: "cursor.com" },
                { name: "treg", domain: "treg.to" },
                { name: "OpenClaw", domain: "openclaw.ai" },
                { name: "Hermes Agent", domain: "hermesagent.com" },
                { name: "n8n", domain: "n8n.io" },
              ]}
            />
          </div>
          <div className="mt-10">
            <h3 className="mb-3 font-display text-lg text-ink">Flow board</h3>
            <FlowBoard
              label="Specimen GTM loop"
              steps={[
                {
                  id: "discover",
                  number: "01",
                  title: "Discover",
                  body: "Accounts and roles from public sources.",
                },
                {
                  id: "score",
                  number: "02",
                  title: "Score",
                  body: "Deterministic rubric with provenance.",
                },
                {
                  id: "approve",
                  number: "03",
                  title: "Approve",
                  body: "A person before the write.",
                  approvalAfter: true,
                },
                {
                  id: "measure",
                  number: "04",
                  title: "Measure",
                  body: "Loop results back into the rubric.",
                },
              ]}
            />
          </div>
        </section>
      </div>
    </>
  );
}
