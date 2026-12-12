/**
 * `/ai-engineering/skills` — AI engineering skills & technologies table.
 *
 * Connects to:
 * - App.tsx; aiEngSkills from aiEngineeringHome.ts
 * - AiEngineeringLayout chrome; PageSEO
 */
import { Link } from "react-router-dom";
import PageSEO from "../components/site/PageSEO";
import ContactCta from "../components/site/ContactCta";
import PageHeader from "../components/editorial/PageHeader";
import SectionHeading from "../components/editorial/SectionHeading";
import {
  aiEngSkillDepthLabels,
  aiEngSkills,
} from "../content/aiEngineeringHome";

const CATEGORY_ORDER = [
  "Programming & Software Engineering",
  "Machine Learning & Data Science",
  "LLM Engineering",
  "AI Agents & Automation",
  "Retrieval & RAG",
  "Backend & Infrastructure",
  "Testing & Quality Engineering",
] as const;

/** AI Engineering skills page. */
export default function AiEngineeringSkillsPage() {
  const groups = CATEGORY_ORDER.map((category) => ({
    category,
    rows: aiEngSkills.filter((row) => row.category === category),
  })).filter((group) => group.rows.length > 0);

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
            dek="Organized by job. Depth labels stay honest: shipped public code, contract evaluation work, local repos, or explored labs. No arbitrary percentages."
          />

          <p className="mb-10 max-w-measure text-sm text-ink-muted">
            Prefer the{" "}
            <Link to="/ai-engineering/data" className="btn-action">
              Data &amp; Projects dossier
            </Link>{" "}
            for full tables, benchmarks, and limitations. Site-wide GTM stack:{" "}
            <Link to="/skills-and-tools" className="btn-action">
              Skills &amp; tools (site)
            </Link>
            .
          </p>

          {groups.map((group) => (
            <section key={group.category} className="mb-14">
              <SectionHeading title={group.category} />
              <div className="overflow-x-auto">
                <table className="w-full min-w-[48rem] text-left text-sm">
                  <thead>
                    <tr>
                      <th scope="col">Skill</th>
                      <th scope="col">Tools</th>
                      <th scope="col">Practical application</th>
                      <th scope="col">Project evidence</th>
                      <th scope="col">Depth</th>
                    </tr>
                  </thead>
                  <tbody>
                    {group.rows.map((row) => (
                      <tr key={`${group.category}-${row.skill}`}>
                        <td className="font-medium text-ink">{row.skill}</td>
                        <td className="text-ink-muted">{row.tools}</td>
                        <td className="text-ink-muted">{row.application}</td>
                        <td className="text-ink-muted">{row.evidence}</td>
                        <td>
                          <span className="font-mono text-xs text-ink-faint">
                            {aiEngSkillDepthLabels[row.depth]}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          ))}

          <ContactCta prompt="If a skill row maps to a role you are hiring for, open contact or the resume." />
        </div>
      </article>
    </>
  );
}
