/**
 * Core TypeScript types for the RL Environment Engineer professional universe.
 *
 * Purpose: single typed schema for all 11 workspaces (overview, stages, skills,
 * tools, projects, existing project integrations, workflows, 24-week roadmap,
 * daily engineering workspace, career readiness, and technical notes).
 *
 * Connects to:
 * - `src/content/rl-env/*.ts` (seed datasets)
 * - `src/lib/rl-env/storage.ts` & `src/contexts/RlEnvContext.tsx` (persistence & computed metrics)
 * - `src/pages/rl-env/*.tsx` & `src/components/rl-env/*.tsx` (UI views)
 */

/** Canonical 5-level proficiency scale for skills and tools. */
export type ProficiencyLevel =
  | "not-started"
  | "beginner"
  | "intermediate"
  | "advanced"
  | "production-ready";

/** Ordered proficiency scale for comparisons and numeric progress calculation. */
export const PROFICIENCY_ORDER: readonly ProficiencyLevel[] = [
  "not-started",
  "beginner",
  "intermediate",
  "advanced",
  "production-ready",
] as const;

/** Human-readable labels for proficiency levels. */
export const PROFICIENCY_LABELS: Record<ProficiencyLevel, string> = {
  "not-started": "Not started",
  beginner: "Beginner",
  intermediate: "Intermediate",
  advanced: "Advanced",
  "production-ready": "Production-ready",
};

/** Skill category identifiers matching the 10-category Skills Command Center. */
export type SkillCategory =
  | "programming"
  | "mathematics"
  | "reinforcement-learning"
  | "environment-engineering"
  | "agent-engineering"
  | "evaluation"
  | "infrastructure"
  | "ml-systems"
  | "data-engineering"
  | "security";

/** Human-readable skill category labels. */
export const SKILL_CATEGORY_LABELS: Record<SkillCategory, string> = {
  programming: "Programming",
  mathematics: "Mathematics",
  "reinforcement-learning": "Reinforcement Learning",
  "environment-engineering": "Environment Engineering",
  "agent-engineering": "Agent Engineering",
  evaluation: "Evaluation",
  infrastructure: "Infrastructure",
  "ml-systems": "ML Systems",
  "data-engineering": "Data Engineering",
  security: "Security",
};

/** Evidence attachment proving proficiency on a skill. */
export interface SkillEvidence {
  id: string;
  label: string;
  url?: string;
  kind: "repo" | "project" | "experience" | "note" | "benchmark";
  note: string;
}

/** One trackable skill in the Skills Command Center. */
export interface RlSkill {
  id: string;
  name: string;
  category: SkillCategory;
  currentProficiency: ProficiencyLevel;
  targetProficiency: ProficiencyLevel;
  status: "not-started" | "in-progress" | "practicing" | "verified";
  /** Skill IDs that should be learned before progressing on this skill. */
  dependencies: string[];
  relatedToolIds: string[];
  relatedProjectSlugs: string[];
  evidence: SkillEvidence[];
  nextAction: string;
  notes?: string;
}

/** Tool / framework categories in the Tools Workspace. */
export type ToolCategory =
  | "rl-frameworks"
  | "simulation-engines"
  | "agent-environments"
  | "benchmarking"
  | "llm-post-training"
  | "distributed-computing"
  | "containerization"
  | "infrastructure"
  | "monitoring"
  | "storage"
  | "data-processing"
  | "development-tools";

/** Human-readable tool category labels. */
export const TOOL_CATEGORY_LABELS: Record<ToolCategory, string> = {
  "rl-frameworks": "RL Frameworks",
  "simulation-engines": "Simulation Engines",
  "agent-environments": "Agent Environments",
  benchmarking: "Benchmarking Frameworks",
  "llm-post-training": "LLM Post-Training",
  "distributed-computing": "Distributed Computing",
  containerization: "Containerization",
  infrastructure: "Infrastructure",
  monitoring: "Monitoring & Observability",
  storage: "Storage",
  "data-processing": "Data Processing",
  "development-tools": "Development Tools",
};

/** Learning priority for a tool or framework. */
export type ToolPriority = "p0-core" | "p1-high" | "p2-medium" | "p3-exploratory";

/** One entry in the Tools & Frameworks Workspace. */
export interface RlTool {
  id: string;
  name: string;
  category: ToolCategory;
  purpose: string;
  priority: ToolPriority;
  proficiency: ProficiencyLevel;
  whyNeeded: string;
  whatToBuild: string;
  relatedSkillIds: string[];
  relatedProjectSlugs: string[];
  docsUrl: string;
  githubUrl?: string;
  notes: string;
}

/** Practical task inside one of the 7 development stages. */
export interface StageTask {
  id: string;
  title: string;
  completed: boolean;
  deliverable: string;
}

/** One of the 7 Professional Development Stages. */
export interface DevelopmentStage {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  overview: string;
  objectives: string[];
  components: string[];
  practicalOutcomes: string[];
  requiredSkillIds: string[];
  concepts: string[];
  toolIds: string[];
  tasks: StageTask[];
  projectSlugs: string[];
  completionCriteria: string[];
  prerequisiteStageIds: string[];
  nextStageIds: string[];
}

/** Project lifecycle states. */
export type ProjectLifecycleStatus =
  | "backlog"
  | "planned"
  | "in-progress"
  | "testing"
  | "completed"
  | "published";

/** Ordered lifecycle statuses for filters and transitions. */
export const PROJECT_STATUS_ORDER: readonly ProjectLifecycleStatus[] = [
  "backlog",
  "planned",
  "in-progress",
  "testing",
  "completed",
  "published",
] as const;

/** Human-readable project lifecycle labels. */
export const PROJECT_STATUS_LABELS: Record<ProjectLifecycleStatus, string> = {
  backlog: "Backlog",
  planned: "Planned",
  "in-progress": "In Progress",
  testing: "Testing",
  completed: "Completed",
  published: "Published",
};

/** Project category in the Projects Lab. */
export type RlProjectCategory =
  | "foundational"
  | "agent-environment"
  | "evaluation"
  | "infrastructure"
  | "advanced"
  | "existing-integration";

/** Human-readable project category labels. */
export const PROJECT_CATEGORY_LABELS: Record<RlProjectCategory, string> = {
  foundational: "A. Foundational Projects",
  "agent-environment": "B. Agent Environment Projects",
  evaluation: "C. Evaluation Projects",
  infrastructure: "D. Infrastructure Projects",
  advanced: "E. Advanced Projects",
  "existing-integration": "Existing Portfolio Integrations",
};

/** One architecture node in a project detail diagram. */
export interface ProjectArchNode {
  id: string;
  label: string;
  role: string;
  details: string;
}

/** One implementation phase inside a project. */
export interface ProjectPhase {
  id: string;
  name: string;
  summary: string;
  completed: boolean;
}

/** One engineering task inside a project. */
export interface ProjectTask {
  id: string;
  title: string;
  completed: boolean;
}

/** One engineering project in the Projects Lab. */
export interface RlProject {
  slug: string;
  title: string;
  category: RlProjectCategory;
  stageId: string;
  status: ProjectLifecycleStatus;
  archived?: boolean;
  /** True when grounded in an existing portfolio project/work item. */
  isExistingPortfolioWork?: boolean;
  /** Distinguishes what already exists vs proposed RL extensions. */
  existingScopeNote?: string;
  proposedExtensionNote?: string;
  overview: string;
  problemStatement: string;
  technicalObjectives: string[];
  architectureNodes: ProjectArchNode[];
  systemComponents: string[];
  technologies: string[];
  requiredSkillIds: string[];
  dependencySlugs: string[];
  phases: ProjectPhase[];
  tasks: ProjectTask[];
  testingRequirements: string[];
  performanceMetrics: string[];
  knownLimitations: string[];
  githubUrl?: string;
  demoUrl?: string;
  portfolioHref?: string;
  documentationNotes: string;
}

/** One step inside an Engineering Workflow. */
export interface WorkflowStep {
  id: string;
  order: number;
  title: string;
  description: string;
  inputs: string[];
  outputs: string[];
  tools: string[];
  skillIds: string[];
  failureConditions: string[];
  qualityGates: string[];
}

/** One of the 5 core Engineering Workflows (A–E). */
export interface EngineeringWorkflow {
  id: string;
  code: string;
  title: string;
  summary: string;
  relatedProjectSlugs: string[];
  steps: WorkflowStep[];
}

/** One week in the personalized 24-week roadmap. */
export interface RoadmapWeek {
  week: number;
  phase: string;
  stageId: string;
  title: string;
  status: "not-started" | "in-progress" | "completed" | "deferred";
  /** Dependent week numbers that shift if this week is deferred or extended. */
  dependsOnWeeks: number[];
  objectives: string[];
  concepts: string[];
  readings: { title: string; url?: string }[];
  tools: string[];
  codingExercises: string[];
  deliverables: string[];
  completionCriteria: string[];
  notes: string;
}

/** Initial skills assessment item grounding the roadmap in verified background. */
export interface AssessmentItem {
  area: string;
  verifiedStartingPoint: string;
  gapToClose: string;
  evidenceSource: string;
  priorityStageId: string;
}

/** Priority levels for Daily Engineering Workspace tasks. */
export type TaskPriority = "p0" | "p1" | "p2";

/** Status for Daily Engineering Workspace tasks. */
export type DailyTaskStatus = "todo" | "in-progress" | "blocked" | "done";

/** One actionable task in the Daily Engineering Workspace. */
export interface DailyTask {
  id: string;
  title: string;
  priority: TaskPriority;
  status: DailyTaskStatus;
  projectSlug?: string;
  stageId?: string;
  deadline?: string;
  references: string[];
  notes: string;
  createdAt: string;
  completedAt?: string;
}

/** One weekly review record in the Daily Engineering Workspace. */
export interface WeeklyReviewEntry {
  id: string;
  weekLabel: string;
  plannedTasks: number;
  completedTasks: number;
  hoursSpent: number;
  projectsAdvanced: string[];
  skillsImproved: string[];
  blockers: string;
  nextWeekPriorities: string[];
  updatedAt: string;
}

/** Company category in the Career Readiness section. */
export type CompanyCategory =
  | "frontier-labs"
  | "ai-infrastructure"
  | "robotics-simulation"
  | "agentic-ai"
  | "ai-evaluation"
  | "research-engineering";

/** Human-readable company category labels. */
export const COMPANY_CATEGORY_LABELS: Record<CompanyCategory, string> = {
  "frontier-labs": "Frontier AI Labs",
  "ai-infrastructure": "AI Infrastructure",
  "robotics-simulation": "Robotics & Simulation",
  "agentic-ai": "Agentic AI",
  "ai-evaluation": "AI Evaluation",
  "research-engineering": "Research Engineering",
};

/** One target company entry. */
export interface TargetCompany {
  id: string;
  name: string;
  category: CompanyCategory;
  focus: string;
  careersUrl: string;
  relevantRoles: string[];
  environmentStack: string[];
}

/** One target role in the Role-Readiness Matrix. */
export interface TargetRole {
  id: string;
  title: string;
  summary: string;
  requiredSkillIds: string[];
  relevantProjectSlugs: string[];
  requiredToolIds: string[];
  interviewTopics: string[];
  evidenceRequired: string[];
}

/** Application status in the Job Application Tracker. */
export type ApplicationStatus =
  | "researching"
  | "ready-to-apply"
  | "applied"
  | "screen"
  | "technical"
  | "onsite"
  | "offer"
  | "rejected"
  | "withdrawn";

/** One tracked job application. */
export interface JobApplication {
  id: string;
  company: string;
  roleTitle: string;
  postingUrl?: string;
  status: ApplicationStatus;
  appliedDate?: string;
  evidenceSubmitted: string[];
  notes: string;
  nextStep: string;
}

/** Technical note kind in the Knowledge Base. */
export type TechnicalNoteKind =
  | "technical-note"
  | "adr"
  | "code-snippet"
  | "debugging-log"
  | "research-summary"
  | "experiment-result"
  | "implementation-learning"
  | "trade-off"
  | "interview-prep";

/** Human-readable note kind labels. */
export const NOTE_KIND_LABELS: Record<TechnicalNoteKind, string> = {
  "technical-note": "Technical Note",
  adr: "Architecture Decision (ADR)",
  "code-snippet": "Code Snippet",
  "debugging-log": "Debugging Log",
  "research-summary": "Research Summary",
  "experiment-result": "Experiment Result",
  "implementation-learning": "Implementation Learning",
  "trade-off": "Engineering Trade-off",
  "interview-prep": "Interview Prep",
};

/** One entry in the Technical Notes & Knowledge Base. */
export interface TechnicalNote {
  id: string;
  title: string;
  kind: TechnicalNoteKind;
  content: string;
  codeSnippet?: string;
  tags: string[];
  skillIds: string[];
  projectSlugs: string[];
  toolIds: string[];
  workflowIds: string[];
  stageIds: string[];
  createdAt: string;
  updatedAt: string;
}

/** Full persisted state for the RL Environment Engineer universe. */
export interface RlEnvPersistedState {
  version: number;
  updatedAt: string;
  activeStageId: string;
  currentFocusProjectSlug: string;
  todayObjectives: string[];
  activeConcepts: string[];
  activeExercises: string[];
  activeBlockers: string[];
  scratchpadNotes: string;
  stages: DevelopmentStage[];
  skills: RlSkill[];
  tools: RlTool[];
  projects: RlProject[];
  roadmapWeeks: RoadmapWeek[];
  dailyTasks: DailyTask[];
  weeklyReviews: WeeklyReviewEntry[];
  applications: JobApplication[];
  notes: TechnicalNote[];
}
