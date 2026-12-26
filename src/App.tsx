/**
 * Route table for the live site, shared by the browser app and the build-time prerenderer.
 *
 * AppRoutes renders pages behind one Suspense fallback. Most routes use SiteLayout (GTM-first
 * main site). `/ai-engineering/*` uses AiEngineeringLayout. `/pow/*` role pages use
 * DomainMicrositeLayout (independent domain chrome). `/pow` index stays on SiteLayout.
 * App wraps routes in BrowserRouter and loads Google Analytics once on mount; entry-server.tsx
 * wraps AppRoutes in a StaticRouter instead, so initGA never runs during prerender.
 *
 * Connects to:
 * - src/main.tsx renders App; src/entry-server.tsx renders AppRoutes. src/__tests__/App.test.tsx.
 * - src/pages/* and src/components/site/SiteLayout.tsx; src/lib/analytics.ts (initGA).
 * - Proof-of-work routes: `pow` (PowIndexPage), `pow/fde` (FdePowPage), `pow/product-management`, and `pow/ml-engineer`.
 * - The product-management proof of work is `pow/product-management` (ProductManagementPowPage).
 * - The AI research proof of work is `pow/ai-research-engineering` (AiResearchEngineeringPowPage).
 * - The benchmark proof of work is `pow/ai-benchmark` (BenchmarkEngineeringPage).
 *   `pow/benchmark-engineering` redirects there.
 * - Prerendered paths come from src/lib/publicRoutes.ts, which must cover these routes.
 */
import { Suspense, lazy, useEffect } from "react";
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
} from "react-router-dom";
import { Fragment } from "react";
import SiteLayout from "./components/site/SiteLayout";
import { powMicrositeDomains } from "./content/domains/engineeringDomains";
import { knowledgeUniverses } from "./content/universes/knowledgeUniverses";
import { initGA } from "./lib/analytics";

const AiEngineeringLayout = lazy(() => import("./components/ai-engineering/AiEngineeringLayout"));
const DomainMicrositeLayout = lazy(() => import("./components/domain/DomainMicrositeLayout"));
const KnowledgeUniverseLayout = lazy(() => import("./components/knowledge/KnowledgeUniverseLayout"));
const RlEnvLayout = lazy(() => import("./components/rl-env/RlEnvLayout"));

const HomePage = lazy(() => import("./pages/main/HomePage"));
const WhoIsAyushPage = lazy(() => import("./pages/main/WhoIsAyushPage"));
const ExploreProjectsPage = lazy(() => import("./pages/portfolio/ExploreProjectsPage"));
const AboutPage = lazy(() => import("./pages/main/AboutPage"));
const WorkPage = lazy(() => import("./pages/portfolio/WorkPage"));
const WorkDetailPage = lazy(() => import("./pages/portfolio/WorkDetailPage"));
const ProductsPage = lazy(() => import("./pages/portfolio/ProductsPage"));
const ProductDetailPage = lazy(() => import("./pages/portfolio/ProductDetailPage"));
const ProductLogPage = lazy(() => import("./pages/portfolio/ProductLogPage"));
const ProjectsPage = lazy(() => import("./pages/portfolio/ProjectsPage"));
const ResearchPage = lazy(() => import("./pages/portfolio/ResearchPage"));
const ResearchDetailPage = lazy(() => import("./pages/portfolio/ResearchDetailPage"));
const WritingPage = lazy(() => import("./pages/portfolio/WritingPage"));
const WritingDetailPage = lazy(() => import("./pages/portfolio/WritingDetailPage"));
const NotesPage = lazy(() => import("./pages/portfolio/NotesPage"));
const NoteDetailPage = lazy(() => import("./pages/portfolio/NoteDetailPage"));
const GalleryPage = lazy(() => import("./pages/portfolio/GalleryPage"));
const GalleryManagePage = lazy(() => import("./pages/portfolio/GalleryManagePage"));
const NowPage = lazy(() => import("./pages/main/NowPage"));
const IdeasPage = lazy(() => import("./pages/main/IdeasPage"));
const PrinciplesPage = lazy(() => import("./pages/main/PrinciplesPage"));
const HowIWorkPage = lazy(() => import("./pages/main/HowIWorkPage"));
const TimelinePage = lazy(() => import("./pages/main/TimelinePage"));
const EducationPage = lazy(() => import("./pages/main/EducationPage"));
const LeadershipPage = lazy(() => import("./pages/main/LeadershipPage"));
const RecognitionPage = lazy(() => import("./pages/main/RecognitionPage"));
const ElsewherePage = lazy(() => import("./pages/main/ElsewherePage"));
const ContactPage = lazy(() => import("./pages/main/ContactPage"));
const ArchivePage = lazy(() => import("./pages/main/ArchivePage"));
const UsesPage = lazy(() => import("./pages/main/UsesPage"));
const SkillsAndToolsPage = lazy(() => import("./pages/portfolio/SkillsAndToolsPage"));
const ResumePage = lazy(() => import("./pages/main/ResumePage"));
const DesignSystemPage = lazy(() => import("./pages/platform/DesignSystemPage"));
const DevelopersPage = lazy(() => import("./pages/platform/DevelopersPage"));
const PricingPage = lazy(() => import("./pages/platform/PricingPage"));
const SandboxPage = lazy(() => import("./pages/platform/SandboxPage"));
const PrivacyPage = lazy(() => import("./pages/main/PrivacyPage"));
const DomainPage = lazy(() => import("./pages/platform/DomainPage"));
const AiEngineeringHomePage = lazy(() => import("./pages/ai-engineering/AiEngineeringHomePage"));
const AiEngineeringAboutPage = lazy(() => import("./pages/ai-engineering/AiEngineeringAboutPage"));
const AiEngineeringExperiencePage = lazy(
  () => import("./pages/ai-engineering/AiEngineeringExperiencePage"),
);
const AiEngineeringSkillsPage = lazy(() => import("./pages/ai-engineering/AiEngineeringSkillsPage"));
const GtmPage = lazy(() => import("./pages/gtm/GtmPage"));
const GtmKnowledgeMapPage = lazy(() => import("./pages/gtm/GtmKnowledgeMapPage"));
const PowIndexPage = lazy(() => import("./pages/pow/PowIndexPage"));
const FdePowPage = lazy(() => import("./pages/pow/FdePowPage"));
const FdeRelayPage = lazy(() => import("./pages/pow/FdeRelayPage"));
const ProductManagementPowPage = lazy(() => import("./pages/pow/ProductManagementPowPage"));
const MlEngineerPowPage = lazy(() => import("./pages/pow/MlEngineerPowPage"));
const AiResearchEngineeringPowPage = lazy(() => import("./pages/pow/AiResearchEngineeringPowPage"));
const BenchmarkEngineeringPage = lazy(() => import("./pages/pow/BenchmarkEngineeringPage"));
const FoundingEngineerPowPage = lazy(() => import("./pages/pow/FoundingEngineerPowPage"));
const DevopsPowPage = lazy(() => import("./pages/pow/DevopsPowPage"));
const CloudEngineerPowPage = lazy(() => import("./pages/pow/CloudEngineerPowPage"));
const AgenticPowPage = lazy(() => import("./pages/pow/AgenticPowPage"));
const RevopsPowPage = lazy(() => import("./pages/pow/RevopsPowPage"));
const AiDataScientistPowPage = lazy(() => import("./pages/pow/AiDataScientistPowPage"));
const DomainAboutPage = lazy(() => import("./pages/pow/DomainAboutPage"));
const DomainSkillsPage = lazy(() => import("./pages/pow/DomainSkillsPage"));
const DomainProjectsPage = lazy(() => import("./pages/pow/DomainProjectsPage"));
const KnowledgeUniversePage = lazy(() => import("./pages/universes/KnowledgeUniversePage"));
const UniverseAboutPage = lazy(() => import("./pages/universes/UniverseAboutPage"));
const UniverseTopicsPage = lazy(() => import("./pages/universes/UniverseTopicsPage"));
const UniverseProjectsPage = lazy(() => import("./pages/universes/UniverseProjectsPage"));
const RlEnvOverviewPage = lazy(() => import("./pages/rl-env/RlEnvOverviewPage"));
const RlEnvStagesPage = lazy(() => import("./pages/rl-env/RlEnvStagesPage"));
const RlEnvSkillsPage = lazy(() => import("./pages/rl-env/RlEnvSkillsPage"));
const RlEnvToolsPage = lazy(() => import("./pages/rl-env/RlEnvToolsPage"));
const RlEnvProjectsPage = lazy(() => import("./pages/rl-env/RlEnvProjectsPage"));
const RlEnvProjectDetailPage = lazy(() => import("./pages/rl-env/RlEnvProjectDetailPage"));
const RlEnvWorkflowsPage = lazy(() => import("./pages/rl-env/RlEnvWorkflowsPage"));
const RlEnvRoadmapPage = lazy(() => import("./pages/rl-env/RlEnvRoadmapPage"));
const RlEnvWorkspacePage = lazy(() => import("./pages/rl-env/RlEnvWorkspacePage"));
const RlEnvCareerPage = lazy(() => import("./pages/rl-env/RlEnvCareerPage"));
const RlEnvNotesPage = lazy(() => import("./pages/rl-env/RlEnvNotesPage"));
const NotFoundPage = lazy(() => import("./pages/main/NotFoundPage"));

/** Redirects `/pow/:slug` alias paths for knowledge universes to canonical `/pov/:slug`. */
function PowToPovRedirect({ slug }: { slug: string }) {
  return <Navigate to={`/pov/${slug}`} replace />;
}

/** Suspense placeholder shown while a lazy page chunk loads. */
function PageFallback() {
  return (
    <div className="site-shell py-24" role="status" aria-live="polite">
      <p className="text-sm text-ink-faint">Loading…</p>
    </div>
  );
}

/**
 * All routes, without a router. The caller supplies BrowserRouter (client) or StaticRouter (SSR).
 * DomainPage resolves its dossier from the current path.
 */
export function AppRoutes() {
  return (
      <Suspense fallback={<PageFallback />}>
        <Routes>
          {/* Independent RL Environment Engineer microsite — dedicated command center chrome */}
          <Route path="rl-environment-engineer" element={<RlEnvLayout />}>
            <Route index element={<RlEnvOverviewPage />} />
            <Route path="stages" element={<RlEnvStagesPage />} />
            <Route path="skills" element={<RlEnvSkillsPage />} />
            <Route path="tools" element={<RlEnvToolsPage />} />
            <Route path="projects" element={<RlEnvProjectsPage />} />
            <Route path="projects/:slug" element={<RlEnvProjectDetailPage />} />
            <Route path="workflows" element={<RlEnvWorkflowsPage />} />
            <Route path="roadmap" element={<RlEnvRoadmapPage />} />
            <Route path="workspace" element={<RlEnvWorkspacePage />} />
            <Route path="career" element={<RlEnvCareerPage />} />
            <Route path="notes" element={<RlEnvNotesPage />} />
          </Route>

          {/* Independent AI Engineering microsite — unchanged dedicated chrome */}
          <Route path="ai-engineering" element={<AiEngineeringLayout />}>
            <Route index element={<AiEngineeringHomePage />} />
            <Route path="about" element={<AiEngineeringAboutPage />} />
            <Route path="experience" element={<AiEngineeringExperiencePage />} />
            <Route path="skills" element={<AiEngineeringSkillsPage />} />
            <Route path="*" element={<DomainPage />} />
          </Route>

          {/* POW role microsites — own domain navbar/footer (not GTM SiteHeader).
              `/pow` index stays on SiteLayout; only role paths use this chrome. */}
          <Route element={<DomainMicrositeLayout />}>
            <Route path="pow/founding-engineer" element={<FoundingEngineerPowPage />} />
            <Route path="pow/ai-benchmark" element={<BenchmarkEngineeringPage />} />
            <Route
              path="pow/benchmark-engineering"
              element={<Navigate to="/pow/ai-benchmark" replace />}
            />
            <Route path="pow/fde" element={<FdePowPage />} />
            <Route path="pow/fde/relay" element={<FdeRelayPage />} />
            <Route path="pow/agentic-ai" element={<AgenticPowPage />} />
            <Route path="pow/revops-engineering" element={<RevopsPowPage />} />
            <Route
              path="pow/revenue-operations"
              element={<Navigate to="/pow/revops-engineering" replace />}
            />
            <Route path="pow/product-management" element={<ProductManagementPowPage />} />
            <Route path="pow/ml-engineer" element={<MlEngineerPowPage />} />
            <Route path="pow/devops-engineer" element={<DevopsPowPage />} />
            <Route path="pow/cloud-engineer" element={<CloudEngineerPowPage />} />
            <Route
              path="pow/ai-research-engineering"
              element={<AiResearchEngineeringPowPage />}
            />
            <Route
              path="pow/ai-research"
              element={<Navigate to="/pow/ai-research-engineering" replace />}
            />
            <Route path="pow/ai-data-scientist" element={<AiDataScientistPowPage />} />
            {powMicrositeDomains.map((domain) => {
              const base = domain.homePath.replace(/^\//, "");
              return (
                <Fragment key={domain.id}>
                  <Route path={`${base}/about`} element={<DomainAboutPage />} />
                  <Route path={`${base}/skills`} element={<DomainSkillsPage />} />
                  <Route path={`${base}/projects`} element={<DomainProjectsPage />} />
                </Fragment>
              );
            })}
          </Route>

          {/* Personal Knowledge Universe microsites (`/pov/*`) — own navbar/footer,
              Home + About + Topics & Reading + Notes & Projects satellites. */}
          <Route element={<KnowledgeUniverseLayout />}>
            {knowledgeUniverses.map((u) => {
              const base = u.path.replace(/^\//, "");
              return (
                <Fragment key={u.slug}>
                  <Route
                    path={base}
                    element={<KnowledgeUniversePage forcedSlug={u.slug} />}
                  />
                  <Route path={`${base}/about`} element={<UniverseAboutPage />} />
                  <Route path={`${base}/topics`} element={<UniverseTopicsPage />} />
                  <Route path={`${base}/projects`} element={<UniverseProjectsPage />} />
                </Fragment>
              );
            })}
          </Route>

          <Route element={<SiteLayout />}>
            <Route index element={<HomePage />} />
            <Route path="who-is-ayush" element={<WhoIsAyushPage />} />
            <Route path="explore-projects" element={<ExploreProjectsPage />} />
            <Route path="about" element={<AboutPage />} />
            <Route path="work" element={<WorkPage />} />
            <Route path="work/:slug" element={<WorkDetailPage />} />
            <Route path="products" element={<ProductsPage />} />
            <Route path="products/:slug" element={<ProductDetailPage />} />
            <Route path="products/:slug/log" element={<ProductLogPage />} />
            <Route path="projects" element={<ProjectsPage />} />
            <Route path="research" element={<ResearchPage />} />
            <Route path="research/:slug" element={<ResearchDetailPage />} />
            <Route path="writing" element={<WritingPage />} />
            <Route path="writing/:slug" element={<WritingDetailPage />} />
            <Route path="notes" element={<NotesPage />} />
            <Route path="notes/:slug" element={<NoteDetailPage />} />
            <Route path="gallery" element={<GalleryPage />} />
            <Route path="gallery/manage" element={<GalleryManagePage />} />
            <Route path="now" element={<NowPage />} />
            <Route path="ideas" element={<IdeasPage />} />
            <Route path="principles" element={<PrinciplesPage />} />
            <Route path="how-i-work" element={<HowIWorkPage />} />
            <Route path="timeline" element={<TimelinePage />} />
            <Route path="education" element={<EducationPage />} />
            <Route path="leadership" element={<LeadershipPage />} />
            <Route path="recognition" element={<RecognitionPage />} />
            <Route path="elsewhere" element={<ElsewherePage />} />
            <Route path="contact" element={<ContactPage />} />
            <Route path="archive" element={<ArchivePage />} />
            <Route path="uses" element={<UsesPage />} />
            <Route path="skills-and-tools" element={<SkillsAndToolsPage />} />
            <Route path="resume" element={<ResumePage />} />
            <Route path="design-system" element={<DesignSystemPage />} />
            <Route path="developers" element={<DevelopersPage />} />
            <Route path="pricing" element={<PricingPage />} />
            <Route path="sandbox" element={<SandboxPage />} />
            <Route path="privacy" element={<PrivacyPage />} />
            <Route path="gtm" element={<GtmPage />} />
            <Route path="gtm-knowledge-map" element={<GtmKnowledgeMapPage />} />
            <Route path="pow" element={<PowIndexPage />} />
            <Route
              path="pow/rl-environment-engineer"
              element={<Navigate to="/rl-environment-engineer" replace />}
            />
            <Route path="pov" element={<Navigate to="/pow" replace />} />
            {knowledgeUniverses.map((u) => (
              <Route
                key={`alias-${u.slug}`}
                path={`pow/${u.slug}`}
                element={<PowToPovRedirect slug={u.slug} />}
              />
            ))}
            <Route path="fde" element={<Navigate to="/pow/fde" replace />} />
            <Route path="software-engineering" element={<DomainPage />} />
            <Route path="software-services" element={<DomainPage />} />
            <Route path="gtm-revops" element={<DomainPage />} />
            <Route path="experience" element={<DomainPage />} />
            <Route path="open-source" element={<DomainPage />} />

            {/* Legacy redirects */}
            <Route path="services" element={<Navigate to="/contact" replace />} />
            <Route
              path="certifications"
              element={<Navigate to="/recognition" replace />}
            />
            <Route
              path="extracurriculars"
              element={<Navigate to="/leadership" replace />}
            />

            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </Suspense>
  );
}

/** Client app: AppRoutes in a BrowserRouter, with GA4 injected once after the first render. */
export default function App() {
  useEffect(() => {
    initGA();
  }, []);

  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}
