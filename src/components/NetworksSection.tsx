import React, { useState } from "react";
import { useApp } from "../context/AppContext";
import { NetworkProfile, PlatformType } from "../types";
import {
  ExternalLink,
  RefreshCw,
  Eye,
  CheckCircle2,
  AlertCircle,
  Clock,
  Sparkles,
  Linkedin,
  Twitter,
  Github,
  Award,
  ChevronRight,
  TrendingUp,
  FileCode,
  Users,
} from "lucide-react";

interface NetworksSectionProps {
  onOpenAdvisorModal: (platform: PlatformType) => void;
}

export const NetworksSection: React.FC<NetworksSectionProps> = ({ onOpenAdvisorModal }) => {
  const { networks, analyzeNetworkProfile, isAnalyzingNetwork } = useApp();

  const getPlatformIcon = (id: PlatformType) => {
    switch (id) {
      case "linkedin":
        return <Linkedin className="w-5 h-5 text-blue-400" />;
      case "x":
        return <Twitter className="w-5 h-5 text-sky-400" />;
      case "github":
        return <Github className="w-5 h-5 text-purple-400" />;
    }
  };

  const getStatusBadge = (status: NetworkProfile["status"]) => {
    switch (status) {
      case "Otimizado":
        return (
          <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
            <CheckCircle2 className="w-3 h-3 mr-1" />
            Otimizado
          </span>
        );
      case "Em Crescimento":
        return (
          <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-semibold bg-blue-500/10 text-blue-400 border border-blue-500/20">
            <TrendingUp className="w-3 h-3 mr-1" />
            Em Crescimento
          </span>
        );
      case "Atenção Requerida":
        return (
          <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-semibold bg-amber-500/10 text-amber-400 border border-amber-500/20">
            <AlertCircle className="w-3 h-3 mr-1" />
            Atenção Requerida
          </span>
        );
      case "Em Análise":
        return (
          <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-semibold bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 animate-pulse">
            <RefreshCw className="w-3 h-3 mr-1 animate-spin" />
            Em Análise
          </span>
        );
    }
  };

  return (
    <section className="py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2 text-xs font-semibold text-indigo-400 uppercase tracking-wider mb-1">
              <Users className="w-3.5 h-3.5" />
              <span>Presença Profissional Unificada</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Minhas Redes
            </h2>
            <p className="text-sm text-neutral-400 max-w-xl mt-1">
              Monitore a integridade, o score de autoridade e as recomendações de IA para cada canal profissional.
            </p>
          </div>

          <div className="text-xs text-neutral-400 flex items-center space-x-2 bg-neutral-900 px-3 py-1.5 rounded-lg border border-neutral-800 self-start md:self-auto">
            <Clock className="w-3.5 h-3.5 text-neutral-400" />
            <span>Dados públicos sincronizados com diretrizes de privacidade LGPD</span>
          </div>
        </div>

        {/* Networks Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {networks.map((network) => {
            const isAnalyzing = isAnalyzingNetwork === network.id;

            return (
              <div
                key={network.id}
                className="group relative rounded-2xl bg-neutral-900/90 border border-neutral-800 hover:border-neutral-700 p-6 flex flex-col justify-between transition-all duration-300 hover:shadow-xl hover:shadow-neutral-950/50"
              >
                <div>
                  {/* Top Bar: Platform icon & Status badge */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 rounded-xl bg-neutral-800 flex items-center justify-center border border-neutral-700/80">
                        {getPlatformIcon(network.id)}
                      </div>
                      <div>
                        <h3 className="text-base font-bold text-white group-hover:text-indigo-300 transition-colors">
                          {network.name}
                        </h3>
                        <p className="text-xs text-neutral-400 font-mono">
                          {network.username}
                        </p>
                      </div>
                    </div>

                    {getStatusBadge(isAnalyzing ? "Em Análise" : network.status)}
                  </div>

                  {/* Quality Score Bar */}
                  <div className="mb-5 p-3 rounded-xl bg-neutral-950/60 border border-neutral-800/80 space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-neutral-400 font-medium">Score de Qualidade</span>
                      <span className="font-bold text-white text-sm">
                        {network.qualityScore}
                        <span className="text-neutral-400 font-normal text-xs">/100</span>
                      </span>
                    </div>

                    {/* Progress Bar */}
                    <div className="w-full bg-neutral-800 h-2 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-700 ${
                          network.qualityScore >= 80
                            ? "bg-gradient-to-r from-emerald-500 to-teal-400"
                            : network.qualityScore >= 60
                            ? "bg-gradient-to-r from-blue-500 to-indigo-500"
                            : "bg-gradient-to-r from-amber-500 to-orange-500"
                        }`}
                        style={{ width: `${network.qualityScore}%` }}
                      />
                    </div>

                    <div className="flex items-center justify-between text-[11px] text-neutral-400 pt-0.5">
                      <span>Última análise: {network.lastAnalysis}</span>
                      <span className="text-emerald-400 font-medium">
                        {network.qualityScore >= 80 ? "Alta atratividade" : "Melhorias ativas"}
                      </span>
                    </div>
                  </div>

                  {/* Summary / Headline preview */}
                  <div className="space-y-2 mb-6">
                    <div className="text-[11px] font-semibold text-neutral-400 uppercase tracking-wider">
                      {network.id === "github" ? "Foco do Perfil" : "Headline / Bio Atual"}
                    </div>
                    <p className="text-xs text-neutral-300 line-clamp-2 italic bg-neutral-950/40 p-2.5 rounded-lg border border-neutral-800/60">
                      "{network.headline || network.summary}"
                    </p>
                  </div>

                  {/* Top Recommended Action */}
                  <div className="mb-6 p-2.5 rounded-lg bg-indigo-950/20 border border-indigo-900/30 text-xs text-indigo-300 flex items-start space-x-2">
                    <Sparkles className="w-3.5 h-3.5 text-indigo-400 shrink-0 mt-0.5" />
                    <div>
                      <span className="font-semibold text-indigo-200">Recomendação Prioritária:</span>
                      <p className="text-[11px] text-indigo-300/90 mt-0.5">
                        {network.improvements[0]}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Actions Button Group */}
                <div className="pt-4 border-t border-neutral-800/80 flex flex-col space-y-2">
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => onOpenAdvisorModal(network.id)}
                      className="w-full py-2 px-3 rounded-xl bg-neutral-800 hover:bg-neutral-750 text-white text-xs font-semibold flex items-center justify-center space-x-1.5 border border-neutral-700 transition-colors cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5 text-indigo-400" />
                      <span>Ver Análise</span>
                    </button>

                    <button
                      onClick={() => analyzeNetworkProfile(network.id)}
                      disabled={isAnalyzing}
                      className="w-full py-2 px-3 rounded-xl bg-indigo-600/20 hover:bg-indigo-600/30 text-indigo-300 hover:text-indigo-200 text-xs font-semibold flex items-center justify-center space-x-1.5 border border-indigo-500/30 transition-colors disabled:opacity-50 cursor-pointer"
                    >
                      <RefreshCw className={`w-3.5 h-3.5 ${isAnalyzing ? "animate-spin text-indigo-400" : ""}`} />
                      <span>{isAnalyzing ? "Analisando..." : "Atualizar"}</span>
                    </button>
                  </div>

                  <a
                    href={network.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-1.5 text-center text-xs text-neutral-400 hover:text-neutral-200 flex items-center justify-center space-x-1 hover:underline transition-all"
                  >
                    <span>Abrir perfil oficial</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        {/* 3 Dedicated Modules Highlight (LinkedIn Advisor, X Advisor, GitHub Advisor) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
          {/* LinkedIn Advisor Module */}
          <div className="p-6 rounded-2xl bg-gradient-to-b from-blue-950/20 to-neutral-900 border border-blue-900/30 space-y-4">
            <div className="flex items-center space-x-2 text-blue-400 font-bold text-lg">
              <Linkedin className="w-5 h-5" />
              <span>LinkedIn Advisor</span>
            </div>
            <p className="text-xs text-neutral-300 leading-relaxed">
              Otimize sua headline para buscas booleanas, turbine seu resumo, descubra palavras-chave de vagas reais e avalie seu potencial de atração passiva de recrutadores.
            </p>
            <ul className="text-xs text-neutral-400 space-y-1.5 list-disc list-inside">
              <li>Avaliação de perfil e palavras-chave</li>
              <li>Sugestões para headline de alto impacto</li>
              <li>Potencial estimado para recrutadores</li>
            </ul>
            <button
              onClick={() => onOpenAdvisorModal("linkedin")}
              className="w-full py-2.5 px-4 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs transition-colors flex items-center justify-center space-x-1.5 cursor-pointer shadow-md shadow-blue-900/30"
            >
              <span>Analisar LinkedIn</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* X Advisor Module */}
          <div className="p-6 rounded-2xl bg-gradient-to-b from-sky-950/20 to-neutral-900 border border-sky-900/30 space-y-4">
            <div className="flex items-center space-x-2 text-sky-400 font-bold text-lg">
              <Twitter className="w-5 h-5" />
              <span>X Advisor</span>
            </div>
            <p className="text-xs text-neutral-300 leading-relaxed">
              Descubra tendências profissionais, tópicos em alta na comunidade tech, receba ideias de threads de valor e planeje seu conteúdo com estratégia.
            </p>
            <ul className="text-xs text-neutral-400 space-y-1.5 list-disc list-inside">
              <li>Tendências e assuntos em alta</li>
              <li>Sugestões de participação e networking</li>
              <li>Ideias de posts e threads técnicas</li>
            </ul>
            <button
              onClick={() => onOpenAdvisorModal("x")}
              className="w-full py-2.5 px-4 rounded-xl bg-sky-600 hover:bg-sky-500 text-white font-semibold text-xs transition-colors flex items-center justify-center space-x-1.5 cursor-pointer shadow-md shadow-sky-900/30"
            >
              <span>Analisar X</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* GitHub Advisor Module */}
          <div className="p-6 rounded-2xl bg-gradient-to-b from-purple-950/20 to-neutral-900 border border-purple-900/30 space-y-4">
            <div className="flex items-center space-x-2 text-purple-400 font-bold text-lg">
              <Github className="w-5 h-5" />
              <span>GitHub Advisor</span>
            </div>
            <p className="text-xs text-neutral-300 leading-relaxed">
              Avalie seus repositórios, eleve a qualidade dos seus READMEs, organize seu portfólio para impressionar Tech Leads e conheça as tecnologias mais recomendadas.
            </p>
            <ul className="text-xs text-neutral-400 space-y-1.5 list-disc list-inside">
              <li>Avaliação de projetos e READMEs</li>
              <li>Organização visual do perfil</li>
              <li>Sugestões de portfólio de alto valor</li>
            </ul>
            <button
              onClick={() => onOpenAdvisorModal("github")}
              className="w-full py-2.5 px-4 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-semibold text-xs transition-colors flex items-center justify-center space-x-1.5 cursor-pointer shadow-md shadow-purple-900/30"
            >
              <span>Analisar GitHub</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
