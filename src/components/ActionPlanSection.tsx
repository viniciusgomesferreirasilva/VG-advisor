import React from "react";
import { useApp } from "../context/AppContext";
import { ActionPlanItem } from "../types";
import {
  ListTodo,
  CheckCircle2,
  Clock,
  Zap,
  TrendingUp,
  Play,
  Award,
  Sparkles,
  ArrowRight,
  Filter,
} from "lucide-react";

interface ActionPlanSectionProps {
  onExecuteAction: (action: ActionPlanItem) => void;
}

export const ActionPlanSection: React.FC<ActionPlanSectionProps> = ({ onExecuteAction }) => {
  const { actionPlan, toggleActionCompleted, setActiveTab } = useApp();

  const completedCount = actionPlan.filter((a) => a.completed).length;
  const totalCount = actionPlan.length;
  const progressPercent = Math.round((completedCount / totalCount) * 100) || 0;

  const getPriorityBadge = (priority: ActionPlanItem["priority"]) => {
    switch (priority) {
      case "Crítica":
      case "Alta":
        return (
          <span className="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-bold bg-rose-500/10 text-rose-400 border border-rose-500/20">
            Prioridade {priority}
          </span>
        );
      case "Média":
        return (
          <span className="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-bold bg-amber-500/10 text-amber-400 border border-amber-500/20">
            Prioridade Média
          </span>
        );
      case "Baixa":
        return (
          <span className="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-bold bg-blue-500/10 text-blue-400 border border-blue-500/20">
            Prioridade Baixa
          </span>
        );
    }
  };

  const getImpactBadge = (impact: ActionPlanItem["impact"]) => {
    switch (impact) {
      case "Muito Alto":
        return (
          <span className="inline-flex items-center text-xs text-emerald-400 font-semibold">
            <Zap className="w-3.5 h-3.5 mr-1 fill-emerald-400/30" />
            Impacto Muito Alto
          </span>
        );
      case "Alto":
        return (
          <span className="inline-flex items-center text-xs text-blue-400 font-semibold">
            <Zap className="w-3.5 h-3.5 mr-1" />
            Impacto Alto
          </span>
        );
      case "Médio":
        return (
          <span className="inline-flex items-center text-xs text-neutral-400 font-semibold">
            <Zap className="w-3.5 h-3.5 mr-1" />
            Impacto Médio
          </span>
        );
    }
  };

  return (
    <section className="py-10 bg-neutral-950/60 border-t border-neutral-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Header with Title & Progress */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2 text-xs font-semibold text-emerald-400 uppercase tracking-wider mb-1">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Execução Estratégica Diária</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Seu Próximo Passo
            </h2>
            <p className="text-sm text-neutral-400 max-w-xl mt-1">
              Ações priorizadas geradas pelo VG Advisor para impactar recrutadores nas próximas 24 a 48 horas.
            </p>
          </div>

          {/* Progress summary widget */}
          <div className="p-4 rounded-xl bg-neutral-900 border border-neutral-800 flex items-center space-x-4 self-start md:self-auto min-w-[260px]">
            <div className="relative w-12 h-12 flex items-center justify-center">
              <svg className="w-12 h-12 transform -rotate-90">
                <circle
                  cx="24"
                  cy="24"
                  r="20"
                  className="text-neutral-800"
                  strokeWidth="4"
                  stroke="currentColor"
                  fill="transparent"
                />
                <circle
                  cx="24"
                  cy="24"
                  r="20"
                  className="text-emerald-500 transition-all duration-700"
                  strokeWidth="4"
                  strokeDasharray={125.6}
                  strokeDashoffset={125.6 - (125.6 * progressPercent) / 100}
                  strokeLinecap="round"
                  stroke="currentColor"
                  fill="transparent"
                />
              </svg>
              <span className="absolute text-xs font-bold text-white">
                {progressPercent}%
              </span>
            </div>
            <div>
              <div className="text-xs font-bold text-neutral-200">
                {completedCount} de {totalCount} concluídas
              </div>
              <div className="text-[11px] text-neutral-400">
                {progressPercent === 100
                  ? "Meta diária batida! +10 no VG Score"
                  : "Complete para subir seu VG Score"}
              </div>
            </div>
          </div>
        </div>

        {/* Action Cards List */}
        <div className="space-y-4">
          {actionPlan.map((action, index) => {
            return (
              <div
                key={action.id}
                className={`group rounded-2xl p-5 border transition-all duration-300 flex flex-col md:flex-row md:items-center justify-between gap-4 ${
                  action.completed
                    ? "bg-neutral-900/40 border-neutral-800/50 opacity-75"
                    : "bg-neutral-900 border-neutral-800 hover:border-neutral-700 hover:shadow-lg hover:shadow-neutral-950/40"
                }`}
              >
                {/* Checkbox and Main details */}
                <div className="flex items-start space-x-4">
                  <button
                    onClick={() => toggleActionCompleted(action.id)}
                    className={`mt-1 w-6 h-6 rounded-lg flex items-center justify-center border transition-all cursor-pointer shrink-0 ${
                      action.completed
                        ? "bg-emerald-600 border-emerald-500 text-white"
                        : "border-neutral-700 hover:border-emerald-500 bg-neutral-950"
                    }`}
                    title={action.completed ? "Marcar como pendente" : "Marcar como concluída"}
                  >
                    {action.completed && <CheckCircle2 className="w-4 h-4" />}
                  </button>

                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-xs font-mono text-neutral-500">
                        #{index + 1}
                      </span>
                      {getPriorityBadge(action.priority)}
                      <span className="inline-flex items-center text-xs text-neutral-400">
                        <Clock className="w-3.5 h-3.5 mr-1 text-neutral-500" />
                        Tempo: {action.timeMinutes}
                      </span>
                      <span className="text-xs px-2 py-0.5 rounded bg-neutral-800 text-neutral-300 font-medium">
                        {action.category}
                      </span>
                    </div>

                    <h3
                      className={`text-base font-bold text-white tracking-tight ${
                        action.completed ? "line-through text-neutral-400" : ""
                      }`}
                    >
                      {action.title}
                    </h3>

                    {/* Professional Benefit */}
                    <div className="text-xs text-neutral-300 flex items-center space-x-1.5 pt-0.5">
                      <span className="font-semibold text-neutral-400">Benefício profissional:</span>
                      <span className="text-emerald-400 font-medium">{action.benefit}</span>
                    </div>
                  </div>
                </div>

                {/* Right side: Impact + Execute Button */}
                <div className="flex items-center space-x-4 self-end md:self-center shrink-0">
                  <div className="text-right hidden sm:block">
                    {getImpactBadge(action.impact)}
                    <div className="text-[10px] text-neutral-400">
                      {action.completed ? `Concluído ${action.completedAt || ""}` : "Retorno imediato"}
                    </div>
                  </div>

                  <button
                    onClick={() => onExecuteAction(action)}
                    className="flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs transition-all shadow-md shadow-indigo-600/20 hover:scale-[1.02] cursor-pointer"
                  >
                    <Play className="w-3.5 h-3.5 fill-white" />
                    <span>Executar Plano</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Action Bottom Guidance Banner */}
        <div className="p-4 rounded-xl bg-neutral-900/60 border border-neutral-800 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
          <div className="flex items-center space-x-2 text-neutral-300">
            <TrendingUp className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>
              Completar 1 ação por dia gera consistência suficiente para colocar seu perfil no top 10% de visibilidade técnica em 30 dias.
            </span>
          </div>

          <button
            onClick={() => setActiveTab("chat")}
            className="text-indigo-400 hover:text-indigo-300 font-semibold flex items-center space-x-1 shrink-0"
          >
            <span>Pedir mais ações ao VG Advisor</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </section>
  );
};
