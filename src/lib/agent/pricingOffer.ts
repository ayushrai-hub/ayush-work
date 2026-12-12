/**
 * schema.org Offer JSON-LD for the free public API on `/pricing`.
 *
 * Ora pricing checks look for a discoverable price + currency. This site sells nothing;
 * the Offer states price 0 USD for the public read-only API and MCP.
 *
 * Connects to:
 * - PricingPage PageSEO jsonLd; tests in agentReadiness / publicOutput
 */
import { person } from "../../content";

/** SoftwareApplication + Offer (price 0) for the public API surface. */
export function pricingOfferJsonLd(): Record<string, unknown> {
  const base = person.siteUrl.replace(/\/$/, "");
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Ayush Rai portfolio API",
    applicationCategory: "DeveloperApplication",
    operatingSystem: "Any",
    url: `${base}/developers`,
    description:
      "Free public read-only REST API and MCP over published portfolio records. No paid tiers.",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
      availability: "https://schema.org/InStock",
      url: `${base}/pricing`,
      description: "Free public API and MCP. No account or API key.",
    },
  };
}
