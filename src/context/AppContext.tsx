import React, { createContext, useContext, useState, useEffect } from "react";
import {
  NetworkProfile,
  ActionPlanItem,
  DashboardMetric,
  VgScoreBreakdown,
  RoadmapStage,
  TrendItem,
  ChatMessage,
  PlatformType,
  ContentGenerationResult,
} from "../types";
import {
  initialNetworks,
  initialActionPlan,
  initialMetrics,
  initialVgScore,
  initialRoadmap,
  initialTrends,
} from "../data/initialData";
import { SOCIAL_LINKS } from "../config/socialLinks";
import confetti from "canvas-confetti";

interface AppContextType {
  userName: string;
  setUserName: (name: string) => void;
  theme: "dark" | "light";
  toggleTheme: () => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  networks: NetworkProfile[];
  actionPlan: ActionPlanItem[];
  metrics: DashboardMetric[];
  vgScore: VgScoreBreakdown;
  roadmap: RoadmapStage[];
  trends: TrendItem[];
  trendDisclaimer: string;
  isTrendsRealtime: boolean;
  chatMessages: ChatMessage[];
  isAdvisorLoading: boolean;
  isChatLoading: boolean;
  clearChat: () => void;
  isAnalyzingNetwork: PlatformType | null;
  selectedTrendForContent: TrendItem | null;
  setSelectedTrendForContent: (trend: TrendItem | null) => void;
  selectedActionForModal: ActionPlanItem | null;
  setSelectedActionForModal: (action: ActionPlanItem | null) => void;
  toggleActionCompleted: (actionId: string) => void;
  toggleGoalCompleted: (stageId: string, goalId: string) => void;
  analyzeNetworkProfile: (platform: PlatformType) => Promise<void>;
  generateAiContent: (params: {
    platform: PlatformType;
    topic: string;
    formality: string;
    goal: string;
    targetAudience: string;
  }) => Promise<ContentGenerationResult | null>;
  sendAdvisorMessage: (messageText: string) => Promise<void>;
  refreshTrends: () => Promise<void>;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [userName, setUserName] = useState<string>(() => {
    return localStorage.getItem("vg_user_name") || "Vinícius";
  });

  const [theme, setTheme] = useState<"dark" | "light">(() => {
    return (localStorage.getItem("vg_theme") as "dark" | "light") || "dark";
  });

  const [activeTab, setActiveTab] = useState<string>("home");

  const [networks, setNetworks] = useState<NetworkProfile[]>(() => {
    const saved = localStorage.getItem("vg_networks");
    if (!saved) return initialNetworks;
    try {
      const parsed: NetworkProfile[] = JSON.parse(saved);
      return parsed.map((item) => {
        if (item.id === "linkedin") {
          return {
            ...item,
            url: SOCIAL_LINKS.linkedin,
            username: "vinícius-gomes-ferreira-silva",
          };
        }
        if (item.id === "x") {
          return {
            ...item,
            url: SOCIAL_LINKS.x,
            username: "@vinciusgomfck5",
          };
        }
        if (item.id === "github") {
          return {
            ...item,
            url: SOCIAL_LINKS.github,
            username: "@viniciusgomesferreirasilva",
          };
        }
        return item;
      });
    } catch {
      return initialNetworks;
    }
  });

  const [actionPlan, setActionPlan] = useState<ActionPlanItem[]>(() => {
    const saved = localStorage.getItem("vg_action_plan");
    return saved ? JSON.parse(saved) : initialActionPlan;
  });

  const [metrics, setMetrics] = useState<DashboardMetric[]>(() => {
    const saved = localStorage.getItem("vg_metrics");
    return saved ? JSON.parse(saved) : initialMetrics;
  });

  const [vgScore, setVgScore] = useState<VgScoreBreakdown>(() => {
    const saved = localStorage.getItem("vg_score");
    return saved ? JSON.parse(saved) : initialVgScore;
  });

  const [roadmap, setRoadmap] = useState<RoadmapStage[]>(() => {
    const saved = localStorage.getItem("vg_roadmap");
    return saved ? JSON.parse(saved) : initialRoadmap;
  });

  const [trends, setTrends] = useState<TrendItem[]>(initialTrends);
  const [trendDisclaimer, setTrendDisclaimer] = useState<string>(
    "Tendências sincronizadas com o radar de inteligência profissional em tempo real."
  );
  const [isTrendsRealtime, setIsTrendsRealtime] = useState<boolean>(true);

  const [chatMessages, setChatMessages] = useState<ChatMessage[]>(() => {
    return [
      {
        id: "msg-welcome",
        role: "assistant",
        content: `Olá, ${userName}! Sou o **VG Advisor**, seu mentor estratégico de carreira, tecnologia e marca pessoal.

Minha diretriz fundamental é responder: **O que você deve fazer hoje para se aproximar da sua próxima oportunidade profissional?**

Posso te orientar na otimização da sua headline no LinkedIn, na estruturação do seu portfólio no GitHub, em ideias de posts técnicos ou na priorização do seu plano de ação diário. O que gostaria de alinhar agora?`,
        timestamp: "Agora",
      },
    ];
  });

  const [isAdvisorLoading, setIsAdvisorLoading] = useState<boolean>(false);
  const [isAnalyzingNetwork, setIsAnalyzingNetwork] = useState<PlatformType | null>(null);
  const [selectedTrendForContent, setSelectedTrendForContent] = useState<TrendItem | null>(null);
  const [selectedActionForModal, setSelectedActionForModal] = useState<ActionPlanItem | null>(null);

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem("vg_user_name", userName);
  }, [userName]);

  useEffect(() => {
    localStorage.setItem("vg_theme", theme);
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [theme]);

  useEffect(() => {
    localStorage.setItem("vg_networks", JSON.stringify(networks));
  }, [networks]);

  useEffect(() => {
    localStorage.setItem("vg_action_plan", JSON.stringify(actionPlan));
  }, [actionPlan]);

  useEffect(() => {
    localStorage.setItem("vg_metrics", JSON.stringify(metrics));
  }, [metrics]);

  useEffect(() => {
    localStorage.setItem("vg_score", JSON.stringify(vgScore));
  }, [vgScore]);

  useEffect(() => {
    localStorage.setItem("vg_roadmap", JSON.stringify(roadmap));
  }, [roadmap]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  // Recalculate VG Score dynamically based on completion and network scores
  const recalculateVgScore = (
    currentNetworks: NetworkProfile[],
    currentActions: ActionPlanItem[]
  ) => {
    const completedCount = currentActions.filter((a) => a.completed).length;
    const actionBonus = Math.min(10, completedCount * 2.5);

    const linkedin = currentNetworks.find((n) => n.id === "linkedin")?.qualityScore || 70;
    const github = currentNetworks.find((n) => n.id === "github")?.qualityScore || 70;
    const x = currentNetworks.find((n) => n.id === "x")?.qualityScore || 60;

    const perfilProfissional = Math.min(100, Math.round(linkedin * 0.7 + actionBonus));
    const portfolio = Math.min(100, Math.round(github * 0.9 + actionBonus));
    const consistencia = Math.min(100, Math.round(65 + completedCount * 6));
    const networking = Math.min(100, Math.round((linkedin * 0.5 + x * 0.5)));
    const conteudo = Math.min(100, Math.round(x * 0.6 + completedCount * 5 + 30));
    const visibilidade = Math.min(100, Math.round((linkedin + x) / 2));

    const overall = Math.min(
      100,
      Math.round(
        perfilProfissional * 0.2 +
        portfolio * 0.2 +
        consistencia * 0.15 +
        networking * 0.15 +
        conteudo * 0.15 +
        visibilidade * 0.15
      )
    );

    let classification: VgScoreBreakdown["classification"] = "Iniciante";
    if (overall >= 80) classification = "Forte Presença Digital";
    else if (overall >= 60) classification = "Destaque Emergente";
    else if (overall >= 40) classification = "Em Crescimento";

    setVgScore({
      overall,
      classification,
      weeklyChange: +5 + completedCount,
      components: {
        perfilProfissional,
        portfolio,
        consistencia,
        networking,
        conteudo,
        visibilidade,
      },
    });
  };

  const toggleActionCompleted = (actionId: string) => {
    setActionPlan((prev) => {
      const updated = prev.map((item) => {
        if (item.id === actionId) {
          const nextState = !item.completed;
          if (nextState) {
            try {
              confetti({
                particleCount: 60,
                spread: 70,
                origin: { y: 0.7 },
              });
            } catch {
              // ignore
            }
          }
          return {
            ...item,
            completed: nextState,
            completedAt: nextState ? new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" }) : undefined,
          };
        }
        return item;
      });
      recalculateVgScore(networks, updated);
      return updated;
    });
  };

  const toggleGoalCompleted = (stageId: string, goalId: string) => {
    setRoadmap((prev) =>
      prev.map((stage) => {
        if (stage.id === stageId) {
          const updatedGoals = stage.goals.map((goal) => {
            if (goal.id === goalId) {
              const nextState = !goal.completed;
              if (nextState) {
                try {
                  confetti({
                    particleCount: 40,
                    spread: 60,
                    origin: { y: 0.6 },
                  });
                } catch {
                  // ignore
                }
              }
              return { ...goal, completed: nextState };
            }
            return goal;
          });
          return { ...stage, goals: updatedGoals };
        }
        return stage;
      })
    );
  };

  const analyzeNetworkProfile = async (platform: PlatformType) => {
    setIsAnalyzingNetwork(platform);
    try {
      const profile = networks.find((n) => n.id === platform);
      const res = await fetch("/api/advisor/analyze-network", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          platform,
          profileData: profile,
        }),
      });

      if (!res.ok) throw new Error("Falha na análise");
      const data = await res.json();

      setNetworks((prev) =>
        prev.map((item) => {
          if (item.id === platform) {
            return {
              ...item,
              qualityScore: data.score || item.qualityScore,
              status: data.status || item.status,
              lastAnalysis: "Agora mesmo",
              strengths: data.strengths || item.strengths,
              improvements: data.improvements || item.improvements,
              headline: data.headlineSuggestions?.[0] || item.headline,
              summary: data.summarySuggestions || item.summary,
              keywords: data.keywords || item.keywords,
              recruiterPotential: data.recruiterReadiness || item.recruiterPotential,
            };
          }
          return item;
        })
      );

      // Trigger celebratory feedback
      try {
        confetti({
          particleCount: 50,
          spread: 65,
          origin: { y: 0.5 },
        });
      } catch {
        // ignore
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsAnalyzingNetwork(null);
    }
  };

  const generateAiContent = async (params: {
    platform: PlatformType;
    topic: string;
    formality: string;
    goal: string;
    targetAudience: string;
  }): Promise<ContentGenerationResult | null> => {
    try {
      const res = await fetch("/api/advisor/generate-content", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(params),
      });
      if (!res.ok) throw new Error("Erro na geração de post");
      const result = await res.json();
      return {
        ...result,
        platform: params.platform,
      };
    } catch (err) {
      console.error(err);
      return null;
    }
  };

  const sendAdvisorMessage = async (messageText: string) => {
    if (!messageText.trim() || isAdvisorLoading) return;

    const userMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      role: "user",
      content: messageText.trim(),
      timestamp: new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" }),
    };

    const newMessages = [...chatMessages, userMsg];
    setChatMessages(newMessages);
    setIsAdvisorLoading(true);

    try {
      const res = await fetch("/api/advisor/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: newMessages.map((m) => ({ role: m.role, content: m.content })),
          userContext: {
            name: userName,
            vgScore: vgScore.overall,
            level: vgScore.classification,
            focus: "Desenvolvimento Fullstack & Posicionamento de Marca",
          },
        }),
      });

      if (!res.ok) throw new Error("Erro no chat com o mentor");
      const data = await res.json();

      const assistantMsg: ChatMessage = {
        id: `msg-bot-${Date.now()}`,
        role: "assistant",
        content: data.reply || "Estou pronto para seu próximo passo.",
        timestamp: new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" }),
      };

      setChatMessages((prev) => [...prev, assistantMsg]);
    } catch (err) {
      console.error(err);
      const errorMsg: ChatMessage = {
        id: `msg-bot-err-${Date.now()}`,
        role: "assistant",
        content: `Desculpe, tive uma instabilidade momentânea na conexão. Mas lembre-se: seu objetivo hoje é dar um passo concreto — seja melhorando seu README no GitHub ou refinando sua headline no LinkedIn. O que você prefere executar agora?`,
        timestamp: new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" }),
      };
      setChatMessages((prev) => [...prev, errorMsg]);
    } finally {
      setIsAdvisorLoading(false);
    }
  };

  const refreshTrends = async () => {
    try {
      const res = await fetch("/api/advisor/trends");
      if (!res.ok) throw new Error("Erro ao atualizar tendências");
      const data = await res.json();
      if (data.trends && Array.isArray(data.trends)) {
        setTrends(data.trends);
      }
      if (data.disclaimer) {
        setTrendDisclaimer(data.disclaimer);
      }
      setIsTrendsRealtime(Boolean(data.isRealTime));
    } catch (err) {
      console.error(err);
    }
  };

  const clearChat = () => {
    setChatMessages([
      {
        id: "msg-welcome-reset",
        role: "assistant",
        content: `Conversa reiniciada. Olá, ${userName}! Sou seu **VG Advisor**. Em que posso te orientar estrategicamente hoje?`,
        timestamp: "Agora",
      },
    ]);
  };

  return (
    <AppContext.Provider
      value={{
        userName,
        setUserName,
        theme,
        toggleTheme,
        activeTab,
        setActiveTab,
        networks,
        actionPlan,
        metrics,
        vgScore,
        roadmap,
        trends,
        trendDisclaimer,
        isTrendsRealtime,
        chatMessages,
        isAdvisorLoading,
        isChatLoading: isAdvisorLoading,
        clearChat,
        isAnalyzingNetwork,
        selectedTrendForContent,
        setSelectedTrendForContent,
        selectedActionForModal,
        setSelectedActionForModal,
        toggleActionCompleted,
        toggleGoalCompleted,
        analyzeNetworkProfile,
        generateAiContent,
        sendAdvisorMessage,
        refreshTrends,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useApp must be used within an AppProvider");
  }
  return context;
};
