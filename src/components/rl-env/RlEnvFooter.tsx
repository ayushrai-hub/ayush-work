/**
 * Footer for the RL Environment Engineer professional universe microsite.
 *
 * Purpose: cross-universe navigation links, quick section map, and local persistence
 * export/import/reset utilities so the user never loses workspace progress.
 *
 * Connects to:
 * - `src/components/rl-env/RlEnvLayout.tsx`
 * - `src/contexts/RlEnvContext.tsx` (`exportJson`, `importJson`, `resetAll`)
 */
import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Download, RotateCcw, Upload } from "lucide-react";
import { rlEnvMeta, rlEnvNavItems } from "../../content/rl-env";
import { useRlEnv } from "../../contexts/RlEnvContext";

/** Microsite footer with related universe links and state export/import controls. */
export default function RlEnvFooter() {
  const { state, exportJson, importJson, resetAll } = useRlEnv();
  const fileRef = useRef<HTMLInputElement>(null);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);

  const handleExport = () => {
    const blob = new Blob([exportJson()], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `rl-env-workspace-${state.updatedAt}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setStatusMsg("Workspace JSON exported.");
  };

  const handleImport = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const text = await file.text();
    const ok = importJson(text);
    setStatusMsg(ok ? "Workspace imported and persisted." : "Invalid workspace JSON file.");
    e.target.value = "";
  };

  const handleReset = () => {
    resetAll();
    setStatusMsg("Workspace reset to initial seed state.");
  };

  return (
    <footer className="site-footer site-footer--teal mt-20">
      <div className="site-footer__wash" aria-hidden="true" />
      <div className="site-shell site-footer__inner">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <p className="site-footer__col-label">
              Professional Universe
            </p>
            <h2 className="mt-2 font-display text-lg font-semibold text-ink">
              {rlEnvMeta.name}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">
              {rlEnvMeta.tagline}
            </p>
            <p className="mt-3 font-mono text-xs text-ink-faint">
              Local persistence active · Last saved {state.updatedAt}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={handleExport}
                className="inline-flex items-center gap-1.5 border border-rule bg-paper-elevated px-2.5 py-1.5 font-mono text-xs text-ink hover:border-ink"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                Export JSON
              </button>
              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                className="inline-flex items-center gap-1.5 border border-rule bg-paper-elevated px-2.5 py-1.5 font-mono text-xs text-ink hover:border-ink"
              >
                <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                Import JSON
              </button>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 border border-rule bg-paper-elevated px-2.5 py-1.5 font-mono text-xs text-ink-muted hover:border-ink hover:text-ink"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                Reset seed
              </button>
              <input
                ref={fileRef}
                type="file"
                accept="application/json"
                onChange={handleImport}
                className="hidden"
                aria-label="Import RL Environment workspace JSON"
              />
            </div>
            {statusMsg && (
              <p className="mt-2 font-mono text-xs text-accent" role="status">
                {statusMsg}
              </p>
            )}
          </div>

          <div>
            <p className="site-footer__col-label">
              Command Center Sections
            </p>
            <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-1.5 text-sm">
              {rlEnvNavItems.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="site-footer__link">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="site-footer__col-label">
              Connected Universes
            </p>
            <ul className="mt-3 space-y-1.5 text-sm">
              {rlEnvMeta.relatedUniverses.map((u) => (
                <li key={u.to}>
                  <Link to={u.to} className="site-footer__link">
                    {u.label}
                  </Link>
                  <span className="ml-1.5 text-xs text-ink-faint">— {u.note}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="site-footer__rule site-footer__rule--bottom" role="presentation" />
        <div className="site-footer__bottom">
          <div className="site-footer__meta">
            <span>RL Environment Engineer · Personal Engineering Command Center</span>
          </div>
          <p className="site-footer__closing">
            Deterministic environments, reproducible rollouts, verifiable rewards.
          </p>
        </div>
      </div>
    </footer>
  );
}
