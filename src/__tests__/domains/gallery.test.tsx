/**
 * Tests for the Personal Gallery (`/gallery`), protected admin studio (`/gallery/manage`),
 * More dropdown navigation, lightbox + zoom controls, privacy controls, and `/api/gallery`.
 *
 * Connects to:
 * - `src/pages/portfolio/GalleryPage.tsx`, `src/pages/portfolio/GalleryManagePage.tsx`
 * - `src/components/gallery/GalleryLightbox.tsx`
 * - `api/gallery.ts` (`handleGalleryRequest`)
 */
import { describe, expect, it, beforeEach, afterEach } from "vitest";
import { fireEvent, render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { AppRoutes } from "../../App";
import { ThemeProvider } from "../../contexts/ThemeContext";
import { handleGalleryRequest } from "../../../api/gallery";
import { saveGallerySnapshot, defaultGallerySnapshot } from "../../lib/gallery/galleryStore";

/** Renders the app at a given route. */
function renderAt(path: string) {
  return render(
    <ThemeProvider>
      <MemoryRouter initialEntries={[path]}>
        <AppRoutes />
      </MemoryRouter>
    </ThemeProvider>,
  );
}

describe("Personal Gallery UI & Navigation", () => {
  beforeEach(() => {
    window.localStorage.clear();
    window.sessionStorage.clear();
  });

  it("lists Gallery under the More dropdown in SiteHeader", async () => {
    const { container } = renderAt("/");
    await screen.findByRole("group", { name: "Proof of work" }, { timeout: 5000 });
    const header = container.querySelector("header") as HTMLElement;
    const galleryLink = within(header).getByRole("link", { name: "Gallery" });
    expect(galleryLink).toHaveAttribute("href", "/gallery");
  });

  it("renders /gallery with category filters, lightbox, and zoom controls", async () => {
    renderAt("/gallery");
    expect(
      await screen.findByRole("heading", { level: 1, name: "Gallery" }, { timeout: 5000 }),
    ).toBeInTheDocument();

    // Open the seeded conference speaker portrait in the lightbox
    const photoBtn = screen.getByRole("button", {
      name: /Open photograph: Conference speaker portrait at the podium/i,
    });
    fireEvent.click(photoBtn);

    const dialog = screen.getByRole("dialog");
    expect(within(dialog).getByText(/100%/)).toBeInTheDocument();

    fireEvent.click(within(dialog).getByRole("button", { name: "Zoom in" }));
    expect(within(dialog).getByText(/125%/)).toBeInTheDocument();

    fireEvent.click(within(dialog).getByRole("button", { name: "Close lightbox" }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("hides private people from the public People & connections tab", async () => {
    const snap = defaultGallerySnapshot();
    snap.people.push(
      { id: "p-pub", name: "Public Collaborator", organization: "Open Lab", isPublic: true },
      { id: "p-priv", name: "Private Contact", organization: "Secret Co", isPublic: false },
    );
    saveGallerySnapshot(snap);

    renderAt("/gallery");
    await screen.findByRole("heading", { level: 1, name: "Gallery" }, { timeout: 5000 });

    fireEvent.click(screen.getByRole("tab", { name: /People & connections/i }));
    expect(screen.getByText("Public Collaborator")).toBeInTheDocument();
    expect(screen.queryByText("Private Contact")).not.toBeInTheDocument();
  });

  it("protects /gallery/manage behind an admin access key", async () => {
    renderAt("/gallery/manage");
    expect(
      await screen.findByRole("heading", { level: 1, name: "Manage Gallery" }, { timeout: 5000 }),
    ).toBeInTheDocument();
    expect(screen.getByLabelText(/Admin access key/i)).toBeInTheDocument();
    expect(screen.queryByText(/Bulk image upload/i)).not.toBeInTheDocument();

    fireEvent.change(screen.getByLabelText(/Admin access key/i), {
      target: { value: "owner-test-key" },
    });
    fireEvent.click(screen.getByRole("button", { name: /Unlock studio/i }));
    expect(screen.getByText(/Bulk image upload/i)).toBeInTheDocument();
  });
});

describe("Agentic Gallery API (/api/gallery)", () => {
  const prevAdmin = process.env.GALLERY_ADMIN_TOKEN;
  const prevAgent = process.env.GALLERY_AGENT_TOKEN;

  beforeEach(() => {
    process.env.GALLERY_ADMIN_TOKEN = "test-admin-secret";
    process.env.GALLERY_AGENT_TOKEN = "test-agent-secret";
  });

  afterEach(() => {
    process.env.GALLERY_ADMIN_TOKEN = prevAdmin;
    process.env.GALLERY_AGENT_TOKEN = prevAgent;
  });

  it("rejects unauthenticated writes and requires human approval for agent uploads", async () => {
    const unauth = await handleGalleryRequest(
      new Request("https://www.ayushrai.site/api/gallery", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "publish", id: "speaker-podium-portrait" }),
      }),
    );
    expect(unauth.status).toBe(401);

    // Agent upload defaults to pending_approval even if publishImmediately is requested
    const agentCreate = await handleGalleryRequest(
      new Request("https://www.ayushrai.site/api/gallery", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer test-agent-secret",
        },
        body: JSON.stringify({
          action: "create_item",
          item: {
            id: "agent-upload-1",
            src: "/images/gallery/events/demo.jpg",
            alt: "Agent uploaded event photo",
            caption: "Event photo awaiting approval",
            category: "events",
            tags: ["ai"],
            publishImmediately: true,
          },
        }),
      }),
    );
    expect(agentCreate.status).toBe(201);
    const createdBody = (await agentCreate.json()) as {
      item: { status: string };
      requiresHumanApproval: boolean;
    };
    expect(createdBody.item.status).toBe("pending_approval");
    expect(createdBody.requiresHumanApproval).toBe(true);

    // Agent cannot self-publish
    const agentPublish = await handleGalleryRequest(
      new Request("https://www.ayushrai.site/api/gallery", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer test-agent-secret",
        },
        body: JSON.stringify({ action: "publish", id: "agent-upload-1" }),
      }),
    );
    expect(agentPublish.status).toBe(403);

    // Public GET must NOT expose pending_approval item
    const publicGet = await handleGalleryRequest(
      new Request("https://www.ayushrai.site/api/gallery", { method: "GET" }),
    );
    const publicBody = (await publicGet.json()) as { items: Array<{ id: string }> };
    expect(publicBody.items.some((i) => i.id === "agent-upload-1")).toBe(false);
  });
});
