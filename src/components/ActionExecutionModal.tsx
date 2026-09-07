import React, { useState } from "react";
import { useApp } from "../context/AppContext";
import { ActionPlanItem } from "../types";
import {
  X as CloseIcon,
  CheckCircle2,
  Clock,
  Zap,
  Copy,
  Check,
  Sparkles,
  ArrowRight,
  ExternalLink,
  Award,
} from "lucide-react";

interface ActionExecutionModalProps {
  action: ActionPlanItem | null;
  onClose: () => void;
}

export const ActionExecutionModal: React.FC<ActionExecutionModalProps> = ({ action, onClose }) => {
  const { toggleActionCompleted, setActiveTab } = useApp();
  const [copiedTemplate, setCopiedTemplate] = useState(false);
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);

  if (!action) return null;

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedTemplate(true);
    setTimeout(() => setCopiedTemplate(false), 2000);
  };

  const toggleSubStep = (idx: number) => {
    setCompletedSteps((prev) =>
      prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]
    );
  };

  const handleFinishAction = () => {
    if (!action.completed) {
      toggleActionCompleted(action.id);
    }
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-neutral-950/80 backdrop-blur-sm overflow-y-auto">
      <div className="relative w-full max-w-2xl rounded-2xl bg-neutral-900 border border-neutral-800 shadow-2xl overflow-hidden my-8">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-neutral-800 bg-neutral-950/50">
          <div>
            <div className="flex items-center space-x-2 text-xs font-semibold text-emerald-400 uppercase tracking-wider mb-1">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Execução Guiada pelo VG Advisor</span>
            </div>
            <h3 className="text-xl font-bold text-white tracking-tight">
              {action.title}
            </h3>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-lg text-neutral-400 hover:text-white hover:bg-neutral-800 transition-colors"
          >
            <CloseIcon className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6 max-h-[75vh] overflow-y-auto text-sm text-neutral-200">
          {/* Metadata badges */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            <div className="p-3 rounded-xl bg-neutral-950 border border-neutral-800">
              <div className="text-[11px] text-neutral-400">Tempo Estimado</div>
              <div className="text-sm font-bold text-white flex items-center mt-0.5">
                <Clock className="w-3.5 h-3.5 mr-1 text-neutral-400" />
                {action.timeMinutes}
              </div>
            </div>

            <div className="p-3 rounded-xl bg-neutral-950 border border-neutral-800">
              <div className="text-[11px] text-neutral-400">Impacto Profissional</div>
              <div className="text-sm font-bold text-emerald-400 flex items-center mt-0.5">
                <Zap className="w-3.5 h-3.5 mr-1" />
                {action.impact}
              </div>
            </div>

            <div className="p-3 rounded-xl bg-neutral-950 border border-neutral-800 col-span-2 sm:col-span-1">
              <div className="text-[11px] text-neutral-400">Prioridade</div>
              <div className="text-sm font-bold text-indigo-400 mt-0.5">
                {action.priority}
              </div>
            </div>
          </div>

          {/* Expected Benefit */}
          <div className="p-4 rounded-xl bg-emerald-950/20 border border-emerald-800/30 text-xs text-emerald-300">
            <span className="font-semibold text-emerald-200">Por que fazer isso agora?</span>
            <p className="mt-1 text-neutral-300 leading-relaxed">{action.benefit}</p>
          </div>

          {/* Step-by-Step Checklist */}
          {action.steps && action.steps.length > 0 && (
            <div className="space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-400">
                Passo a Passo Recomendado
              </h4>
              <div className="space-y-2">
                {action.steps.map((step, idx) => {
                  const isDone = completedSteps.includes(idx);
                  return (
                    <div
                      key={idx}
                      onClick={() => toggleSubStep(idx)}
                      className={`p-3 rounded-xl border flex items-start space-x-3 cursor-pointer transition-colors ${
                        isDone
                          ? "bg-neutral-950/40 border-emerald-800/50 text-neutral-400"
                          : "bg-neutral-950 border-neutral-800 hover:border-neutral-700 text-neutral-200"
                      }`}
                    >
                      <div
                        className={`w-5 h-5 rounded-md flex items-center justify-center border shrink-0 mt-0.5 ${
                          isDone
                            ? "bg-emerald-600 border-emerald-500 text-white"
                            : "border-neutral-700 bg-neutral-900"
                        }`}
                      >
                        {isDone && <CheckCircle2 className="w-3.5 h-3.5" />}
                      </div>
                      <span className={`text-xs ${isDone ? "line-through" : ""}`}>
                        {step}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Copyable Template (if present) */}
          {action.template && (
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-400">
                  Template Pronto para Uso
                </h4>
                <button
                  onClick={() => handleCopy(action.template!)}
                  className="text-xs text-indigo-400 hover:text-indigo-300 font-semibold flex items-center space-x-1"
                >
                  {copiedTemplate ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span className="text-emerald-400">Copiado!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copiar Template</span>
                    </>
                  )}
                </button>
              </div>
              <div className="p-4 rounded-xl bg-neutral-950 border border-neutral-800 font-mono text-xs text-neutral-300 whitespace-pre-line leading-relaxed max-h-48 overflow-y-auto">
                {action.template}
              </div>
            </div>
          )}

          {/* Action Completion buttons */}
          <div className="pt-4 border-t border-neutral-800 flex flex-col sm:flex-row items-center justify-between gap-3">
            <button
              onClick={() => {
                onClose();
                setActiveTab("chat");
              }}
              className="text-xs text-neutral-400 hover:text-white flex items-center space-x-1"
            >
              <span>Dúvidas? Perguntar ao VG Advisor</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>

            <button
              onClick={handleFinishAction}
              className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs transition-colors flex items-center justify-center space-x-2 shadow-lg shadow-emerald-600/20"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>
                {action.completed ? "Fechar Janela" : "Concluir Plano & Atualizar Score"}
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
