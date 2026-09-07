import React, { useState } from "react";
import { useApp } from "../context/AppContext";
import {
  TrendingUp,
  Award,
  Calendar,
  AlertCircle,
  CheckCircle2,
  BarChart3,
  ArrowUpRight,
  Info,
  ShieldAlert,
  Sparkles,
  Zap,
} from "lucide-react";

export const DashboardView: React.FC = () => {
  const { metrics, vgScore, actionPlan } = useApp();
  const [activeTimeline, setActiveTimeline] = useState<"semanal" | "mensal">("semanal");

  const completedActionsCount = actionPlan.filter((a) => a.completed).length;

  const getTierColor = (classification: string) => {
    switch (classification) {
      case "Forte Presença Digital":
        return "from-emerald-500 to-teal-400 text-emerald-400 border-emerald-500/30";
      case "Destaque Emergente":
        return "from-blue-500 to-indigo-500 text-blue-400 border-blue-500/30";
      case "Em Crescimento":
        return "from-amber-500 to-orange-500 text-amber-400 border-amber-500/30";
      default:
        return "from-neutral-500 to-neutral-400 text-neutral-400 border-neutral-700";
    }
  };

  return (
    <div className="py-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2 text-xs font-semibold text-indigo-400 uppercase tracking-wider mb-1">
            <BarChart3 className="w-3.5 h-3.5" />
            <span>Métricas & Posicionamento</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
            Minha Evolução
          </h2>
          <p className="text-sm text-neutral-400 max-w-xl mt-1">
            Acompanhe o crescimento da sua autoridade técnica, visibilidade perante recrutadores e consistência digital.
          </p>
        </div>

        {/* Timeline selector */}
        <div className="flex items-center p-1 rounded-xl bg-neutral-900 border border-neutral-800 self-start md:self-auto">
          <button
            onClick={() => setActiveTimeline("semanal")}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
              activeTimeline === "semanal"
                ? "bg-neutral-800 text-white shadow-sm"
                : "text-neutral-400 hover:text-white"
            }`}
          >
            Visão Semanal
          </button>
          <button
            onClick={() => setActiveTimeline("mensal")}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
              activeTimeline === "mensal"
                ? "bg-neutral-800 text-white shadow-sm"
                : "text-neutral-400 hover:text-white"
            }`}
          >
            Visão Mensal
          </button>
        </div>
      </div>

      {/* Primary VG Score Card */}
      <div className="relative rounded-2xl p-6 sm:p-8 bg-gradient-to-br from-neutral-900 via-neutral-900 to-neutral-950 border border-neutral-800 shadow-xl overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Main Score Wheel */}
          <div className="lg:col-span-4 flex flex-col items-center justify-center text-center p-4 rounded-2xl bg-neutral-950/60 border border-neutral-800/80">
            <div className="relative w-36 h-36 flex items-center justify-center mb-3">
              <svg className="w-36 h-36 transform -rotate-90">
                <circle
                  cx="72"
                  cy="72"
                  r="60"
                  className="text-neutral-800"
                  strokeWidth="8"
                  stroke="currentColor"
                  fill="transparent"
                />
                <circle
                  cx="72"
                  cy="72"
                  r="60"
                  className="text-indigo-500 transition-all duration-1000"
                  strokeWidth="8"
                  strokeDasharray={376.9}
                  strokeDashoffset={376.9 - (376.9 * vgScore.overall) / 100}
                  strokeLinecap="round"
                  stroke="currentColor"
                  fill="transparent"
                />
              </svg>
              <div className="absolute flex flex-col items-center justify-center">
                <span className="text-4xl font-extrabold text-white tracking-tight">
                  {vgScore.overall}
                </span>
                <span className="text-[11px] font-semibold text-neutral-400 uppercase">
                  VG Score
                </span>
              </div>
            </div>

            <div className="space-y-1">
              <span
                className={`inline-block px-3 py-1 rounded-full text-xs font-bold bg-neutral-900 border ${getTierColor(
                  vgScore.classification
                )}`}
              >
                {vgScore.classification}
              </span>
              <p className="text-xs text-emerald-400 font-semibold flex items-center justify-center">
                <ArrowUpRight className="w-3.5 h-3.5 mr-0.5" />
                {activeTimeline === "semanal" ? "+5 pts nesta semana" : "+14 pts neste mês"}
              </p>
            </div>
          </div>

          {/* Breakdown of VG Score Components */}
          <div className="lg:col-span-8 space-y-4">
            <div>
              <h3 className="text-base font-bold text-white tracking-tight flex items-center space-x-2">
                <Award className="w-4 h-4 text-indigo-400" />
                <span>Composição Proprietária do VG Score</span>
              </h3>
              <p className="text-xs text-neutral-400 mt-0.5">
                Cálculo ponderado que avalia os 6 pilares de autoridade digital em tecnologia:
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                { label: "Perfil Profissional", score: vgScore.components.perfilProfissional, weight: "20%" },
                { label: "Portfólio & Código", score: vgScore.components.portfolio, weight: "20%" },
                { label: "Consistência de Ações", score: vgScore.components.consistencia, weight: "15%" },
                { label: "Networking Qualificado", score: vgScore.components.networking, weight: "15%" },
                { label: "Produção de Conteúdo", score: vgScore.components.conteudo, weight: "15%" },
                { label: "Visibilidade Orgânica", score: vgScore.components.visibilidade, weight: "15%" },
              ].map((item, idx) => (
                <div
                  key={idx}
                  className="p-3 rounded-xl bg-neutral-950/60 border border-neutral-800/80 space-y-1.5"
                >
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-neutral-300 font-medium">
                      {item.label}{" "}
                      <span className="text-[10px] text-neutral-500">({item.weight})</span>
                    </span>
                    <span className="font-bold text-white">{item.score}/100</span>
                  </div>
                  <div className="w-full bg-neutral-800 h-1.5 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full transition-all duration-700"
                      style={{ width: `${item.score}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Tier Scales Legend */}
            <div className="pt-2 border-t border-neutral-800/80 flex flex-wrap items-center justify-between gap-2 text-[11px] text-neutral-400">
              <span className="font-semibold text-neutral-300">Escala VG:</span>
              <span className="text-neutral-400">0–39 Iniciante</span>
              <span className="text-amber-400">40–59 Em Crescimento</span>
              <span className="text-blue-400 font-semibold">60–79 Destaque Emergente</span>
              <span className="text-emerald-400 font-semibold">80–100 Forte Presença Digital</span>
            </div>
          </div>
        </div>
      </div>

      {/* 8 Core Indicators Grid */}
      <div className="space-y-4">
        <div>
          <h3 className="text-lg font-bold text-white tracking-tight">
            Indicadores de Desempenho Profissional (Escala 0–100)
          </h3>
          <p className="text-xs text-neutral-400">
            Diagnóstico individual dos 8 vetores de posicionamento e atratividade para o mercado:
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {metrics.map((metric) => (
            <div
              key={metric.id}
              className="p-4 rounded-2xl bg-neutral-900 border border-neutral-800 hover:border-neutral-700 transition-all flex flex-col justify-between"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-semibold text-neutral-400 uppercase tracking-wider">
                    {metric.category}
                  </span>
                  <span className="text-xs font-bold text-emerald-400 flex items-center">
                    <ArrowUpRight className="w-3.5 h-3.5" />
                    +{metric.change}
                  </span>
                </div>

                <h4 className="text-sm font-bold text-white">{metric.name}</h4>
                <p className="text-[11px] text-neutral-400 line-clamp-2">
                  {metric.description}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-neutral-800/80 space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-neutral-400 font-medium">Pontuação atual</span>
                  <span className="font-extrabold text-white text-base">
                    {metric.score}
                    <span className="text-xs text-neutral-400 font-normal">/100</span>
                  </span>
                </div>
                <div className="w-full bg-neutral-800 h-2 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-700 ${
                      metric.score >= 80
                        ? "bg-gradient-to-r from-emerald-500 to-teal-400"
                        : metric.score >= 65
                        ? "bg-gradient-to-r from-blue-500 to-indigo-500"
                        : "bg-gradient-to-r from-amber-500 to-orange-500"
                    }`}
                    style={{ width: `${metric.score}%` }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Evolution History & Timeline Log */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Weekly & Monthly Timeline */}
        <div className="lg:col-span-7 p-6 rounded-2xl bg-neutral-900 border border-neutral-800 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-white tracking-tight flex items-center space-x-2">
              <Calendar className="w-4 h-4 text-indigo-400" />
              <span>Evolução {activeTimeline === "semanal" ? "Semanal" : "Mensal"} de Pontuação</span>
            </h3>
            <span className="text-xs text-neutral-400">Últimos períodos</span>
          </div>

          <div className="space-y-3 pt-2">
            {[
              {
                period: activeTimeline === "semanal" ? "Semana 4 (Atual)" : "Mês Atual",
                score: vgScore.overall,
                desc: `${completedActionsCount} ações estratégicas concluídas`,
                status: "Em alta",
              },
              {
                period: activeTimeline === "semanal" ? "Semana 3" : "Mês Anterior",
                score: vgScore.overall - 5,
                desc: "Refatoração de READMEs no GitHub e nova headline",
                status: "+5 pts",
              },
              {
                period: activeTimeline === "semanal" ? "Semana 2" : "Há 2 meses",
                score: vgScore.overall - 9,
                desc: "Alinhamento inicial de palavras-chave no LinkedIn",
                status: "+4 pts",
              },
              {
                period: activeTimeline === "semanal" ? "Semana 1" : "Há 3 meses",
                score: vgScore.overall - 14,
                desc: "Início do diagnóstico no VG Social Advisor",
                status: "Marco zero",
              },
            ].map((item, idx) => (
              <div
                key={idx}
                className="p-3 rounded-xl bg-neutral-950/60 border border-neutral-800/80 flex items-center justify-between text-xs"
              >
                <div>
                  <div className="font-bold text-neutral-200">{item.period}</div>
                  <div className="text-neutral-400 text-[11px]">{item.desc}</div>
                </div>
                <div className="text-right">
                  <div className="font-extrabold text-white text-sm">{item.score} pts</div>
                  <span className="text-[10px] text-emerald-400 font-semibold">{item.status}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Improvement History */}
        <div className="lg:col-span-5 p-6 rounded-2xl bg-neutral-900 border border-neutral-800 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-white tracking-tight flex items-center space-x-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Histórico de Melhorias</span>
            </h3>
            <span className="text-xs text-neutral-400 font-mono">Registro VG</span>
          </div>

          <div className="space-y-3 pt-2 text-xs">
            <div className="p-3 rounded-xl bg-emerald-950/20 border border-emerald-800/30 space-y-1">
              <div className="flex items-center justify-between">
                <span className="font-bold text-emerald-300">Headline Otimizada</span>
                <span className="text-[10px] text-neutral-400">Ontem</span>
              </div>
              <p className="text-neutral-300 text-[11px]">
                Inclusão de TypeScript e termos booleanos no LinkedIn. +4 em Potencial para Recrutadores.
              </p>
            </div>

            <div className="p-3 rounded-xl bg-neutral-950/70 border border-neutral-800 space-y-1">
              <div className="flex items-center justify-between">
                <span className="font-bold text-neutral-200">Bio do X Atualizada</span>
                <span className="text-[10px] text-neutral-400">Há 3 dias</span>
              </div>
              <p className="text-neutral-400 text-[11px]">
                Adicionada proposta #BuildInPublic. +3 em Visibilidade.
              </p>
            </div>

            <div className="p-3 rounded-xl bg-neutral-950/70 border border-neutral-800 space-y-1">
              <div className="flex items-center justify-between">
                <span className="font-bold text-neutral-200">Diagnóstico Inicial de Repositórios</span>
                <span className="text-[10px] text-neutral-400">Há 1 semana</span>
              </div>
              <p className="text-neutral-400 text-[11px]">
                3 repositórios fixados no topo do GitHub. +5 em Portfólio.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Mandatory Disclaimer Box */}
      <div className="p-4 rounded-xl bg-neutral-900/60 border border-neutral-800/80 flex items-start space-x-3 text-xs text-neutral-400">
        <Info className="w-4 h-4 text-neutral-400 shrink-0 mt-0.5" />
        <div>
          <span className="font-semibold text-neutral-300">Observação Importante:</span>
          <p className="mt-0.5">
            As pontuações são estimativas internas calculadas pelo algoritmo do VG Social Advisor e não representam métricas oficiais das plataformas.
          </p>
        </div>
      </div>
    </div>
  );
};
