/**
 * `/gallery`: Personal Gallery — Life, People, Events, Communities, Awards & Behind the Scenes.
 *
 * Editorial visual archive featuring:
 * - Masonry/editorial photograph grid with category filters, search, and tag filtering
 * - Full-screen zoomable lightbox (`GalleryLightbox`) with prev/next navigation
 * - Collections & Stories browser
 * - Privacy-respecting People & Connections directory (only `isPublic` entries shown; no facial recognition)
 * - Dedicated Awards & Recognition visual section
 * - Clean empty-slot cards for categories awaiting uploaded photographs (no fake stock images)
 *
 * Connects to:
 * - Routed in `src/App.tsx` as `/gallery`; listed under "More" in `SiteHeader.tsx`
 * - `src/content/portfolio/gallery.ts`, `src/lib/gallery/galleryStore.ts`
 */
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  Award,
  Calendar,
  Camera,
  FolderOpen,
  Lock,
  MapPin,
  Search,
  Sparkles,
  Users,
} from "lucide-react";
import PageSEO from "../../components/site/PageSEO";
import PageHeader from "../../components/editorial/PageHeader";
import ReadingSurface from "../../components/editorial/ReadingSurface";
import SectionHeading from "../../components/editorial/SectionHeading";
import { toneBandClass } from "../../components/editorial/domainSurfaces";
import GalleryLightbox from "../../components/gallery/GalleryLightbox";
import { loadGallerySnapshot } from "../../lib/gallery/galleryStore";
import type { GalleryPerson } from "../../content/portfolio/gallery";

type GalleryTab = "photos" | "collections" | "people" | "awards";

/** Public Personal Gallery page. */
export default function GalleryPage() {
  const snapshot = useMemo(() => loadGallerySnapshot(), []);
  const [tab, setTab] = useState<GalleryTab>("photos");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [selectedTag, setSelectedTag] = useState<string>("");
  const [selectedCollectionId, setSelectedCollectionId] = useState<string>("");
  const [query, setQuery] = useState("");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const publishedItems = useMemo(
    () =>
      snapshot.items
        .filter((item) => item.status === "published")
        .sort((a, b) => a.order - b.order),
    [snapshot.items],
  );

  const publishedCollections = useMemo(
    () => snapshot.collections.filter((c) => c.status === "published"),
    [snapshot.collections],
  );

  const publicPeople = useMemo(
    () => snapshot.people.filter((p) => p.isPublic),
    [snapshot.people],
  );

  const peopleById = useMemo(() => {
    const map = new Map<string, GalleryPerson>();
    for (const p of snapshot.people) map.set(p.id, p);
    return map;
  }, [snapshot.people]);

  const allTags = useMemo(() => {
    const set = new Set<string>();
    for (const item of publishedItems) {
      for (const tag of item.tags) set.add(tag);
    }
    return [...set].sort();
  }, [publishedItems]);

  const normalizedQuery = query.trim().toLowerCase();

  const filteredItems = useMemo(() => {
    return publishedItems.filter((item) => {
      if (selectedCategory !== "all" && item.category !== selectedCategory) return false;
      if (selectedTag && !item.tags.includes(selectedTag)) return false;
      if (selectedCollectionId && item.collectionId !== selectedCollectionId) return false;
      if (normalizedQuery) {
        const hay = [
          item.caption,
          item.description ?? "",
          item.eventName ?? "",
          item.location ?? "",
          ...item.tags,
        ]
          .join(" ")
          .toLowerCase();
        if (!hay.includes(normalizedQuery)) return false;
      }
      return true;
    });
  }, [publishedItems, selectedCategory, selectedTag, selectedCollectionId, normalizedQuery]);

  const awardItems = useMemo(
    () => publishedItems.filter((item) => item.category === "awards" || Boolean(item.awardMeta)),
    [publishedItems],
  );

  const activeCategoryObj = snapshot.categories.find((c) => c.id === selectedCategory);

  return (
    <>
      <PageSEO
        title="Gallery"
        description="Personal visual archive of Ayush Rai — life moments, conferences, communities, people, awards, and behind-the-scenes work."
        path="/gallery"
      />
      <article className="site-shell page-section">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <PageHeader
            label="Visual archive"
            title="Gallery"
            dek="Life, people, conferences, communities, milestones, and behind-the-scenes moments. Only real photographs appear here — empty slots stay honest until uploaded."
          />
          <Link
            to="/gallery/manage"
            className="btn-secondary mb-6 inline-flex items-center gap-2 text-sm"
          >
            <Lock className="h-3.5 w-3.5" aria-hidden="true" />
            Manage gallery
          </Link>
        </div>

        {/* View switcher */}
        <div
          className="mt-4 flex flex-wrap gap-2 border-b border-rule pb-4"
          role="tablist"
          aria-label="Gallery views"
        >
          {(
            [
              { id: "photos", label: "All photographs", icon: Camera, count: publishedItems.length },
              { id: "collections", label: "Collections & stories", icon: FolderOpen, count: publishedCollections.length },
              { id: "people", label: "People & connections", icon: Users, count: publicPeople.length },
              { id: "awards", label: "Awards & milestones", icon: Award, count: awardItems.length },
            ] as const
          ).map((t) => {
            const Icon = t.icon;
            const active = tab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setTab(t.id)}
                className={`inline-flex items-center gap-2 border px-3.5 py-2 text-sm transition-colors ${
                  active
                    ? "border-ink bg-accent-soft/60 font-medium text-ink"
                    : "border-rule bg-paper-elevated text-ink-muted hover:border-ink-faint hover:text-ink"
                }`}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
                <span>{t.label}</span>
                <span className="font-mono text-xs text-ink-muted">({t.count})</span>
              </button>
            );
          })}
        </div>

        {/* PHOTOS TAB */}
        {tab === "photos" && (
          <section className="mt-8" aria-label="Photographs">
            {/* Search & Filters */}
            <div className="space-y-4 border border-rule bg-paper-elevated p-4 sm:p-5">
              <label className="flex items-center gap-3 border-b border-rule pb-3 text-sm">
                <Search className="h-4 w-4 shrink-0 text-ink-muted" aria-hidden="true" />
                <span className="sr-only">Search gallery photographs</span>
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search captions, events, locations, or tags…"
                  className="w-full bg-transparent text-sm text-ink placeholder:text-ink-muted focus:outline-none"
                />
                {(query || selectedTag || selectedCollectionId || selectedCategory !== "all") && (
                  <button
                    type="button"
                    onClick={() => {
                      setQuery("");
                      setSelectedTag("");
                      setSelectedCollectionId("");
                      setSelectedCategory("all");
                    }}
                    className="shrink-0 font-mono text-xs text-ink-muted hover:text-ink"
                  >
                    Reset
                  </button>
                )}
              </label>

              {/* Category pills */}
              <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
                <button
                  type="button"
                  aria-pressed={selectedCategory === "all"}
                  onClick={() => setSelectedCategory("all")}
                  className={`border px-3 py-1.5 text-xs font-mono transition-colors ${
                    selectedCategory === "all"
                      ? "border-ink bg-ink text-paper"
                      : "border-rule bg-paper text-ink-muted hover:border-ink-faint hover:text-ink"
                  }`}
                >
                  All categories ({publishedItems.length})
                </button>
                {snapshot.categories.map((cat) => {
                  const count = publishedItems.filter((i) => i.category === cat.id).length;
                  const active = selectedCategory === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setSelectedCategory(cat.id)}
                      className={`border px-3 py-1.5 text-xs transition-colors ${
                        active
                          ? "border-ink bg-ink text-paper"
                          : "border-rule bg-paper text-ink-muted hover:border-ink-faint hover:text-ink"
                      }`}
                    >
                      <span className="font-mono opacity-75">{cat.number}</span> {cat.label} ({count})
                    </button>
                  );
                })}
              </div>

              {/* Tag chips */}
              {allTags.length > 0 && (
                <div className="flex flex-wrap items-center gap-1.5 pt-1">
                  <span className="font-mono text-xs text-ink-muted mr-1">Tags:</span>
                  {allTags.map((tag) => {
                    const active = selectedTag === tag;
                    return (
                      <button
                        key={tag}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setSelectedTag(active ? "" : tag)}
                        className={`border px-2 py-0.5 font-mono text-xs ${
                          active
                            ? "border-ink bg-accent-soft text-ink"
                            : "border-rule bg-paper text-ink-muted hover:text-ink"
                        }`}
                      >
                        #{tag}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Masonry Grid */}
            {filteredItems.length > 0 ? (
              <div className="mt-8 columns-1 gap-5 space-y-5 sm:columns-2 lg:columns-3">
                {filteredItems.map((item, idx) => (
                  <figure
                    key={item.id}
                    className="break-inside-avoid overflow-hidden border border-rule bg-paper-elevated transition-colors hover:border-ink"
                  >
                    <button
                      type="button"
                      onClick={() => setLightboxIndex(idx)}
                      className="group block w-full text-left"
                      aria-label={`Open photograph: ${item.caption}`}
                    >
                      <div className="overflow-hidden bg-paper">
                        <img
                          src={item.src}
                          alt={item.alt}
                          loading="lazy"
                          decoding="async"
                          className="w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                        />
                      </div>
                      <figcaption className="p-4">
                        <div className="flex items-center justify-between gap-2 font-mono text-xs text-ink-muted">
                          <span>
                            {snapshot.categories.find((c) => c.id === item.category)?.label ??
                              item.category}
                          </span>
                          {item.featured && (
                            <span className="inline-flex items-center gap-1 text-ink">
                              <Sparkles className="h-3 w-3" aria-hidden="true" />
                              Featured
                            </span>
                          )}
                        </div>
                        <p className="mt-1.5 font-display text-base font-semibold text-ink">
                          {item.caption}
                        </p>
                        {(item.date || item.location || item.eventName) && (
                          <p className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-ink-muted">
                            {item.date && (
                              <span className="inline-flex items-center gap-1">
                                <Calendar className="h-3 w-3" aria-hidden="true" />
                                {item.date}
                              </span>
                            )}
                            {item.location && (
                              <span className="inline-flex items-center gap-1">
                                <MapPin className="h-3 w-3" aria-hidden="true" />
                                {item.location}
                              </span>
                            )}
                            {item.eventName && <span>{item.eventName}</span>}
                          </p>
                        )}
                      </figcaption>
                    </button>
                  </figure>
                ))}
              </div>
            ) : (
              <div className="mt-8 border border-dashed border-rule bg-paper-elevated p-6 sm:p-8">
                <p className="font-mono text-xs uppercase tracking-wide text-ink-muted">
                  {activeCategoryObj
                    ? `${activeCategoryObj.number} · ${activeCategoryObj.label} — Ready for photographs`
                    : "No matching photographs"}
                </p>
                <p className="mt-2 max-w-measure text-sm leading-relaxed text-ink/85 sm:text-base">
                  {activeCategoryObj
                    ? `${activeCategoryObj.description} Drop real images into public${activeCategoryObj.assetDir} or upload via Manage Gallery.`
                    : "No photographs match the current filter. Reset filters or upload real images via Manage Gallery."}
                </p>
              </div>
            )}

            {/* Category slots overview */}
            <div className="mt-14 border-t border-rule pt-10">
              <SectionHeading title="Archive categories & asset folders" />
              <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {snapshot.categories.map((cat) => {
                  const count = publishedItems.filter((i) => i.category === cat.id).length;
                  return (
                    <li
                      key={cat.id}
                      className="flex flex-col justify-between border border-rule bg-paper-elevated p-5"
                    >
                      <div>
                        <div className="flex items-center justify-between font-mono text-xs text-ink-muted">
                          <span>{cat.number}</span>
                          <span>{count} {count === 1 ? "photo" : "photos"}</span>
                        </div>
                        <h3 className="mt-2 font-display text-lg font-semibold text-ink">
                          {cat.label}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-ink/85">
                          {cat.description}
                        </p>
                      </div>
                      <p className="mt-4 border-t border-rule pt-3 font-mono text-xs text-ink-muted">
                        public{cat.assetDir}
                      </p>
                    </li>
                  );
                })}
              </ul>
            </div>
          </section>
        )}

        {/* COLLECTIONS TAB */}
        {tab === "collections" && (
          <section className="mt-8" aria-label="Collections and stories">
            {publishedCollections.length === 0 ? (
              <ReadingSurface variant="neutral" rail flush>
                <p className="font-mono text-xs uppercase tracking-wide text-ink-muted">
                  Collections &amp; stories — open
                </p>
                <p className="mt-2 max-w-measure text-base leading-relaxed text-ink">
                  Event stories, conference sets, community meetups, trips, and project milestones
                  will appear here once grouped in Manage Gallery.
                </p>
              </ReadingSurface>
            ) : (
              <ul className="grid gap-5 md:grid-cols-2">
                {publishedCollections.map((col) => {
                  const count = publishedItems.filter((i) => i.collectionId === col.id).length;
                  return (
                    <li
                      key={col.id}
                      className="border border-rule bg-paper-elevated p-5"
                    >
                      {col.coverSrc && (
                        <img
                          src={col.coverSrc}
                          alt={col.title}
                          loading="lazy"
                          className="mb-4 aspect-[16/10] w-full object-cover"
                        />
                      )}
                      <div className="flex items-center justify-between font-mono text-xs text-ink-muted">
                        <span>{col.date ?? "Collection"}</span>
                        <span>{count} photos</span>
                      </div>
                      <h3 className="mt-1.5 font-display text-xl font-semibold text-ink">
                        {col.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-ink/85">{col.description}</p>
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedCollectionId(col.id);
                          setTab("photos");
                        }}
                        className="btn-action mt-4 text-sm"
                      >
                        Browse collection →
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </section>
        )}

        {/* PEOPLE TAB */}
        {tab === "people" && (
          <section className="mt-8 space-y-6" aria-label="People and connections">
            <div className={toneBandClass("neutral")}>
              <p className="font-mono text-xs uppercase tracking-wide text-ink-muted">
                Privacy-first people directory
              </p>
              <p className="mt-2 max-w-measure text-sm leading-relaxed text-ink/90 sm:text-base">
                People are tagged manually only with explicit permission. No automated facial
                recognition is used, and entries marked private stay hidden from public visitors.
              </p>
            </div>

            {publicPeople.length === 0 ? (
              <div className="border border-dashed border-rule bg-paper-elevated p-6">
                <p className="text-sm text-ink/85 sm:text-base">
                  No public people profiles published yet. Add and approve public connections in{" "}
                  <Link to="/gallery/manage" className="btn-action">
                    Manage gallery
                  </Link>
                  .
                </p>
              </div>
            ) : (
              <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {publicPeople.map((p) => {
                  const photoCount = publishedItems.filter((i) => i.peopleIds.includes(p.id)).length;
                  return (
                    <li key={p.id} className="border border-rule bg-paper-elevated p-5">
                      <h3 className="font-display text-lg font-semibold text-ink">{p.name}</h3>
                      {(p.role || p.organization) && (
                        <p className="mt-1 text-sm text-ink/85">
                          {[p.role, p.organization].filter(Boolean).join(" · ")}
                        </p>
                      )}
                      <div className="mt-3 flex items-center justify-between font-mono text-xs text-ink-muted">
                        <span>{photoCount} tagged {photoCount === 1 ? "photo" : "photos"}</span>
                        {p.url && (
                          <a
                            href={p.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-action"
                          >
                            Profile ↗
                          </a>
                        )}
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}
          </section>
        )}

        {/* AWARDS TAB */}
        {tab === "awards" && (
          <section className="mt-8 space-y-6" aria-label="Awards and milestones">
            <ReadingSurface variant="warm" rail flush>
              <p className="max-w-measure text-base leading-relaxed text-ink">
                Certificates, awards, competitions, and milestone photographs — documented plainly
                with issuing organizations, dates, and verification links where available.
              </p>
            </ReadingSurface>

            {awardItems.length === 0 ? (
              <div className="border border-dashed border-rule bg-paper-elevated p-6">
                <p className="font-mono text-xs uppercase tracking-wide text-ink-muted">
                  05 · Awards &amp; Recognition — Empty slot
                </p>
                <p className="mt-2 max-w-measure text-sm leading-relaxed text-ink/85 sm:text-base">
                  Add verified certificate or award photographs to{" "}
                  <code className="font-mono text-xs">public/images/gallery/awards/</code> or via{" "}
                  <Link to="/gallery/manage" className="btn-action">
                    Manage gallery
                  </Link>
                  .
                </p>
              </div>
            ) : (
              <ul className="grid gap-5 md:grid-cols-2">
                {awardItems.map((item) => (
                  <li key={item.id} className="border border-rule bg-paper-elevated p-5">
                    <img
                      src={item.src}
                      alt={item.alt}
                      loading="lazy"
                      className="mb-4 aspect-[16/10] w-full object-cover"
                    />
                    <div className="flex items-center justify-between font-mono text-xs text-ink-muted">
                      <span>{item.awardMeta?.kind ?? "Award"}</span>
                      <span>{item.awardMeta?.dateReceived ?? item.date ?? ""}</span>
                    </div>
                    <h3 className="mt-1.5 font-display text-lg font-semibold text-ink">
                      {item.caption}
                    </h3>
                    {item.awardMeta?.issuingOrganization && (
                      <p className="mt-1 text-sm text-ink/85">
                        Issued by {item.awardMeta.issuingOrganization}
                      </p>
                    )}
                    {item.description && (
                      <p className="mt-2 text-sm leading-relaxed text-ink/85">{item.description}</p>
                    )}
                    {item.awardMeta?.verificationUrl && (
                      <a
                        href={item.awardMeta.verificationUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-action mt-3 inline-block text-sm"
                      >
                        Verify credential ↗
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </section>
        )}
      </article>

      <GalleryLightbox
        items={filteredItems}
        activeIndex={lightboxIndex}
        peopleById={peopleById}
        onClose={() => setLightboxIndex(null)}
        onSelectIndex={setLightboxIndex}
      />
    </>
  );
}
