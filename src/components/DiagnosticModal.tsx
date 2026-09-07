import React, { useState } from "react";
import { useApp } from "../context/AppContext";
import { PlatformType } from "../types";
import {
  X,
  Sparkles,
  CheckCircle2,
  Linkedin,
  Twitter,
  Github,
  Award,
  ArrowRight,
  ShieldCheck,
  RefreshCw,
} from "lucide-react";
import confetti from "canvas-confetti";

interface DiagnosticModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenPlatformAdvisor: (platform: PlatformType) => void;
}

export const DiagnosticModal: React.FC<DiagnosticModalProps> = ({
  isOpen,
  onClose,
  onOpenPlatformAdvisor,
}) => {
  const { analyzeNetworkProfile, setActiveTab, vgScore } = useApp();
  const [selectedPlatform, setSelectedPlatform] = useState<PlatformType | "all">("all");
  const [isRunning, setIsRunning] = useState(false);
  const [completed, setCompleted] = useState(false);

  if (!isOpen) return null;

  const handleRunAnalysis = async () => {
    setIsRunning(true);
    setCompleted(false);

    if (selectedPlatform === "all") {
      await analyzeNetworkProfile("linkedin");
      await analyzeNetworkProfile("x");
      await analyzeNetworkProfile("github");
    } else {
      await analyzeNetworkProfile(selectedPlatform);
    }

    setIsRunning(false);
    setCompleted(true);
    try {
      confetti({
        particleCount: 50,
        spread: 70,
        origin: { y: 0.6 },
      });
    } catch {
      // ignore
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-neutral-950/80 backdrop-blur-sm overflow-y-auto">
      <div className="relative w-full max-w-xl rounded-2xl bg-neutral-900 border border-neutral-800 shadow-2xl overflow-hidden my-8">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-neutral-800 bg-neutral-950/50">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 to-emerald-500 p-0.5">
              <div className="w-full h-full bg-neutral-950 rounded-[10px] flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-emerald-400" />
              </div>
            </div>
            <div>
              <h3 className="text-lg font-bold text-white tracking-tight">
                Diagnóstico Geral de Presença Digital
              </h3>
              <p className="text-xs text-neutral-400">
                Auditoria de palavras-chave, portfólio e atratividade para recrutadores
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-lg text-neutral-400 hover:text-white hover:bg-neutral-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6 text-xs text-neutral-200">
          {!completed ? (
            <div className="space-y-5">
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-neutral-400">
                  Selecione o canal para análise inteligente
                </label>
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setSelectedPlatform("all")}
                    className={`p-3 rounded-xl border text-left font-semibold transition-all ${
                      selectedPlatform === "all"
                        ? "bg-indigo-600 text-white border-indigo-500 shadow-md"
                        : "bg-neutral-950 text-neutral-300 border-neutral-800 hover:border-neutral-700"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span>Ecossistema Completo</span>
                      <Award className="w-3.5 h-3.5 text-emerald-300" />
                    </div>
                    <span className="text-[11px] font-normal opacity-80 block">
                      LinkedIn + X + GitHub
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setSelectedPlatform("linkedin")}
                    className={`p-3 rounded-xl border text-left font-semibold transition-all ${
                      selectedPlatform === "linkedin"
                        ? "bg-blue-600 text-white border-blue-500 shadow-md"
                        : "bg-neutral-950 text-neutral-300 border-neutral-800 hover:border-neutral-700"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span>LinkedIn</span>
                      <Linkedin className="w-3.5 h-3.5 text-blue-300" />
                    </div>
                    <span className="text-[11px] font-normal opacity-80 block">
                      Headline & Recrutadores
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setSelectedPlatform("x")}
                    className={`p-3 rounded-xl border text-left font-semibold transition-all ${
                      selectedPlatform === "x"
                        ? "bg-sky-600 text-white border-sky-500 shadow-md"
                        : "bg-neutral-950 text-neutral-300 border-neutral-800 hover:border-neutral-700"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span>X / Twitter</span>
                      <Twitter className="w-3.5 h-3.5 text-sky-300" />
                    </div>
                    <span className="text-[11px] font-normal opacity-80 block">
                      Tendências & Autoridade
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setSelectedPlatform("github")}
                    className={`p-3 rounded-xl border text-left font-semibold transition-all ${
                      selectedPlatform === "github"
                        ? "bg-purple-600 text-white border-purple-500 shadow-md"
                        : "bg-neutral-950 text-neutral-300 border-neutral-800 hover:border-neutral-700"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span>GitHub</span>
                      <Github className="w-3.5 h-3.5 text-purple-300" />
                    </div>
                    <span className="text-[11px] font-normal opacity-80 block">
                      Código & READMEs
                    </span>
                  </button>
                </div>
              </div>

              {/* Privacy Notice */}
              <div className="p-3.5 rounded-xl bg-neutral-950 border border-neutral-800 flex items-start space-x-2.5 text-neutral-400 text-[11px]">
                <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <p>
                  Não armazenamos senhas e não solicitamos credenciais confidenciais. A análise avalia informações públicas e dados de estrutura de perfil respeitando rigorosamente a LGPD.
                </p>
              </div>

              <button
                onClick={handleRunAnalysis}
                disabled={isRunning}
                className="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-indigo-600 to-emerald-600 hover:from-indigo-500 hover:to-emerald-500 text-white font-bold text-xs tracking-wide transition-all shadow-lg shadow-indigo-600/30 flex items-center justify-center space-x-2 disabled:opacity-50 cursor-pointer"
              >
                <RefreshCw className={`w-4 h-4 ${isRunning ? "animate-spin" : ""}`} />
                <span>{isRunning ? "Executando Análise com IA..." : "Iniciar Diagnóstico Imediato"}</span>
              </button>
            </div>
          ) : (
            <div className="space-y-5 text-center py-4">
              <div className="w-14 h-14 rounded-2xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8" />
              </div>

              <div className="space-y-1">
                <h4 className="text-base font-bold text-white">
                  Diagnóstico Concluído com Sucesso!
                </h4>
                <p className="text-xs text-neutral-400 max-w-sm mx-auto">
                  Os indicadores de qualidade foram recalculados e novas ações priorizadas foram adicionadas ao seu plano diário.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-neutral-950 border border-neutral-800 flex items-center justify-between text-left">
                <div>
                  <span className="text-[11px] text-neutral-400 uppercase font-semibold">
                    Novo VG Score
                  </span>
                  <div className="text-xl font-black text-white">{vgScore.overall}/100</div>
                </div>
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                  {vgScore.classification}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2 pt-2">
                <button
                  onClick={() => {
                    onClose();
                    setActiveTab("action-plan");
                  }}
                  className="py-2.5 px-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs transition-colors flex items-center justify-center space-x-1.5"
                >
                  <span>Ver Plano de Ação</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>

                <button
                  onClick={() => {
                    onClose();
                    setActiveTab("dashboard");
                  }}
                  className="py-2.5 px-3 rounded-xl bg-neutral-800 hover:bg-neutral-750 text-neutral-200 text-xs font-semibold transition-colors"
                >
                  Ver Score Completo
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
