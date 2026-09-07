import React, { useState } from "react";
import { useApp } from "../context/AppContext";
import { TrendItem } from "../types";
import {
  Sparkles,
  TrendingUp,
  RefreshCw,
  AlertCircle,
  CheckCircle2,
  ArrowRight,
  PenTool,
  Bot,
  Zap,
  Tag,
  Flame,
  Award,
} from "lucide-react";

export const OpportunitiesView: React.FC = () => {
  const {
    trends,
    trendDisclaimer,
    isTrendsRealtime,
    refreshTrends,
    setActiveTab,
    setSelectedTrendForContent,
    sendAdvisorMessage,
  } = useApp();

  const [isRefreshing, setIsRefreshing] = useState(false);

  const handleRefresh = async () => {
    setIsRefreshing(true);
    await refreshTrends();
    setIsRefreshing(false);
  };

  const handleCreatePost = (trend: TrendItem) => {
    setSelectedTrendForContent(trend);
    setActiveTab("content-generator");
  };

  const handleAskAdvisor = (trend: TrendItem) => {
    sendAdvisorMessage(`Como posso aproveitar a tendência "${trend.title}" para me destacar perante recrutadores de tecnologia?`);
    setActiveTab("chat");
  };

  const getDifficultyBadge = (diff: TrendItem["difficulty"]) => {
    switch (diff) {
      case "Fácil":
        return (
          <span className="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
            Dificuldade: Fácil
          </span>
        );
      case "Média":
        return (
          <span className="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-semibold bg-blue-500/10 text-blue-400 border border-blue-500/20">
            Dificuldade: Média
          </span>
        );
      case "Alta":
        return (
          <span className="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-semibold bg-amber-500/10 text-amber-400 border border-amber-500/20">
            Dificuldade: Alta
          </span>
        );
    }
  };

  const getVisibilityBadge = (vis: TrendItem["visibilityPotential"]) => {
    switch (vis) {
      case "Muito Alto":
        return (
          <span className="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-bold bg-purple-500/10 text-purple-300 border border-purple-500/20">
            <Flame className="w-3 h-3 mr-1 text-purple-400" />
            Visibilidade: Muito Alta
          </span>
        );
      case "Alto":
        return (
          <span className="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-bold bg-indigo-500/10 text-indigo-300 border border-indigo-500/20">
            <Zap className="w-3 h-3 mr-1 text-indigo-400" />
            Visibilidade: Alta
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-medium bg-neutral-800 text-neutral-300">
            Visibilidade: Média
          </span>
        );
    }
  };

  return (
    <div className="py-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2 text-xs font-semibold text-purple-400 uppercase tracking-wider mb-1">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Radar Tecnológico & Carreira</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
            Oportunidades do Momento
          </h2>
          <p className="text-sm text-neutral-400 max-w-xl mt-1">
            Tendências em ascensão rápida no mercado de tecnologia, mapeadas para você transformar novidades em conteúdo e contratações.
          </p>
        </div>

        <button
          onClick={handleRefresh}
          disabled={isRefreshing}
          className="flex items-center space-x-2 px-4 py-2 rounded-xl bg-neutral-900 border border-neutral-800 hover:border-neutral-700 text-xs font-semibold text-neutral-200 transition-colors self-start md:self-auto cursor-pointer"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${isRefreshing ? "animate-spin text-purple-400" : ""}`} />
          <span>{isRefreshing ? "Atualizando Radar..." : "Atualizar Tendências"}</span>
        </button>
      </div>

      {/* Transparent Disclaimer or Realtime Badge */}
      <div
        className={`p-4 rounded-xl border flex items-start space-x-3 text-xs ${
          isTrendsRealtime
            ? "bg-purple-950/20 border-purple-800/30 text-purple-200"
            : "bg-neutral-900/80 border-neutral-800 text-neutral-300"
        }`}
      >
        <AlertCircle
          className={`w-4 h-4 shrink-0 mt-0.5 ${
            isTrendsRealtime ? "text-purple-400" : "text-amber-400"
          }`}
        />
        <div className="space-y-0.5">
          <span className="font-semibold text-white">Status da Central de Oportunidades:</span>
          <p className="text-neutral-300 leading-relaxed">{trendDisclaimer}</p>
        </div>
      </div>

      {/* Trends Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {trends.map((trend) => (
          <div
            key={trend.id}
            className="rounded-2xl p-6 bg-neutral-900 border border-neutral-800 hover:border-neutral-700 transition-all duration-300 flex flex-col justify-between space-y-6 shadow-xl shadow-neutral-950/40"
          >
            <div className="space-y-5">
              {/* Category, Growth & Badges */}
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="px-2.5 py-1 rounded-lg text-xs font-bold bg-neutral-800 text-neutral-200 border border-neutral-700 flex items-center">
                  <Tag className="w-3 h-3 mr-1 text-purple-400" />
                  {trend.category}
                </span>

                <span className="text-xs font-extrabold text-emerald-400 flex items-center font-mono">
                  <TrendingUp className="w-3.5 h-3.5 mr-1" />
                  {trend.hotMetric}
                </span>
              </div>

              {/* Title / Trend Name */}
              <h3 className="text-lg font-bold text-white tracking-tight">
                {trend.title}
              </h3>

              {/* Mandatory Fields Breakdown */}
              <div className="space-y-3.5 text-xs">
                {/* Por que está crescendo */}
                <div className="p-3 rounded-xl bg-neutral-950/70 border border-neutral-800/80 space-y-1">
                  <span className="font-semibold text-neutral-400 uppercase text-[10px] tracking-wider">
                    Por que está crescendo
                  </span>
                  <p className="text-neutral-300 leading-relaxed">
                    {trend.growthReason}
                  </p>
                </div>

                {/* Oportunidade para você */}
                <div className="p-3 rounded-xl bg-indigo-950/20 border border-indigo-900/30 space-y-1">
                  <span className="font-semibold text-indigo-300 uppercase text-[10px] tracking-wider">
                    Oportunidade para você
                  </span>
                  <p className="text-indigo-200/90 leading-relaxed font-medium">
                    {trend.yourOpportunity}
                  </p>
                </div>

                {/* Ideia de Conteúdo */}
                <div className="p-3 rounded-xl bg-neutral-950/70 border border-neutral-800/80 space-y-1">
                  <span className="font-semibold text-amber-400 uppercase text-[10px] tracking-wider flex items-center">
                    <PenTool className="w-3 h-3 mr-1" />
                    Ideia de Conteúdo Pronta
                  </span>
                  <p className="text-neutral-300 leading-relaxed italic">
                    "{trend.contentIdea}"
                  </p>
                </div>

                {/* Benefício esperado */}
                <div className="p-3 rounded-xl bg-emerald-950/20 border border-emerald-900/30 space-y-1">
                  <span className="font-semibold text-emerald-300 uppercase text-[10px] tracking-wider flex items-center">
                    <CheckCircle2 className="w-3 h-3 mr-1" />
                    Benefício Esperado
                  </span>
                  <p className="text-emerald-200/90 leading-relaxed">
                    {trend.expectedBenefit}
                  </p>
                </div>
              </div>

              {/* Difficulty & Visibility Potential Badges */}
              <div className="flex flex-wrap items-center gap-2 pt-2">
                {getDifficultyBadge(trend.difficulty)}
                {getVisibilityBadge(trend.visibilityPotential)}
              </div>
            </div>

            {/* Actions */}
            <div className="pt-4 border-t border-neutral-800/80 grid grid-cols-1 sm:grid-cols-2 gap-2">
              <button
                onClick={() => handleCreatePost(trend)}
                className="w-full py-2.5 px-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs transition-colors flex items-center justify-center space-x-1.5 shadow-md shadow-indigo-600/20 cursor-pointer"
              >
                <PenTool className="w-3.5 h-3.5" />
                <span>Gerar Post com IA</span>
              </button>

              <button
                onClick={() => handleAskAdvisor(trend)}
                className="w-full py-2.5 px-3 rounded-xl bg-neutral-800 hover:bg-neutral-750 text-neutral-200 hover:text-white font-semibold text-xs transition-colors flex items-center justify-center space-x-1.5 border border-neutral-700 cursor-pointer"
              >
                <Bot className="w-3.5 h-3.5 text-purple-400" />
                <span>Estratégia no Chat</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
