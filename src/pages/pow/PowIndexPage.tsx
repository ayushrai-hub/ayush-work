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
import { Link } from "react-router-dom";
import PageHeader from "../../components/editorial/PageHeader";
import PortraitFrame from "../../components/editorial/PortraitFrame";
import ReadingSurface from "../../components/editorial/ReadingSurface";
import SectionHeading from "../../components/editorial/SectionHeading";
import { heroBandClass, toneBandClass } from "../../components/editorial/domainSurfaces";
import StageBrowseCard, { toneByIndex } from "../../components/editorial/StageBrowseCard";
import UniverseIcon from "../../components/knowledge/UniverseIcon";
import PowPageIcon from "../../components/pow/PowPageIcon";
import PageSEO from "../../components/site/PageSEO";
import { pageUpdatedAt, person, POW_PATH, powIndexDescription, powIndexTitle, powMenu } from "../../content";
import { knowledgeUniversesByCategory } from "../../content/universes/knowledgeUniverses";

/** Proof-of-work index. Lazy-loaded by the `pow` route in src/App.tsx. */
export default function PowIndexPage() {
  return (
    <>
      <PageSEO title={powIndexTitle} description={powIndexDescription} path={POW_PATH} />
      <div className="site-shell page-section domain-page" data-domain="index">
        <header className={heroBandClass("index")}>
          <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_16rem] lg:gap-12">
            <div className="min-w-0">
              <PageHeader
                label="Proof of work"
                title={powIndexTitle}
                dek="Each entry opens that engineering domain’s homepage or microsite. Demonstrations stay labeled as demonstrations."
                updated={pageUpdatedAt("pow")}
              />
            </div>
            {person.portrait && (
              <PortraitFrame
                src={person.portrait}
                alt={person.name}
                width={736}
                height={920}
                loading="eager"
                caption={`${person.name} · ${person.location}`}
                className="order-first w-44 sm:w-52 lg:order-none lg:w-full"
                imgClassName="aspect-[4/5] w-full object-cover object-[50%_20%]"
              />
            )}
          </div>
        </header>
        <div className={toneBandClass("slate")}>
        <ul className="grid list-none grid-cols-1 gap-5 md:grid-cols-2 md:gap-6">
          {powMenu.map((item, index) => (
            <li key={item.to} className="min-w-0">
              <StageBrowseCard
                title={item.label}
                summary={item.note}
                href={item.to}
                icon={<PowPageIcon to={item.to} className="h-3.5 w-3.5 shrink-0 text-ink-faint" />}
                meta={[item.short]}
                tone={toneByIndex(index)}
              />
            </li>
          ))}
        </ul>
        </div>

        <section className="mt-16 border-t border-rule pt-12" aria-label="Others">
          <div className={toneBandClass("neutral")}>
            <SectionHeading title="Others" />
            <ReadingSurface variant="neutral" rail flush className="mt-4">
              <p className="max-w-measure text-base leading-relaxed text-ink">
                Personal knowledge universes documenting active practice, public learning journals,
                architecture study, research notes, and open hypotheses across engineering, product,
                governance, startups, and emerging internet systems.
              </p>
            </ReadingSurface>

            <div className="mt-10 space-y-10">
              {knowledgeUniversesByCategory().map(({ category, universes }) => (
                <div key={category.id}>
                  <div className="mb-4 border-b border-rule pb-3">
                    <h3 className="font-display text-xl font-semibold text-ink">
                      {category.label}
                    </h3>
                    <p className="mt-1 max-w-measure text-sm leading-relaxed text-ink/85 sm:text-base">
                      {category.description}
                    </p>
                  </div>
                  <ul className="grid list-none grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {universes.map((u) => (
                      <li key={u.slug} className="min-w-0">
                        <Link
                          to={u.path}
                          className="flex h-full flex-col justify-between border border-rule bg-paper-elevated p-5 transition-colors hover:border-ink"
                        >
                          <div>
                            <div className="flex items-center justify-between gap-2 font-mono text-xs text-ink-muted">
                              <span className="inline-flex items-center gap-1.5 font-medium">
                                <UniverseIcon icon={u.icon} className="h-3.5 w-3.5 text-ink" />
                                Universe {u.number}
                              </span>
                              <span>{u.short}</span>
                            </div>
                            <h4 className="mt-2.5 font-display text-lg font-semibold text-ink">
                              {u.title}
                            </h4>
                            <p className="mt-2 text-sm leading-relaxed text-ink/85">
                              {u.tagline}
                            </p>
                          </div>
                          <p className="mt-4 border-t border-rule pt-3 font-mono text-xs text-ink-muted">
                            {u.postureLabel}
                          </p>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
