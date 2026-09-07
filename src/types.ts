export type PlatformType = "linkedin" | "x" | "github";

export type NetworkStatus = "Otimizado" | "Em Crescimento" | "Atenção Requerida" | "Em Análise";

export interface NetworkProfile {
  id: PlatformType;
  name: string;
  username: string;
  url: string;
  avatar: string;
  lastAnalysis: string;
  status: NetworkStatus;
  qualityScore: number; // 0-100
  headline?: string;
  summary?: string;
  strengths: string[];
  improvements: string[];
  keywords?: string[];
  recruiterPotential?: string;
  customNotes?: string;
}

export interface ActionPlanItem {
  id: string;
  title: string;
  priority: "Alta" | "Média" | "Crítica" | "Baixa";
  timeMinutes: string;
  impact: "Muito Alto" | "Alto" | "Médio";
  benefit: string;
  category: "LinkedIn" | "GitHub" | "X" | "Geral" | "Conteúdo";
  completed: boolean;
  completedAt?: string;
  steps?: string[];
  template?: string;
}

export interface DashboardMetric {
  id: string;
  name: string;
  score: number; // 0-100
  previousScore: number;
  change: number;
  category: string;
  description: string;
}

export interface TrendItem {
  id: string;
  title: string;
  growthReason: string;
  yourOpportunity: string;
  contentIdea: string;
  expectedBenefit: string;
  difficulty: "Fácil" | "Média" | "Alta";
  visibilityPotential: "Alto" | "Muito Alto" | "Médio";
  category: string;
  hotMetric: string;
}

export interface ContentGenerationResult {
  hook: string;
  fullText: string;
  hashtags: string[];
  targetAudience: string;
  objective: string;
  cta: string;
  imageSuggestion: string;
  formality: string;
  platform: PlatformType;
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
  suggestedAction?: string;
}

export interface RoadmapStage {
  id: string;
  number: number;
  title: string;
  subtitle: string;
  status: "completed" | "current" | "upcoming";
  goals: {
    id: string;
    text: string;
    completed: boolean;
    importance: string;
  }[];
  strategicAdvice: string;
}

export interface VgScoreBreakdown {
  overall: number; // 0 - 100
  classification: "Iniciante" | "Em Crescimento" | "Destaque Emergente" | "Forte Presença Digital";
  components: {
    perfilProfissional: number; // weight 20%
    portfolio: number;          // weight 20%
    consistencia: number;       // weight 15%
    networking: number;         // weight 15%
    conteudo: number;           // weight 15%
    visibilidade: number;       // weight 15%
  };
  weeklyChange: number;
}
