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
        <p className="copy-block copy-block--flush mt-4">
          The same content powers the HTML pages, Markdown twins, search API, and MCP tools.
          Start with the index file, then open any path with <code className="font-mono text-sm">.md</code> appended.
        </p>
      </div>

      <div className="agent-terminal mt-8 overflow-hidden rounded-sm border border-rule shadow-sm">
        <div className="agent-terminal__chrome flex items-center justify-between border-b px-4 py-2">
          <span className="font-mono text-xs opacity-60">ayushrai.site · agent</span>
          <button type="button" onClick={copy} className="btn-action btn-github">
            {copied ? "Copied" : "Copy"}
          </button>
        </div>
        <pre className="agent-terminal__body overflow-x-auto p-5 font-mono text-sm leading-relaxed">
          <span className="agent-terminal__prompt">$</span> {command}
        </pre>
      </div>

      <nav className="mt-6 flex flex-wrap gap-2 text-sm" aria-label="Agent documents">
        {links.map((link) => (
          <a key={link.href} href={link.href} className="btn-action btn-architecture">
            {link.label}
          </a>
        ))}
      </nav>
    </section>
  );
}
