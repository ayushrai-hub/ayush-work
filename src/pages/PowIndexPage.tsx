/**
 * `/pow`: index of the proof-of-work role pages.
 *
 * Lists `powMenu` as tinted stage cards in the same order as the header hover menu.
 * Each card links to that role and repeats the one-line limit already published for the page.
 *
 * Connects to:
 * - Routed in src/App.tsx as `pow`. Prerendered via STATIC_PAGES in src/lib/publicRoutes.ts.
 * - src/content/powPages.ts (`powMenu`, `renderPowIndexBody` for `/pow.md`).
 * - The header POW control in src/components/site/SiteHeader.tsx links here and hovers the same list.
 */
import PageHeader from "../components/editorial/PageHeader";
import { heroBandClass, toneBandClass } from "../components/editorial/domainSurfaces";
import StageBrowseCard, { toneByIndex } from "../components/editorial/StageBrowseCard";
import PageSEO from "../components/site/PageSEO";
import { pageUpdatedAt, POW_PATH, powIndexDescription, powIndexTitle, powMenu } from "../content";

/** Proof-of-work index. Lazy-loaded by the `pow` route in src/App.tsx. */
export default function PowIndexPage() {
  return (
    <>
      <PageSEO title={powIndexTitle} description={powIndexDescription} path={POW_PATH} />
      <div className="site-shell page-section domain-page" data-domain="index">
        <header className={heroBandClass("index")}>
        <PageHeader
          label="Proof of work"
          title={powIndexTitle}
          dek="Each entry opens that engineering domain’s homepage or microsite. Demonstrations stay labeled as demonstrations."
          updated={pageUpdatedAt("pow")}
        />
        </header>
        <div className={toneBandClass("slate")}>
        <ul className="grid list-none grid-cols-1 gap-5 md:grid-cols-2 md:gap-6">
          {powMenu.map((item, index) => (
            <li key={item.to} className="min-w-0">
              <StageBrowseCard
                title={item.label}
                summary={item.note}
                href={item.to}
                meta={[item.short]}
                tone={toneByIndex(index)}
              />
            </li>
          ))}
        </ul>
        </div>
      </div>
    </>
  );
}
