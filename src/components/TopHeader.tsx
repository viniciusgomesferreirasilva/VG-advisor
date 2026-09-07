import React from "react";
import { useApp } from "../context/AppContext";
import { VGLogo } from "./VGLogo";
import {
  Menu,
  Award,
  Sparkles,
  Command,
  Search,
  Bell,
  CheckCircle2,
} from "lucide-react";

interface TopHeaderProps {
  onOpenMobileSidebar: () => void;
  onOpenDiagnostic: () => void;
}

export const TopHeader: React.FC<TopHeaderProps> = ({
  onOpenMobileSidebar,
  onOpenDiagnostic,
}) => {
  const { activeTab, setActiveTab, vgScore } = useApp();

  const getSectionInfo = (tab: string) => {
    switch (tab) {
      case "dashboard":
        return { group: "Principal", title: "Dashboard & Métricas" };
      case "networks":
        return { group: "Principal", title: "Minhas Redes Conectadas" };
      case "opportunities":
        return { group: "Principal", title: "Radar de Oportunidades & Tendências" };
      case "action-plan":
        return { group: "Principal", title: "Plano de Ação de 24h a 48h" };
      case "content-generator":
        return { group: "Principal", title: "Gerador de Conteúdo Técnico com IA" };
      case "chat":
        return { group: "Principal", title: "VG Advisor — Consultor Inteligente" };
      case "roadmap":
        return { group: "Principal", title: "Jornada de Crescimento Profissional" };
      case "home":
      default:
        return { group: "Visão Geral", title: "Central Estratégica" };
    }
  };

  const section = getSectionInfo(activeTab);

  return (
    <header className="sticky top-0 z-20 w-full h-16 bg-[#000000]/80 backdrop-blur-md border-b border-white/[0.06] px-4 sm:px-6 lg:px-8 flex items-center justify-between transition-colors">
      {/* Mobile: Hamburger + Brand */}
      <div className="flex items-center space-x-3 lg:hidden">
        <button
          type="button"
          onClick={onOpenMobileSidebar}
          className="p-2 -ml-2 rounded-lg text-[#A1A1AA] hover:text-white hover:bg-white/[0.06] transition-colors cursor-pointer"
          aria-label="Abrir Menu de Navegação"
        >
          <Menu className="w-5 h-5" />
        </button>
        <div
          className="flex items-center space-x-2 cursor-pointer"
          onClick={() => setActiveTab("home")}
        >
          <VGLogo size={24} />
          <span className="font-semibold text-sm tracking-tight text-white">
            VG Advisor
          </span>
        </div>
      </div>

      {/* Desktop: Breadcrumb & Context */}
      <div className="hidden lg:flex items-center space-x-2 text-xs">
        <span className="text-[#71717A]">{section.group}</span>
        <span className="text-white/20">/</span>
        <span className="text-white font-medium">{section.title}</span>
      </div>

      {/* Right Controls: Quick Search/Ask, VG Score Pill, Start Analysis */}
      <div className="flex items-center space-x-3">
        {/* Quick Advisor Trigger Button (Linear style) */}
        <button
          type="button"
          onClick={() => setActiveTab("chat")}
          className="hidden md:flex items-center space-x-2 px-3 py-1.5 rounded-lg bg-[#111111] border border-white/[0.08] hover:border-white/20 text-xs text-[#A1A1AA] hover:text-white transition-all cursor-pointer group"
          title="Fazer pergunta ao consultor"
        >
          <Sparkles className="w-3.5 h-3.5 text-[#D4D4D8] group-hover:text-white transition-colors" />
          <span className="text-[12px]">Consultar VG Advisor</span>
          <kbd className="hidden xl:inline-flex px-1.5 py-0.5 rounded text-[10px] font-mono bg-white/[0.06] text-[#71717A]">
            Ask IA
          </kbd>
        </button>

        {/* VG Score Status Pill */}
        <button
          type="button"
          onClick={() => setActiveTab("dashboard")}
          className="flex items-center space-x-2 px-3 py-1.5 rounded-lg bg-[#111111] border border-white/[0.08] hover:border-white/20 transition-all cursor-pointer"
          title="Ver detalhes do VG Score"
        >
          <div className="w-4 h-4 rounded-full bg-white/10 flex items-center justify-center text-white">
            <Award className="w-2.5 h-2.5" />
          </div>
          <div className="flex items-center space-x-1.5 text-xs">
            <span className="text-[#71717A] hidden sm:inline">VG Score:</span>
            <span className="font-bold text-white font-mono">{vgScore.overall}</span>
            <span className="text-[10px] text-zinc-400 hidden lg:inline">
              ({vgScore.classification})
            </span>
          </div>
        </button>

        {/* Quick Diagnostic / Start Analysis CTA */}
        <button
          type="button"
          onClick={onOpenDiagnostic}
          className="flex items-center space-x-1.5 px-3.5 py-1.5 rounded-lg bg-white text-black hover:bg-zinc-200 text-xs font-semibold transition-all cursor-pointer shadow-sm active:scale-[0.98]"
        >
          <span className="hidden sm:inline">Nova Análise</span>
          <span className="sm:hidden">Analisar</span>
        </button>
      </div>
    </header>
  );
};
