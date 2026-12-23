/**
 * `/contact`: contact page with an intent picker, a message form, and direct email, phone, WhatsApp,
 * and Calendly links.
 *
 * Keeps form state locally (intent, name, email, message, send status). Submitting calls
 * `EmailService.sendContactEmail` (src/lib/emailService.ts), which POSTs JSON to `/api/send-email`;
 * that function (api/send-email.ts -> src/lib/server/contactEmail.ts) delivers it via SendGrid.
 * The selected intent sets the email subject and `service` label. A hidden honeypot input and
 * `maxLength` values come from src/lib/contactFields.ts and match the server's checks. The reply
 * time in the header and body comes from `person.responseTime`. "Open mail app" builds a
 * `mailto:` link from the same subject and current message, so it works without the API.
 * The policy sections below the form come from `contactSections`.
 *
 * Connects to:
 * - Routed in src/App.tsx as `contact` (legacy `/services` redirects here); prerendered via
 *   STATIC_PAGES in src/lib/publicRoutes.ts.
 * - Content from src/content (`person`, `contactSections`, `pageUpdatedAt("contact")`); components
 *   PageSEO, PageHeader, Prose, SectionHeading.
 * - Markdown twin `/contact.md` built in `buildPages()` in src/lib/agent/markdown.ts.
 */
import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import PageSEO from "../../components/site/PageSEO";
import PageHeader from "../../components/editorial/PageHeader";
import Prose from "../../components/editorial/Prose";
import ReadingSurface from "../../components/editorial/ReadingSurface";
import SectionHeading from "../../components/editorial/SectionHeading";
import { contactSections, pageUpdatedAt, person } from "../../content";
import EmailService from "../../lib/emailService";
import { CONTACT_FIELD_LIMITS, CONTACT_HONEYPOT_FIELD } from "../../lib/contactFields";

/** Intent options shown as a radio group. `subject` becomes the email subject; `label` is sent as `service`. */
const INTENTS = [
  { id: "work", label: "Work opportunity", subject: "Work opportunity" },
  { id: "product", label: "Product", subject: "Product conversation" },
  { id: "research", label: "Research", subject: "Research" },
  { id: "collaboration", label: "Collaboration", subject: "Collaboration" },
  { id: "speaking", label: "Speaking", subject: "Speaking" },
  { id: "consulting", label: "Consulting", subject: "Consulting" },
  { id: "hello", label: "Hello", subject: "Hello" },
] as const;

/** Union of the `id` values in `INTENTS`. */
type IntentId = (typeof INTENTS)[number]["id"];

/** Contact page component. Lazy-loaded by the `contact` route in src/App.tsx. */
export default function ContactPage() {
  const [intent, setIntent] = useState<IntentId>("hello");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "err">(
    "idle"
  );
  const [statusMsg, setStatusMsg] = useState("");

  // INTENTS[6] is the "hello" entry; the fallback assumes that array order.
  const selected = INTENTS.find((i) => i.id === intent) ?? INTENTS[6];

  const mailtoHref = `mailto:${person.email}?subject=${encodeURIComponent(
    selected.subject
  )}${message ? `&body=${encodeURIComponent(message)}` : ""}`;

  /** Sends the form through `/api/send-email`. Clears the message on success; shows the server message either way. */
  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setStatus("sending");
    const result = await EmailService.sendContactEmail({
      name: name || "Visitor",
      email,
      subject: selected.subject,
      message,
      service: selected.label,
      [CONTACT_HONEYPOT_FIELD]: honeypot,
    });
    if (result.success) {
      setStatus("ok");
      setStatusMsg(result.message);
      setMessage("");
    } else {
      setStatus("err");
      setStatusMsg(result.message);
    }
  }

  return (
    <>
      <PageSEO
        title="Contact"
        description="Email Ayush about work, products, research, or a quiet hello."
        path="/contact"
      />
      <div className="site-shell page-section">
        <PageHeader
          label="Contact"
          title="Get in touch"
          dek={`Pick an intent, write a short note. Usual reply time: ${person.responseTime}.`}
          updated={pageUpdatedAt("contact")}
        />

        <ReadingSurface variant="neutral" rail flush className="mb-10">
          <Prose>
            <p>
              Direct email always works:{" "}
              <a href={`mailto:${person.email}`} className="link-accent">
                {person.email}
              </a>
              . Phone:{" "}
              <a href={`tel:${person.phone}`} className="link-accent">
                {person.phoneDisplay}
              </a>
              , or message me on{" "}
              <a
                href={person.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="link-accent"
              >
                WhatsApp
              </a>
              . For a scheduled call, use{" "}
              <a
                href={person.primaryProfiles.cal}
                target="_blank"
                rel="noopener noreferrer"
                className="link-accent"
              >
                Calendly
              </a>
              . I usually reply within {person.responseTime}.
            </p>
          </Prose>
        </ReadingSurface>

        <fieldset className="mb-8">
          <legend className="label mb-3">Intent</legend>
          <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Contact intent">
            {INTENTS.map((i) => (
              <button
                key={i.id}
                type="button"
                role="radio"
                aria-checked={intent === i.id}
                onClick={() => setIntent(i.id)}
                className={`btn ${intent === i.id ? "btn-active" : ""}`}
              >
                {i.label}
              </button>
            ))}
          </div>
        </fieldset>

        <form onSubmit={onSubmit} className="max-w-measure space-y-5">
          <div>
            <label htmlFor="contact-name" className="label mb-1 block">
              Name
            </label>
            <input
              id="contact-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-sm border border-rule bg-paper-elevated px-3 py-2 text-ink"
              autoComplete="name"
              maxLength={CONTACT_FIELD_LIMITS.name}
            />
          </div>
          <div>
            <label htmlFor="contact-email" className="label mb-1 block">
              Email
            </label>
            <input
              id="contact-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-sm border border-rule bg-paper-elevated px-3 py-2 text-ink"
              autoComplete="email"
              maxLength={CONTACT_FIELD_LIMITS.email}
            />
          </div>
          {/* Honeypot: never displayed, so people and browser autofill leave it empty. */}
          <div hidden aria-hidden="true">
            <label htmlFor="contact-hp">Leave this field empty</label>
            <input
              id="contact-hp"
              name="hp_field"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
            />
          </div>
          <div>
            <label htmlFor="contact-message" className="label mb-1 block">
              Message
            </label>
            <textarea
              id="contact-message"
              required
              rows={5}
              maxLength={CONTACT_FIELD_LIMITS.message}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full rounded-sm border border-rule bg-paper-elevated px-3 py-2 text-ink"
            />
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              type="submit"
              className="btn-primary btn-contact"
              disabled={status === "sending"}
            >
              {status === "sending" ? "Sending…" : "Send"}
            </button>
            <a href={mailtoHref} className="btn-secondary btn-email">
              Open mail app
            </a>
          </div>
          <ReadingSurface variant="neutral" flush>
            <p className="text-sm text-ink-muted">
              The form sends your message by email and does not store it. See{" "}
              <Link to="/privacy" className="btn-action">
                privacy
              </Link>
              .
            </p>
          </ReadingSurface>
          {statusMsg && (
            <p
              role="status"
              className={`text-sm ${
                status === "ok" ? "text-accent" : "text-signal"
              }`}
            >
              {statusMsg}
            </p>
          )}
        </form>

        {contactSections.map((section) => (
          <section key={section.heading} className="mt-12">
            <SectionHeading title={section.heading} />
            <ReadingSurface variant="neutral" flush>
              <Prose>
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </Prose>
            </ReadingSurface>
          </section>
        ))}
      </div>
    </>
  );
}
