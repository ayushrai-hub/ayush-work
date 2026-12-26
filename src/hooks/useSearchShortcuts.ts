/**
 * Global keyboard shortcuts to open the site search dialog (`/` and Cmd/Ctrl+K).
 *
 * Cmd/Ctrl+K opens search from anywhere (including inputs). `/` opens search only
 * when focus is outside editable elements (input, textarea, select, contentEditable).
 *
 * Connects to:
 * - SiteLayout, AiEngineeringLayout, DomainMicrositeLayout, KnowledgeUniverseLayout, RlEnvLayout
 */
import { useEffect } from "react";

/** Registers global `/` and Cmd/Ctrl+K shortcuts that invoke `onOpen`. */
export function useSearchShortcuts(onOpen: () => void): void {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const tag = target?.tagName;
      const editable =
        tag === "INPUT" ||
        tag === "TEXTAREA" ||
        tag === "SELECT" ||
        target?.isContentEditable;

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        onOpen();
        return;
      }

      if (e.key === "/" && !editable && !e.metaKey && !e.ctrlKey && !e.altKey) {
        e.preventDefault();
        onOpen();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onOpen]);
}
