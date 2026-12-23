/**
 * `/skills-and-tools`: full Modern GTM and engineering tools directory.
 *
 * Hosts the categorized ToolCatalog (existing stack preserved + extended GTM
 * directory). Homepage links here instead of inlining the full grid.
 *
 * Connects to:
 * - Routed in src/App.tsx; prerendered via STATIC_PAGES
 * - ToolCatalog, homeGtm.toolGroups, PageSEO, PageHeader, ContactCta
 * - Markdown twin via buildPages in markdown.ts
 */
import PageSEO from "../../components/site/PageSEO";
import ContactCta from "../../components/site/ContactCta";
import PageHeader from "../../components/editorial/PageHeader";
import ToolCatalog from "../../components/home/ToolCatalog";
import { homeGtm } from "../../content";

/** Skills and tools directory page. */
export default function SkillsAndToolsPage() {
  const toolCount = homeGtm.toolGroups.reduce((sum, group) => sum + group.items.length, 0);
  const uniqueNames = new Set(
    homeGtm.toolGroups.flatMap((group) => group.items.map((item) => item.name)),
  );

  return (
    <>
      <PageSEO
        title="Skills and tools"
        description="Modern GTM and engineering tools Ayush uses, ships, or studies — grouped by job."
        path="/skills-and-tools"
      />
      <article>
        <div className="site-shell page-section">
          <PageHeader
            label="Skills and tools"
            title="Modern GTM and engineering tools"
            dek={`${homeGtm.toolGroups.length} categories · ${toolCount} category entries · ${uniqueNames.size} unique tool names. Existing stack entries are preserved; newer GTM directory tools are marked explored unless already established.`}
          />
        </div>
        <ToolCatalog embedded />
        <section className="site-shell page-section border-t border-rule">
          <ContactCta prompt="For GTM systems work or stack questions, use contact or Calendly." />
        </section>
      </article>
    </>
  );
}
