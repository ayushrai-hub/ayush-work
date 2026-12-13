/**
 * Shared opportunity CTA: contact, resume, and Calendly for hiring and freelance paths.
 *
 * Renders a short prompt plus links that already exist on `/contact` and in `person`.
 * Prompt sits on a green reading surface so it is not raw on the dotted canvas.
 *
 * Connects to:
 * - DomainPage, WorkDetailPage, AboutPage, and other opportunity pages.
 * - Depends on `person` from src/content; ReadingSurface for Layer-2 chrome.
 * - Shared colorful `.btn` / purpose tones (btn-contact, btn-calendly, …) in src/index.css
 */

import { Link } from "react-router-dom";
import ReadingSurface from "../editorial/ReadingSurface";
import { person } from "../../content";

/** Props for the CTA block. `prompt` is one sentence of context for the page. */
interface ContactCtaProps {
  /** Optional heading; defaults to "Next step". */
  title?: string;
  /** One sentence explaining why someone might reach out from this page. */
  prompt: string;
}

/**
 * Contact / resume / schedule links for opportunity conversion.
 * External links open in a new tab; resume uses the public Google Drive view URL.
 */
export default function ContactCta({ title = "Next step", prompt }: ContactCtaProps) {
  return (
    <section className="tint-band tint-band--green scroll-mt-28">
      <h2 className="font-display text-2xl text-ink">{title}</h2>
      <ReadingSurface variant="green" rail flush className="mt-3">
        <p className="max-w-measure text-ink-muted leading-relaxed">{prompt}</p>
      </ReadingSurface>
      <nav
        className="mt-5 flex flex-wrap items-center gap-2"
        aria-label="Opportunity actions"
      >
        <Link to="/contact" className="btn-action btn-contact">
          Contact
        </Link>
        <a
          href={person.resumeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-action btn-github"
        >
          Resume ↗
        </a>
        <a
          href={person.primaryProfiles.cal}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-action btn-calendly"
        >
          Calendly ↗
        </a>
        <a href={`mailto:${person.email}`} className="btn-action btn-email">
          Email ↗
        </a>
        <a
          href={person.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-action btn-gtm"
        >
          WhatsApp ↗
        </a>
      </nav>
      <p className="mt-5">
        <Link to="/contact" className="btn-primary btn-contact">
          Contact page
        </Link>
      </p>
    </section>
  );
}
