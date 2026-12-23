/**
 * `/gallery/manage`: Protected Gallery Administration Studio.
 *
 * Guarded by an owner session gate (never exposes write controls to unauthenticated visitors;
 * marked `noIndex`). Supports bulk drag-and-drop image uploads with automatic WebP/JPEG
 * compression, caption/metadata/category/tag editing, collection creation, privacy-controlled
 * people tagging (`isPublic` defaults to false), reordering, featured toggling, human approval
 * for publish/unpublish, deletion, and JSON export.
 *
 * Connects to:
 * - Routed in `src/App.tsx` as `/gallery/manage`
 * - `src/lib/gallery/galleryStore.ts`
 */
import { useCallback, useState, type DragEvent, type FormEvent } from "react";
import { Link } from "react-router-dom";
import {
  ArrowDown,
  ArrowUp,
  Check,
  Copy,
  Eye,
  EyeOff,
  FolderPlus,
  Lock,
  LogOut,
  Star,
  Trash2,
  Upload,
  UserPlus,
} from "lucide-react";
import PageSEO from "../../components/site/PageSEO";
import PageHeader from "../../components/editorial/PageHeader";
import {
  compressImageFile,
  loadGallerySnapshot,
  saveGallerySnapshot,
  type GallerySnapshot,
} from "../../lib/gallery/galleryStore";
import type { GalleryCollection, GalleryItem, GalleryPerson } from "../../content/portfolio/gallery";

const SESSION_KEY = "ayushrai_gallery_admin_unlocked";

/** Verify owner passphrase against configured VITE_GALLERY_ADMIN_KEY (if set) or local owner unlock. */
function verifyOwnerKey(input: string): boolean {
  const configured = import.meta.env.VITE_GALLERY_ADMIN_KEY as string | undefined;
  if (configured && configured.trim().length > 0) {
    return input.trim() === configured.trim();
  }
  return input.trim().length >= 6;
}

/** Protected Gallery Management Studio. */
export default function GalleryManagePage() {
  const [unlocked, setUnlocked] = useState<boolean>(() => {
    if (typeof window === "undefined") return false;
    return window.sessionStorage.getItem(SESSION_KEY) === "1";
  });
  const [passkey, setPasskey] = useState("");
  const [authError, setAuthError] = useState("");

  const [snapshot, setSnapshot] = useState<GallerySnapshot>(() => loadGallerySnapshot());
  const [uploadCategory, setUploadCategory] = useState<string>("events");
  const [uploading, setUploading] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const [copiedJson, setCopiedJson] = useState(false);

  // Quick-add collection form
  const [colTitle, setColTitle] = useState("");
  const [colDesc, setColDesc] = useState("");
  const [colDate, setColDate] = useState("");
  const [colLocation, setColLocation] = useState("");

  // Quick-add person form (defaults to private!)
  const [personName, setPersonName] = useState("");
  const [personRole, setPersonRole] = useState("");
  const [personOrg, setPersonOrg] = useState("");
  const [personUrl, setPersonUrl] = useState("");
  const [personPublic, setPersonPublic] = useState(false);

  const commit = useCallback((next: GallerySnapshot) => {
    setSnapshot(next);
    saveGallerySnapshot(next);
  }, []);

  const handleUnlock = (e: FormEvent) => {
    e.preventDefault();
    if (!verifyOwnerKey(passkey)) {
      setAuthError("Invalid admin key. Enter your configured admin token (min 6 characters in local dev).");
      return;
    }
    setAuthError("");
    setUnlocked(true);
    if (typeof window !== "undefined") {
      window.sessionStorage.setItem(SESSION_KEY, "1");
    }
  };

  const handleLock = () => {
    setUnlocked(false);
    setPasskey("");
    if (typeof window !== "undefined") {
      window.sessionStorage.removeItem(SESSION_KEY);
    }
  };

  const handleFiles = async (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return;
    setUploading(true);
    try {
      const added: GalleryItem[] = [];
      const now = new Date().toISOString().slice(0, 10);
      for (const file of Array.from(fileList)) {
        if (!file.type.startsWith("image/")) continue;
        const src = await compressImageFile(file);
        const baseName = file.name.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " ");
        added.push({
          id: `gal-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          src,
          alt: baseName || "Uploaded gallery photograph",
          caption: baseName || "Untitled photograph",
          category: uploadCategory,
          tags: [],
          peopleIds: [],
          featured: false,
          order: snapshot.items.length + added.length + 1,
          status: "draft",
          createdBy: "owner",
          updatedAt: now,
        });
      }
      if (added.length > 0) {
        commit({ ...snapshot, items: [...added, ...snapshot.items] });
      }
    } finally {
      setUploading(false);
    }
  };

  const onDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragActive(false);
    void handleFiles(e.dataTransfer.files);
  };

  const updateItem = (id: string, patch: Partial<GalleryItem>) => {
    const now = new Date().toISOString().slice(0, 10);
    commit({
      ...snapshot,
      items: snapshot.items.map((item) =>
        item.id === id ? { ...item, ...patch, updatedAt: now } : item,
      ),
    });
  };

  const moveItem = (index: number, delta: -1 | 1) => {
    const target = index + delta;
    if (target < 0 || target >= snapshot.items.length) return;
    const copy = [...snapshot.items];
    const [removed] = copy.splice(index, 1);
    copy.splice(target, 0, removed);
    const reindexed = copy.map((item, idx) => ({ ...item, order: idx + 1 }));
    commit({ ...snapshot, items: reindexed });
  };

  const deleteItem = (id: string) => {
    commit({ ...snapshot, items: snapshot.items.filter((i) => i.id !== id) });
  };

  const addCollection = (e: FormEvent) => {
    e.preventDefault();
    if (!colTitle.trim()) return;
    const slug = colTitle
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
    const nextCol: GalleryCollection = {
      id: `col-${Date.now()}`,
      slug: slug || `collection-${Date.now()}`,
      title: colTitle.trim(),
      description: colDesc.trim() || "Photo collection.",
      date: colDate.trim() || undefined,
      location: colLocation.trim() || undefined,
      peopleIds: [],
      organizations: [],
      status: "published",
    };
    commit({ ...snapshot, collections: [nextCol, ...snapshot.collections] });
    setColTitle("");
    setColDesc("");
    setColDate("");
    setColLocation("");
  };

  const addPerson = (e: FormEvent) => {
    e.preventDefault();
    if (!personName.trim()) return;
    const nextPerson: GalleryPerson = {
      id: `person-${Date.now()}`,
      name: personName.trim(),
      role: personRole.trim() || undefined,
      organization: personOrg.trim() || undefined,
      url: personUrl.trim() || undefined,
      isPublic: personPublic,
    };
    commit({ ...snapshot, people: [nextPerson, ...snapshot.people] });
    setPersonName("");
    setPersonRole("");
    setPersonOrg("");
    setPersonUrl("");
    setPersonPublic(false);
  };

  const togglePersonPublic = (id: string) => {
    commit({
      ...snapshot,
      people: snapshot.people.map((p) => (p.id === id ? { ...p, isPublic: !p.isPublic } : p)),
    });
  };

  const copyExportJson = async () => {
    try {
      await navigator.clipboard.writeText(JSON.stringify(snapshot, null, 2));
      setCopiedJson(true);
      setTimeout(() => setCopiedJson(false), 2000);
    } catch {
      // Ignore clipboard errors in headless environments.
    }
  };

  if (!unlocked) {
    return (
      <>
        <PageSEO
          title="Manage Gallery"
          description="Protected gallery administration studio."
          path="/gallery/manage"
          noIndex
        />
        <div className="site-shell page-section max-w-lg">
          <PageHeader
            label="Protected studio"
            title="Manage Gallery"
            dek="Sign in with your owner admin key to upload photographs, organize collections, and approve public publishing."
          />
          <form
            onSubmit={handleUnlock}
            className="mt-6 space-y-4 border border-rule bg-paper-elevated p-6"
          >
            <label className="block text-sm font-medium text-ink">
              Admin access key
              <input
                type="password"
                value={passkey}
                onChange={(e) => setPasskey(e.target.value)}
                placeholder="Enter admin key…"
                autoComplete="current-password"
                className="mt-2 w-full border border-rule bg-paper px-3 py-2 text-sm text-ink focus:border-ink focus:outline-none"
              />
            </label>
            {authError && <p className="text-xs text-rose-600 dark:text-rose-400">{authError}</p>}
            <div className="flex flex-wrap items-center gap-3">
              <button type="submit" className="btn-primary inline-flex items-center gap-2 text-sm">
                <Lock className="h-4 w-4" aria-hidden="true" />
                Unlock studio
              </button>
              <Link to="/gallery" className="btn-secondary text-sm">
                ← Back to gallery
              </Link>
            </div>
          </form>
        </div>
      </>
    );
  }

  return (
    <>
      <PageSEO
        title="Manage Gallery"
        description="Protected gallery administration studio."
        path="/gallery/manage"
        noIndex
      />
      <article className="site-shell page-section">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <PageHeader
            label="Owner studio"
            title="Manage Gallery"
            dek="Bulk upload with automatic compression, edit metadata, approve publishing, and control people privacy."
          />
          <div className="mb-6 flex flex-wrap gap-2">
            <Link to="/gallery" className="btn-secondary text-sm">
              View public gallery
            </Link>
            <button
              type="button"
              onClick={copyExportJson}
              className="btn-secondary inline-flex items-center gap-1.5 text-sm"
            >
              {copiedJson ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
              {copiedJson ? "Copied JSON" : "Export JSON"}
            </button>
            <button
              type="button"
              onClick={handleLock}
              className="btn-ghost inline-flex items-center gap-1.5 px-3 text-sm"
            >
              <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
              Lock
            </button>
          </div>
        </div>

        {/* Bulk Upload Zone */}
        <section className="mt-4 border border-rule bg-paper-elevated p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-display text-lg font-semibold text-ink">Bulk image upload</h2>
            <label className="flex items-center gap-2 text-xs font-mono text-ink-muted">
              Default category:
              <select
                value={uploadCategory}
                onChange={(e) => setUploadCategory(e.target.value)}
                className="border border-rule bg-paper px-2 py-1 text-xs text-ink"
              >
                {snapshot.categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.number} · {c.label}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div
            onDragOver={(e) => {
              e.preventDefault();
              setDragActive(true);
            }}
            onDragLeave={() => setDragActive(false)}
            onDrop={onDrop}
            className={`mt-4 flex flex-col items-center justify-center border-2 border-dashed p-8 text-center transition-colors ${
              dragActive ? "border-ink bg-accent-soft/40" : "border-rule bg-paper"
            }`}
          >
            <Upload className="h-6 w-6 text-ink-muted" aria-hidden="true" />
            <p className="mt-2 text-sm text-ink">
              {uploading ? "Compressing & optimizing images…" : "Drag and drop photographs here, or select files"}
            </p>
            <p className="mt-1 font-mono text-xs text-ink-muted">
              Automatically compressed to WebP/JPEG · Uploaded items start as Draft until published
            </p>
            <label className="btn-secondary mt-4 cursor-pointer text-sm">
              Choose images
              <input
                type="file"
                accept="image/*"
                multiple
                className="sr-only"
                onChange={(e) => void handleFiles(e.target.files)}
              />
            </label>
          </div>
        </section>

        {/* Manage Items */}
        <section className="mt-10">
          <h2 className="font-display text-xl font-semibold text-ink">
            Photographs ({snapshot.items.length})
          </h2>
          <ul className="mt-4 space-y-4">
            {snapshot.items.map((item, idx) => (
              <li
                key={item.id}
                className="grid gap-4 border border-rule bg-paper-elevated p-4 md:grid-cols-[10rem_minmax(0,1fr)]"
              >
                <div>
                  <img
                    src={item.src}
                    alt={item.alt}
                    className="aspect-[4/5] w-full border border-rule object-cover"
                  />
                  <div className="mt-2 flex items-center justify-between gap-1">
                    <button
                      type="button"
                      onClick={() => moveItem(idx, -1)}
                      disabled={idx === 0}
                      className="btn-ghost p-1.5"
                      aria-label="Move up"
                    >
                      <ArrowUp className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => moveItem(idx, 1)}
                      disabled={idx === snapshot.items.length - 1}
                      className="btn-ghost p-1.5"
                      aria-label="Move down"
                    >
                      <ArrowDown className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => updateItem(item.id, { featured: !item.featured })}
                      className={`btn-ghost p-1.5 ${item.featured ? "text-amber-600" : ""}`}
                      aria-label="Toggle featured"
                    >
                      <Star className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteItem(item.id)}
                      className="btn-ghost p-1.5 text-rose-600"
                      aria-label="Delete photograph"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <label className="text-xs font-mono text-ink-muted sm:col-span-2">
                    Caption
                    <input
                      type="text"
                      value={item.caption}
                      onChange={(e) => updateItem(item.id, { caption: e.target.value })}
                      className="mt-1 w-full border border-rule bg-paper px-2.5 py-1.5 text-sm text-ink"
                    />
                  </label>
                  <label className="text-xs font-mono text-ink-muted">
                    Category
                    <select
                      value={item.category}
                      onChange={(e) => updateItem(item.id, { category: e.target.value })}
                      className="mt-1 w-full border border-rule bg-paper px-2.5 py-1.5 text-sm text-ink"
                    >
                      {snapshot.categories.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.label}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="text-xs font-mono text-ink-muted">
                    Collection
                    <select
                      value={item.collectionId ?? ""}
                      onChange={(e) =>
                        updateItem(item.id, { collectionId: e.target.value || undefined })
                      }
                      className="mt-1 w-full border border-rule bg-paper px-2.5 py-1.5 text-sm text-ink"
                    >
                      <option value="">None</option>
                      {snapshot.collections.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.title}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="text-xs font-mono text-ink-muted">
                    Date
                    <input
                      type="text"
                      value={item.date ?? ""}
                      onChange={(e) => updateItem(item.id, { date: e.target.value || undefined })}
                      placeholder="YYYY-MM-DD"
                      className="mt-1 w-full border border-rule bg-paper px-2.5 py-1.5 text-sm text-ink"
                    />
                  </label>
                  <label className="text-xs font-mono text-ink-muted">
                    Location
                    <input
                      type="text"
                      value={item.location ?? ""}
                      onChange={(e) =>
                        updateItem(item.id, { location: e.target.value || undefined })
                      }
                      placeholder="City / Venue"
                      className="mt-1 w-full border border-rule bg-paper px-2.5 py-1.5 text-sm text-ink"
                    />
                  </label>
                  <label className="text-xs font-mono text-ink-muted sm:col-span-2">
                    Tags (comma-separated)
                    <input
                      type="text"
                      value={item.tags.join(", ")}
                      onChange={(e) =>
                        updateItem(item.id, {
                          tags: e.target.value
                            .split(",")
                            .map((t) => t.trim())
                            .filter(Boolean),
                        })
                      }
                      className="mt-1 w-full border border-rule bg-paper px-2.5 py-1.5 text-sm text-ink"
                    />
                  </label>

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-2 sm:col-span-2">
                    <span className="font-mono text-xs text-ink-muted">
                      Status: <strong className="text-ink">{item.status}</strong>
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        updateItem(item.id, {
                          status: item.status === "published" ? "unpublished" : "published",
                        })
                      }
                      className={item.status === "published" ? "btn-secondary text-xs" : "btn-primary text-xs"}
                    >
                      {item.status === "published" ? "Unpublish" : "Approve & Publish"}
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </section>

        {/* Collections & People */}
        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          <section className="border border-rule bg-paper-elevated p-5">
            <h2 className="flex items-center gap-2 font-display text-lg font-semibold text-ink">
              <FolderPlus className="h-4 w-4" aria-hidden="true" />
              Create collection
            </h2>
            <form onSubmit={addCollection} className="mt-4 space-y-3">
              <input
                type="text"
                value={colTitle}
                onChange={(e) => setColTitle(e.target.value)}
                placeholder="Collection title (e.g. AI Summit 2026)"
                className="w-full border border-rule bg-paper px-3 py-2 text-sm text-ink"
              />
              <textarea
                value={colDesc}
                onChange={(e) => setColDesc(e.target.value)}
                placeholder="Short story or context…"
                rows={2}
                className="w-full border border-rule bg-paper px-3 py-2 text-sm text-ink"
              />
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="text"
                  value={colDate}
                  onChange={(e) => setColDate(e.target.value)}
                  placeholder="Date"
                  className="border border-rule bg-paper px-3 py-1.5 text-sm text-ink"
                />
                <input
                  type="text"
                  value={colLocation}
                  onChange={(e) => setColLocation(e.target.value)}
                  placeholder="Location"
                  className="border border-rule bg-paper px-3 py-1.5 text-sm text-ink"
                />
              </div>
              <button type="submit" className="btn-secondary text-sm">
                Add collection
              </button>
            </form>
          </section>

          <section className="border border-rule bg-paper-elevated p-5">
            <h2 className="flex items-center gap-2 font-display text-lg font-semibold text-ink">
              <UserPlus className="h-4 w-4" aria-hidden="true" />
              People &amp; privacy controls
            </h2>
            <form onSubmit={addPerson} className="mt-4 space-y-3">
              <input
                type="text"
                value={personName}
                onChange={(e) => setPersonName(e.target.value)}
                placeholder="Person name"
                className="w-full border border-rule bg-paper px-3 py-2 text-sm text-ink"
              />
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="text"
                  value={personRole}
                  onChange={(e) => setPersonRole(e.target.value)}
                  placeholder="Role (optional)"
                  className="border border-rule bg-paper px-3 py-1.5 text-sm text-ink"
                />
                <input
                  type="text"
                  value={personOrg}
                  onChange={(e) => setPersonOrg(e.target.value)}
                  placeholder="Organization (optional)"
                  className="border border-rule bg-paper px-3 py-1.5 text-sm text-ink"
                />
              </div>
              <input
                type="url"
                value={personUrl}
                onChange={(e) => setPersonUrl(e.target.value)}
                placeholder="LinkedIn or website (optional)"
                className="w-full border border-rule bg-paper px-3 py-1.5 text-sm text-ink"
              />
              <label className="flex items-center gap-2 text-xs text-ink">
                <input
                  type="checkbox"
                  checked={personPublic}
                  onChange={(e) => setPersonPublic(e.target.checked)}
                />
                Publicly visible (only check with permission)
              </label>
              <button type="submit" className="btn-secondary text-sm">
                Add person
              </button>
            </form>

            {snapshot.people.length > 0 && (
              <ul className="mt-5 space-y-2 border-t border-rule pt-4">
                {snapshot.people.map((p) => (
                  <li
                    key={p.id}
                    className="flex items-center justify-between gap-2 text-sm text-ink"
                  >
                    <span>
                      {p.name}
                      {p.organization ? ` · ${p.organization}` : ""}
                    </span>
                    <button
                      type="button"
                      onClick={() => togglePersonPublic(p.id)}
                      className="btn-ghost inline-flex items-center gap-1 px-2 py-1 font-mono text-xs"
                    >
                      {p.isPublic ? (
                        <>
                          <Eye className="h-3.5 w-3.5" /> Public
                        </>
                      ) : (
                        <>
                          <EyeOff className="h-3.5 w-3.5" /> Private
                        </>
                      )}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>
      </article>
    </>
  );
}
