import React from "react";
import { useApp } from "../context/AppContext";
import {
  MapPin,
  CheckCircle2,
  Clock,
  Lock,
  Sparkles,
  Zap,
} from "lucide-react";

export const RoadmapView: React.FC = () => {
  const { roadmap, toggleGoalCompleted, setActiveTab } = useApp();

  const getStatusBadge = (status: "completed" | "current" | "upcoming") => {
    switch (status) {
      case "completed":
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
            <CheckCircle2 className="w-3.5 h-3.5 mr-1" />
            Concluída
          </span>
        );
      case "current":
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
            <Clock className="w-3.5 h-3.5 mr-1 animate-spin" />
            Em Andamento
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-neutral-800 text-neutral-400 border border-neutral-700">
            <Lock className="w-3.5 h-3.5 mr-1" />
            Futura
          </span>
        );
    }
  };

  return (
    <div className="py-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2 text-xs font-semibold text-emerald-400 uppercase tracking-wider mb-1">
            <MapPin className="w-3.5 h-3.5" />
            <span>Plano de Carreira de Longo Prazo</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
            Minha Jornada de Crescimento
          </h2>
          <p className="text-sm text-neutral-400 max-w-xl mt-1">
            As 4 fases essenciais para transformar perfis comuns em uma máquina previsível de atração de oportunidades em tecnologia.
          </p>
        </div>

        <button
          onClick={() => setActiveTab("chat")}
          className="flex items-center space-x-1.5 px-4 py-2 rounded-xl bg-neutral-900 border border-neutral-800 hover:border-neutral-700 text-xs font-semibold text-neutral-200 transition-colors self-start md:self-auto cursor-pointer"
        >
          <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
          <span>Ajustar Jornada com VG Advisor</span>
        </button>
      </div>

      {/* 4 Phases Timeline Grid */}
      <div className="space-y-6">
        {roadmap.map((phase) => {
          const completedCount = phase.goals.filter((g) => g.completed).length;
          const totalCount = phase.goals.length;
          const progressPercent = Math.round((completedCount / totalCount) * 100) || 0;

          return (
            <div
              key={phase.id}
              className={`rounded-2xl border p-6 transition-all duration-300 ${
                phase.status === "current"
                  ? "bg-neutral-900 border-indigo-500/40 shadow-xl shadow-indigo-950/20"
                  : phase.status === "completed"
                  ? "bg-neutral-900/60 border-neutral-800"
                  : "bg-neutral-950/40 border-neutral-800/60 opacity-80"
              }`}
            >
              {/* Top Phase Row */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-neutral-800/80">
                <div className="flex items-center space-x-3">
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center font-extrabold text-sm border ${
                      phase.status === "current"
                        ? "bg-indigo-600 text-white border-indigo-400"
                        : phase.status === "completed"
                        ? "bg-emerald-600/20 text-emerald-400 border-emerald-500/30"
                        : "bg-neutral-800 text-neutral-400 border-neutral-700"
                    }`}
                  >
                    0{phase.number}
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white tracking-tight">
                      {phase.title}
                    </h3>
                    <p className="text-xs text-neutral-400">{phase.subtitle}</p>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <div className="text-right hidden sm:block">
                    <div className="text-xs font-bold text-white">
                      {progressPercent}% Concluído
                    </div>
                    <div className="text-[11px] text-neutral-400">
                      {completedCount} de {totalCount} metas
                    </div>
                  </div>
                  {getStatusBadge(phase.status)}
                </div>
              </div>

              {/* Progress Line */}
              <div className="w-full bg-neutral-800 h-1.5 rounded-full overflow-hidden mt-4">
                <div
                  className={`h-full rounded-full transition-all duration-700 ${
                    phase.status === "completed"
                      ? "bg-emerald-500"
                      : "bg-gradient-to-r from-blue-500 to-indigo-500"
                  }`}
                  style={{ width: `${progressPercent}%` }}
                />
              </div>

              {/* Goals Checklist */}
              <div className="pt-5 space-y-2.5">
                <span className="text-[11px] font-bold uppercase tracking-wider text-neutral-400">
                  Metas da Fase (Clique para alternar status)
                </span>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                  {phase.goals.map((goal) => (
                    <div
                      key={goal.id}
                      onClick={() => toggleGoalCompleted(phase.id, goal.id)}
                      className={`p-3 rounded-xl border flex items-center space-x-3 cursor-pointer transition-all ${
                        goal.completed
                          ? "bg-neutral-950/60 border-emerald-800/40 text-neutral-400"
                          : "bg-neutral-950 border-neutral-800 hover:border-neutral-700 text-neutral-200"
                      }`}
                    >
                      <div
                        className={`w-5 h-5 rounded-md flex items-center justify-center border shrink-0 ${
                          goal.completed
                            ? "bg-emerald-600 border-emerald-500 text-white"
                            : "border-neutral-700 bg-neutral-900"
                        }`}
                      >
                        {goal.completed && <CheckCircle2 className="w-3.5 h-3.5" />}
                      </div>
                      <div className="space-y-0.5">
                        <span
                          className={`text-xs font-medium block ${
                            goal.completed ? "line-through text-neutral-400" : ""
                          }`}
                        >
                          {goal.text}
                        </span>
                        <span className="text-[10px] text-neutral-500 font-mono">
                          Importância: {goal.importance}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Strategic Advice */}
              <div className="mt-5 p-3 rounded-xl bg-neutral-950/70 border border-neutral-800 flex items-center justify-between text-xs">
                <div className="flex items-center space-x-2">
                  <Zap className="w-4 h-4 text-amber-400 shrink-0" />
                  <span className="text-neutral-300">
                    <strong className="text-white">Conselho Estratégico VG:</strong> {phase.strategicAdvice}
                  </span>
                </div>
                <span className="text-[11px] text-indigo-400 font-semibold hidden md:inline shrink-0 ml-2">
                  Impacto Permanente
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
