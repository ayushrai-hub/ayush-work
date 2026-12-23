/**
 * Serverless API for the Personal Gallery (`/api/gallery`).
 *
 * Supports public read/search of published gallery items & collections, and authenticated
 * management operations for authorized AI agents and the site owner:
 * - `GET /api/gallery?category=&q=&collection=` — public published items & collections only.
 * - `POST /api/gallery` — requires `Authorization: Bearer <token>`:
 *   - Agent tokens (`GALLERY_AGENT_TOKEN`): can upload/create items, create collections,
 *     update metadata, categorize. New items default to `pending_approval` (human approval
 *     required before public publishing; agents cannot directly publish private photos).
 *   - Admin tokens (`GALLERY_ADMIN_TOKEN`): full permissions including `publish`, `unpublish`,
 *     and `delete`.
 *
 * Connects to:
 * - `src/content/portfolio/gallery.ts` (seed data & types)
 * - `src/__tests__/domains/gallery.test.tsx` (unit tests for auth, privacy, and approval gate)
 */
import { z } from "zod";
import {
  galleryCategories,
  initialGalleryCollections,
  initialGalleryItems,
  initialGalleryPeople,
  type GalleryCollection,
  type GalleryItem,
  type GalleryPerson,
} from "../src/content/portfolio/gallery";

/** One audit-log entry recorded for every mutating gallery API call. */
export interface GalleryAuditEntry {
  timestamp: string;
  actor: "admin" | "agent";
  action: string;
  targetId: string;
  status: string;
}

/** Mutable in-instance store (seeded from repo content; swap for DB adapter when configured). */
const store: {
  items: GalleryItem[];
  collections: GalleryCollection[];
  people: GalleryPerson[];
  audit: GalleryAuditEntry[];
} = {
  items: [...initialGalleryItems],
  collections: [...initialGalleryCollections],
  people: [...initialGalleryPeople],
  audit: [],
};

const createItemSchema = z.object({
  action: z.literal("create_item"),
  item: z.object({
    id: z.string().min(1).max(80).optional(),
    src: z.string().min(1),
    alt: z.string().min(1).max(240),
    caption: z.string().min(1).max(240),
    description: z.string().max(2000).optional(),
    category: z.string().min(1).max(60),
    collectionId: z.string().optional(),
    date: z.string().optional(),
    eventName: z.string().optional(),
    location: z.string().optional(),
    tags: z.array(z.string()).default([]),
    peopleIds: z.array(z.string()).default([]),
    featured: z.boolean().optional(),
    publishImmediately: z.boolean().optional(),
  }),
});

const updateItemSchema = z.object({
  action: z.literal("update_item"),
  id: z.string().min(1),
  patch: z.object({
    caption: z.string().min(1).max(240).optional(),
    description: z.string().max(2000).optional(),
    category: z.string().min(1).max(60).optional(),
    collectionId: z.string().optional(),
    date: z.string().optional(),
    eventName: z.string().optional(),
    location: z.string().optional(),
    tags: z.array(z.string()).optional(),
    featured: z.boolean().optional(),
  }),
});

const createCollectionSchema = z.object({
  action: z.literal("create_collection"),
  collection: z.object({
    id: z.string().min(1).max(80).optional(),
    slug: z.string().min(1).max(80),
    title: z.string().min(1).max(160),
    description: z.string().min(1).max(1000),
    coverSrc: z.string().optional(),
    date: z.string().optional(),
    location: z.string().optional(),
    organizations: z.array(z.string()).default([]),
  }),
});

const publishSchema = z.object({
  action: z.enum(["publish", "unpublish", "delete"]),
  id: z.string().min(1),
});

const mutationSchema = z.discriminatedUnion("action", [
  createItemSchema,
  updateItemSchema,
  createCollectionSchema,
  publishSchema,
]);

/** Resolve caller role from Authorization header against environment tokens. */
function resolveRole(authHeader: string | null): "admin" | "agent" | null {
  if (!authHeader?.startsWith("Bearer ")) return null;
  const token = authHeader.slice(7).trim();
  if (!token) return null;
  const adminToken = process.env.GALLERY_ADMIN_TOKEN;
  const agentToken = process.env.GALLERY_AGENT_TOKEN;
  if (adminToken && token === adminToken) return "admin";
  if (agentToken && token === agentToken) return "agent";
  return null;
}

/** Build a JSON Web Response. */
function json(data: unknown, status = 200): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": status === 200 ? "public, max-age=60" : "no-store",
    },
  });
}

/** Core Web Request handler for `/api/gallery`. */
export async function handleGalleryRequest(request: Request): Promise<Response> {
  const url = new URL(request.url);
  const method = request.method.toUpperCase();

  if (method === "GET") {
    const category = url.searchParams.get("category")?.trim() || "";
    const q = url.searchParams.get("q")?.trim().toLowerCase() || "";
    const collectionId = url.searchParams.get("collection")?.trim() || "";

    const publishedItems = store.items
      .filter((item) => item.status === "published")
      .filter((item) => !category || item.category === category)
      .filter((item) => !collectionId || item.collectionId === collectionId)
      .filter(
        (item) =>
          !q ||
          item.caption.toLowerCase().includes(q) ||
          (item.description ?? "").toLowerCase().includes(q) ||
          (item.eventName ?? "").toLowerCase().includes(q) ||
          item.tags.some((t) => t.toLowerCase().includes(q)),
      )
      .sort((a, b) => a.order - b.order);

    const publishedCollections = store.collections.filter((c) => c.status === "published");
    const publicPeople = store.people.filter((p) => p.isPublic);

    return json({
      categories: galleryCategories,
      items: publishedItems,
      collections: publishedCollections,
      people: publicPeople,
      total: publishedItems.length,
    });
  }

  if (method === "POST") {
    const role = resolveRole(request.headers.get("authorization"));
    if (!role) {
      return json(
        {
          error: {
            code: "unauthorized",
            message: "Valid Bearer token required (GALLERY_ADMIN_TOKEN or GALLERY_AGENT_TOKEN).",
          },
        },
        401,
      );
    }

    let body: unknown;
    try {
      body = await request.json();
    } catch {
      return json({ error: { code: "invalid_json", message: "Request body must be valid JSON." } }, 400);
    }

    const parsed = mutationSchema.safeParse(body);
    if (!parsed.success) {
      return json(
        {
          error: {
            code: "invalid_payload",
            message: parsed.error.issues[0]?.message ?? "Invalid gallery payload.",
          },
        },
        400,
      );
    }

    const data = parsed.data;
    const now = new Date().toISOString().slice(0, 10);

    if (data.action === "create_item") {
      // Human approval gate: agents can never auto-publish publicly.
      const status =
        role === "admin" && data.item.publishImmediately ? "published" : "pending_approval";
      const created: GalleryItem = {
        id: data.item.id ?? `gal-${Date.now()}`,
        src: data.item.src,
        alt: data.item.alt,
        caption: data.item.caption,
        description: data.item.description,
        category: data.item.category,
        collectionId: data.item.collectionId,
        date: data.item.date,
        eventName: data.item.eventName,
        location: data.item.location,
        tags: data.item.tags,
        peopleIds: data.item.peopleIds,
        featured: data.item.featured ?? false,
        order: store.items.length + 1,
        status,
        createdBy: role === "admin" ? "owner" : "agent",
        updatedAt: now,
      };
      store.items.push(created);
      store.audit.push({
        timestamp: new Date().toISOString(),
        actor: role,
        action: "create_item",
        targetId: created.id,
        status,
      });
      return json({ item: created, requiresHumanApproval: status === "pending_approval" }, 201);
    }

    if (data.action === "create_collection") {
      const status = role === "admin" ? "published" : "pending_approval";
      const created: GalleryCollection = {
        id: data.collection.id ?? `col-${Date.now()}`,
        slug: data.collection.slug,
        title: data.collection.title,
        description: data.collection.description,
        coverSrc: data.collection.coverSrc,
        date: data.collection.date,
        location: data.collection.location,
        peopleIds: [],
        organizations: data.collection.organizations,
        status,
      };
      store.collections.push(created);
      store.audit.push({
        timestamp: new Date().toISOString(),
        actor: role,
        action: "create_collection",
        targetId: created.id,
        status,
      });
      return json({ collection: created }, 201);
    }

    if (data.action === "update_item") {
      const idx = store.items.findIndex((i) => i.id === data.id);
      if (idx === -1) {
        return json({ error: { code: "not_found", message: "Gallery item not found." } }, 404);
      }
      store.items[idx] = { ...store.items[idx], ...data.patch, updatedAt: now };
      store.audit.push({
        timestamp: new Date().toISOString(),
        actor: role,
        action: "update_item",
        targetId: data.id,
        status: store.items[idx].status,
      });
      return json({ item: store.items[idx] }, 200);
    }

    if (data.action === "publish" || data.action === "unpublish" || data.action === "delete") {
      if (role !== "admin") {
        return json(
          {
            error: {
              code: "forbidden",
              message: "Human admin approval is required to publish, unpublish, or delete gallery items.",
            },
          },
          403,
        );
      }
      const idx = store.items.findIndex((i) => i.id === data.id);
      if (idx === -1) {
        return json({ error: { code: "not_found", message: "Gallery item not found." } }, 404);
      }
      if (data.action === "delete") {
        store.items.splice(idx, 1);
      } else {
        store.items[idx] = {
          ...store.items[idx],
          status: data.action === "publish" ? "published" : "unpublished",
          updatedAt: now,
        };
      }
      store.audit.push({
        timestamp: new Date().toISOString(),
        actor: role,
        action: data.action,
        targetId: data.id,
        status: data.action,
      });
      return json({ ok: true, action: data.action, id: data.id }, 200);
    }
  }

  return json({ error: { code: "method_not_allowed", message: "Use GET or POST." } }, 405);
}

/** Serverless default export compatible with Netlify Functions v2 and Vercel Node runtime. */
export default async function handler(req: unknown, res?: unknown) {
  if (req instanceof Request) return handleGalleryRequest(req);
  const nodeReq = req as {
    method?: string;
    url?: string;
    headers: Record<string, string | string[] | undefined>;
    body?: unknown;
  };
  const nodeRes = res as {
    status: (code: number) => typeof nodeRes;
    setHeader: (name: string, value: string) => void;
    end: (body?: string) => void;
  };
  const headers = new Headers();
  for (const [k, v] of Object.entries(nodeReq.headers ?? {})) {
    if (typeof v === "string") headers.set(k, v);
    else if (Array.isArray(v)) headers.set(k, v.join(", "));
  }
  const method = (nodeReq.method || "GET").toUpperCase();
  const body =
    method === "POST"
      ? typeof nodeReq.body === "string"
        ? nodeReq.body
        : JSON.stringify(nodeReq.body ?? null)
      : undefined;
  const host = headers.get("host") ?? "www.ayushrai.site";
  const webReq = new Request(new URL(nodeReq.url || "/api/gallery", `https://${host}`), {
    method,
    headers,
    body,
  });
  const response = await handleGalleryRequest(webReq);
  response.headers.forEach((v, k) => nodeRes.setHeader(k, v));
  nodeRes.status(response.status).end(await response.text());
}
