/**
 * `/ai-engineering/skills` — AI engineering skills & tools directory.
 *
 * Uses the same ToolCatalog card grid as GTM Skills & Tools (logos, status
 * badges, three-column layout). Detailed evidence tables remain on the data
 * dossier and in the Markdown twin.
 *
 * Connects to:
 * - App.tsx; aiEngToolGroups; ToolCatalog
 * - AiEngineeringLayout chrome; PageSEO
 */
import { Link } from "react-router-dom";
import PageSEO from "../../components/site/PageSEO";
import ContactCta from "../../components/site/ContactCta";
import PageHeader from "../../components/editorial/PageHeader";
import ToolCatalog from "../../components/home/ToolCatalog";
import { aiEngToolGroups } from "../../content/domains/aiEngineeringHome";

/** AI Engineering skills page (GTM-parity tool directory). */
export default function AiEngineeringSkillsPage() {
  const toolCount = aiEngToolGroups.reduce((sum, group) => sum + group.items.length, 0);

  return (
    <>
      <PageSEO
        title="Skills & tools · AI Engineer"
        description="AI engineering skills and technologies Ayush Rai uses across evaluation, agents, retrieval, and product systems — with project evidence."
        path="/ai-engineering/skills"
      />
      <article>
        <div className="site-shell page-section">
          <PageHeader
            label="AI engineering"
            title="Skills & Tools"
            dek={`${aiEngToolGroups.length} categories · ${toolCount} tools. Logos are vendor marks. Status labels stay honest: Built with (public code), Used, or Experimented.`}
            tone="blue"
          />
          <p className="copy-block copy-block--blue copy-block--flush mb-2 text-sm">
            Prefer the{" "}
            <Link to="/ai-engineering/data" className="btn-action">
              Data &amp; Projects dossier
            </Link>{" "}
            for full evidence tables, benchmarks, and limitations. Site-wide GTM stack:{" "}
            <Link to="/skills-and-tools" className="btn-action">
              Skills &amp; tools (site)
            </Link>
            .
          </p>
        </div>
        <ToolCatalog
          embedded
          groups={aiEngToolGroups}
          showExploredBadge
          statusLabels={{
            shipped: "Built with",
            used: "Used",
            explored: "Experimented",
          }}
        />
        <section className="site-shell page-section border-t border-rule">
          <ContactCta prompt="If a tool maps to a role you are hiring for, open contact or the resume." />
        </section>
      </article>
    </>
  );
}
