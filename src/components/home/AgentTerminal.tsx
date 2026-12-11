/**
 * Dark terminal panel that shows how agents should read this site.
 *
 * Renders a monospace command with a working copy button and links to llms.txt
 * and related agent surfaces. Inspired by product setup terminals, without
 * claiming installs or actions that do not exist here.
 *
 * Connects to:
 * - homeGtm.agentFriendly in src/content/homeGtm.ts
 * - HomePage and WhoIsAyushPage
 */
import { useCallback, useState } from "react";
import { homeGtm } from "../../content";

/** Copyable agent setup terminal. */
export default function AgentTerminal() {
  const { title, command, links } = homeGtm.agentFriendly;
  const [copied, setCopied] = useState(false);

  /** Copies the Read command to the clipboard when the API is available. */
  const copy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(command);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }, [command]);

  return (
    <section
      id="built-for-agents"
      className="site-shell page-section border-t border-rule scroll-mt-20"
      aria-labelledby="agent-friendly-heading"
    >
      <div className="max-w-3xl">
        <p className="font-mono text-xs text-ink-faint">Agent surfaces</p>
        <h2
          id="agent-friendly-heading"
          className="mt-2 font-display text-3xl text-ink md:text-4xl"
        >
          {title}
        </h2>
        <p className="mt-4 max-w-measure text-ink-muted leading-relaxed">
          The same content powers the HTML pages, Markdown twins, search API, and MCP tools.
          Start with the index file, then open any path with <code className="font-mono text-sm">.md</code> appended.
        </p>
      </div>

      <div className="mt-8 overflow-hidden rounded-sm border border-rule bg-[#121211] text-[#e8e6df] shadow-sm">
        <div className="flex items-center justify-between border-b border-white/10 px-4 py-2">
          <span className="font-mono text-xs text-white/50">ayushrai.site · agent</span>
          <button
            type="button"
            onClick={copy}
            className="rounded-sm border border-white/15 px-2.5 py-1 font-mono text-xs text-white/80 transition-colors hover:border-white/40 hover:text-white"
          >
            {copied ? "Copied" : "Copy"}
          </button>
        </div>
        <pre className="overflow-x-auto p-5 font-mono text-sm leading-relaxed">
          <span className="text-[#7eb89a]">$</span> {command}
        </pre>
      </div>

      <nav className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm" aria-label="Agent documents">
        {links.map((link) => (
          <a key={link.href} href={link.href} className="link-underline">
            {link.label}
          </a>
        ))}
      </nav>
    </section>
  );
}
