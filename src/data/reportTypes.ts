export type ProjectTheme = "industri" | "pendidikan";

export interface PaletteSwatch {
  token: string;
  name: string;
  hex: string;
  tier: "Primary" | "Secondary" | "Surface" | "Semantic";
  usage: string;
}

export interface ButtonSpec {
  variant: "Primary Button" | "Secondary Button" | "Ghost / Utility Button";
  appearance: string;
  role: string;
  exampleLabel: string;
}

export interface UserFlowStep {
  id: string;
  kind: "Start" | "Auth" | "Page" | "Decision" | "Interaction" | "End";
  label: string;
  detail: string;
  lookBackTo?: string;
}

export interface SitemapBranch {
  section: string;
  route: string;
  children: string[];
}

export interface AffinityCluster {
  cluster: string;
  frequencyTag: string;
  points: string[];
}

export interface PovHmwRow {
  userPersona: string;
  need: string;
  insight: string;
  hmw: string;
  researchQuestion: string;
}

export interface IterationCase {
  title: string;
  before: string;
  after: string;
  rationale: string;
}

export interface WireframeSpec {
  screen: string;
  stage: string;
  structureNotes: string[];
}

export interface InteractiveStageDemo {
  id: string;
  stageLabel: string;
  title: string;
  subtitle: string;
  highlightBadge: string;
  fields: { label: string; value: string }[];
  actionLabel: string;
  feedbackToast: string;
}

export interface PersonaProfile {
  roleTag: string;
  name: string;
  profile: string;
  painSummary: string;
  goal: string;
  avatar?: string;
}

export interface TraceabilityRow {
  problemId: string;
  problemSummary: string;
  source: string;
  featureId: string;
  solutionMechanism: string;
}

export interface ButtonFlowOutcomeSpec {
  id: string;
  buttonLabel: string;
  variant: "Primary" | "Obsidian" | "Info" | "Warning" | "LookBack";
  systemFlow: string;
  endGoal: string;
  previewImage: string;
  routeTrace: string;
}

export interface MockupGalleryItem {
  id: string;
  category: "Design System" | "Sitemap & Wireframe" | "Mobile (390×844)" | "Desktop Full HD";
  title: string;
  subtitle: string;
  image: string;
  specTag: string;
}

export interface WcagMetricItem {
  pair: string;
  ratio: string;
  status: string;
}

export interface CaseStudyReport {
  slug: "muatin" | "mipa-connect";
  name: string;
  tagline: string;
  domainLabel: string;
  theme: ProjectTheme;
  logoReady: boolean;
  accentHex: string;
  accentLightHex: string;
  accentTextClass: string;
  figmaUrl?: string;
  figmaDesignUrl?: string;
  figmaDesktopProtoUrl?: string;
  figmaNote: string;
  heroSummary: string;
  personas?: PersonaProfile[];
  traceabilityMatrix?: TraceabilityRow[];
  buttonFlowOutcomes?: ButtonFlowOutcomeSpec[];
  mockupGallery?: MockupGalleryItem[];
  wcagMetrics?: WcagMetricItem[];
  bab1Overview: {
    summary: string;
    duration: string;
    targetDevice: string;
    tools: { name: string; purpose: string }[];
    teamRoles: { member: string; responsibility: string }[];
  };
  bab2Background: {
    contextParagraph: string;
    painHighlights: string[];
    empathizeDefineDigest: string;
  };
  bab3Research: {
    primaryCollection: {
      respondent: string;
      background: string;
      interviewer: string;
      keyFindings: string[];
    }[];
    secondaryCollection: string[];
    affinityClusters: AffinityCluster[];
    observationOutcome: string;
    povHmwList: PovHmwRow[];
  };
  bab4Solution: {
    sitemap: SitemapBranch[];
    userFlow: UserFlowStep[];
    designSystem: {
      typography: { role: string; font: string; spec: string }[];
      colors: PaletteSwatch[];
      buttons: ButtonSpec[];
    };
    lowFiWireframes: WireframeSpec[];
    interactiveStages: InteractiveStageDemo[];
  };
  bab5Testing: {
    evaluationApproach: string;
    readinessFindings: { aspect: string; result: string; status: string }[];
    iterations: IterationCase[];
  };
  penutup: {
    conclusion: string;
    futureImpacts: { horizon: string; outcome: string; tiedFeature: string }[];
  };
}
