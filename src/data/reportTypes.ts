export type ProjectTheme = "industri" | "pendidikan";

export interface PaletteSwatch {
  token: string;
  name: string;
  hex: string;
  tier: "Primary" | "Secondary" | "Surface" | "Semantic";
  usage: string;
}

export interface DesignTokenSpec {
  group: "Color (Brand & Surface)" | "Color (Semantic Status)" | "Typography" | "Spacing, Radius & Elevation";
  primitiveToken: string;
  semanticToken: string;
  componentUsage: string;
  valueSpec: string;
  wcagOrRule: string;
}

export interface NonColorCueItem {
  state: string;
  colorPair: string;
  nonColorMarker: string;
  whereUsed: string;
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

export interface FigureVisual {
  figureNumber: string;
  title: string;
  caption: string;
  image: string;
  specTag: string;
}

export interface CompetitiveComparisonRow {
  platform: string;
  strength: string;
  criticalGap: string;
  ourDifferentiation: string;
}

export interface ScopeExclusionRow {
  excludedFeature: string;
  reason: string;
}

export interface TestTaskScenarioRow {
  id: string;
  internalTask: string;
  userScenarioNoBias: string;
  targetOutcome: string;
}

export interface PlannedMetricRow {
  isoPillar: string;
  metricName: string;
  instrument: string;
  targetBenchmark: string;
  statisticalPlan: string;
}

export interface AppendixBlock {
  id: string;
  title: string;
  description: string;
  headers: string[];
  rows: string[][];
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
  metadata: {
    course: string;
    lecturer: string;
    program: string;
    period: string;
    executionStatus: string;
    readingGuide: string;
    coverFigure: FigureVisual;
  };
  personas?: PersonaProfile[];
  traceabilityMatrix?: TraceabilityRow[];
  buttonFlowOutcomes?: ButtonFlowOutcomeSpec[];
  mockupGallery?: MockupGalleryItem[];
  wcagMetrics?: WcagMetricItem[];
  bab1Overview: {
    summary: string;
    duration: string;
    targetDevice: string;
    coreFeatures: { code: string; name: string; desc: string }[];
    phaseJourney: { phase: string; status: "Selesai (Perencanaan & Desain)" | "Rencana Uji (Belum Dijalankan)"; output: string }[];
    tools: { name: string; purpose: string }[];
    teamRoles: { member: string; responsibility: string; memberId?: string }[];
  };
  bab2Background: {
    contextParagraph: string;
    painHighlights: string[];
    userRealityTable: { actor: string; situationBefore: string; impactGap: string }[];
    designProblemStatement: string;
    empathizeDefineDigest: string;
  };
  bab3Research: {
    researchApproach: string;
    primaryCollection: {
      respondent: string;
      background: string;
      interviewer: string;
      methodAndDuration: string;
      photoStatusNote: string;
      photoFull?: string;
      photoFullCaption?: string;
      photoPortrait?: string;
      photoPortraitCaption?: string;
      verbatimQuote: string;
      keyFindings: string[];
    }[];
    secondaryCollection: string[];
    competitiveAnalysis: CompetitiveComparisonRow[];
    affinityClusters: AffinityCluster[];
    observationInsights: string[];
    observationOutcome: string;
    povHmwList: PovHmwRow[];
    dataLimitations: string[];
    researchBoardFigure: FigureVisual;
  };
  bab4Solution: {
    scopeExclusions: ScopeExclusionRow[];
    sitemap: SitemapBranch[];
    architectureFigure: FigureVisual;
    userFlow: UserFlowStep[];
    designSystem: {
      conceptName: string;
      conceptRationale: string;
      typography: { role: string; font: string; spec: string }[];
      colors: PaletteSwatch[];
      tokenSpecs: DesignTokenSpec[];
      nonColorCues: NonColorCueItem[];
      buttons: ButtonSpec[];
      boardFigures: FigureVisual[];
    };
    lowFiWireframes: WireframeSpec[];
    wireframeFigures: FigureVisual[];
    interactiveStages: InteractiveStageDemo[];
  };
  bab5Testing: {
    planningStatusHeadline: string;
    planningStatusNote: string;
    evaluationApproach: string;
    readinessFindings: {
      aspect: string;
      result: string;
      status: string;
    }[];
    iterations: IterationCase[];
    testPlan: {
      objectives: string[];
      participantStrategy: string;
      thinkAloudRules: string[];
      taskScenarios: TestTaskScenarioRow[];
      plannedMetrics: PlannedMetricRow[];
      severityProtocol: { level: string; nielsenScale: string; actionRule: string }[];
    };
  };
  penutup: {
    conclusion: string;
    futureImpacts: {
      horizon: string;
      outcome: string;
      tiedFeature: string;
    }[];
    nextSteps: string[];
    realWorldBoundaries: string[];
  };
  references: string[];
  appendices: AppendixBlock[];
}
