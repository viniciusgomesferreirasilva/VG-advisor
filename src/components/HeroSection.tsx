import React from "react";
import { useApp } from "../context/AppContext";
import {
  Sparkles,
  ArrowRight,
  Compass,
  CheckCircle2,
  Terminal,
  Zap,
  TrendingUp,
  Award,
  Share2,
  Code2,
  BrainCircuit,
  Target,
} from "lucide-react";

interface HeroSectionProps {
  onStartAnalysis: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onStartAnalysis }) => {
  const { userName, setActiveTab, vgScore } = useApp();

  return (
    <section className="relative overflow-hidden pt-6 pb-10 border-b border-white/[0.06] bg-[#000000]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Core guiding question banner */}
        <div className="mb-6 inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#111111] border border-white/[0.08] text-xs text-[#A1A1AA]">
          <span className="w-1.5 h-1.5 rounded-full bg-white" />
          <span className="font-semibold text-white">Diretriz Central:</span>
          <span className="text-zinc-300">
            O que devo fazer hoje para me aproximar da minha próxima oportunidade profissional?
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Column: Headlines, Greeting & CTAs */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <span className="text-xl sm:text-2xl font-semibold text-zinc-300">
                  Olá, {userName}
                </span>
                <span className="text-xl">👋</span>
              </div>

              {/* Main Headline */}
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white leading-tight">
                Sua presença digital é seu{" "}
                <span className="text-zinc-400 font-normal">
                  currículo antes do currículo.
                </span>
              </h1>

              {/* Secondary Headline */}
              <h2 className="text-lg sm:text-xl font-normal text-zinc-300 tracking-tight">
                Construa uma marca pessoal que empresas tenham interesse em acompanhar.
              </h2>
            </div>

            {/* Description */}
            <p className="text-sm sm:text-base text-[#A1A1AA] max-w-2xl leading-relaxed">
              O <strong className="text-white font-medium">VG Social Advisor</strong> analisa LinkedIn, X e GitHub para identificar oportunidades, tendências e ações práticas que podem fortalecer sua presença profissional e atrair recrutadores.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                onClick={onStartAnalysis}
                className="flex items-center space-x-2 px-5 py-2.5 rounded-lg bg-white text-black hover:bg-zinc-200 font-semibold text-xs tracking-tight transition-all cursor-pointer active:scale-[0.98]"
              >
                <Sparkles className="w-3.5 h-3.5 text-black" />
                <span>Começar Análise</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>

              <button
                onClick={() => setActiveTab("opportunities")}
                className="flex items-center space-x-2 px-5 py-2.5 rounded-lg bg-[#111111] border border-white/[0.08] hover:border-white/20 text-zinc-300 hover:text-white font-medium text-xs tracking-tight transition-all cursor-pointer active:scale-[0.98]"
              >
                <Compass className="w-3.5 h-3.5 text-zinc-400" />
                <span>Explorar Tendências</span>
              </button>
            </div>

            {/* Value Highlights */}
            <div className="pt-4 grid grid-cols-2 sm:grid-cols-4 gap-3 border-t border-white/[0.06]">
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-zinc-400 shrink-0" />
                <span className="text-xs text-zinc-300">LinkedIn Estratégico</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-zinc-400 shrink-0" />
                <span className="text-xs text-zinc-300">GitHub com Prova Real</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-zinc-400 shrink-0" />
                <span className="text-xs text-zinc-300">Autoridade no X</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-zinc-400 shrink-0" />
                <span className="text-xs text-zinc-300">Mentor IA Dedicado</span>
              </div>
            </div>
          </div>

          {/* Right Column: Modern Tech & Career Card Illustration (5 Golden Questions Framework) */}
          <div className="lg:col-span-5">
            <div className="relative rounded-2xl p-5 bg-[#0F0F0F] border border-white/[0.08] shadow-2xl overflow-hidden">
              {/* Header inside card */}
              <div className="flex items-center justify-between pb-4 border-b border-white/[0.06]">
                <div className="flex items-center space-x-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-white/20" />
                  <div className="w-2.5 h-2.5 rounded-full bg-white/20" />
                  <div className="w-2.5 h-2.5 rounded-full bg-white/20" />
                  <span className="text-xs font-mono text-zinc-400 ml-2">
                    vg-advisor-engine // v3.8
                  </span>
                </div>
                <span className="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-mono font-medium bg-white/10 text-white border border-white/10">
                  <Award className="w-3 h-3 mr-1" />
                  Score {vgScore.overall}/100
                </span>
              </div>

              {/* Framework of 5 Questions */}
              <div className="mt-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-neutral-300 uppercase tracking-wider flex items-center">
                    <BrainCircuit className="w-3.5 h-3.5 text-indigo-400 mr-1.5" />
                    O Método VG: A IA que Orienta
                  </span>
                  <span className="text-[11px] text-neutral-400">Ação &gt; Métrica</span>
                </div>

                <div className="space-y-2 text-xs">
                  <div className="p-2.5 rounded-lg bg-neutral-950/70 border border-neutral-800/80 flex items-start space-x-2.5">
                    <div className="w-5 h-5 rounded bg-blue-500/10 text-blue-400 flex items-center justify-center font-bold text-[10px] shrink-0 mt-0.5">
                      1
                    </div>
                    <div>
                      <div className="font-semibold text-neutral-200">O que está acontecendo?</div>
                      <div className="text-neutral-400 text-[11px]">Mapeamento de buscas booleanas e algoritmos em tempo real.</div>
                    </div>
                  </div>

                  <div className="p-2.5 rounded-lg bg-neutral-950/70 border border-neutral-800/80 flex items-start space-x-2.5">
                    <div className="w-5 h-5 rounded bg-indigo-500/10 text-indigo-400 flex items-center justify-center font-bold text-[10px] shrink-0 mt-0.5">
                      2
                    </div>
                    <div>
                      <div className="font-semibold text-neutral-200">Por que isso é importante?</div>
                      <div className="text-neutral-400 text-[11px]">Contexto estratégico para não perder tempo com superficialidades.</div>
                    </div>
                  </div>

                  <div className="p-2.5 rounded-lg bg-neutral-950/70 border border-neutral-800/80 flex items-start space-x-2.5">
                    <div className="w-5 h-5 rounded bg-purple-500/10 text-purple-400 flex items-center justify-center font-bold text-[10px] shrink-0 mt-0.5">
                      3
                    </div>
                    <div>
                      <div className="font-semibold text-neutral-200">Como isso impacta meu perfil?</div>
                      <div className="text-neutral-400 text-[11px]">Conversão de visualizações anônimas em propostas de entrevistas.</div>
                    </div>
                  </div>

                  <div className="p-2.5 rounded-lg bg-emerald-950/30 border border-emerald-800/40 flex items-start space-x-2.5">
                    <div className="w-5 h-5 rounded bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold text-[10px] shrink-0 mt-0.5">
                      4
                    </div>
                    <div>
                      <div className="font-semibold text-emerald-300">O que devo fazer agora?</div>
                      <div className="text-neutral-300 text-[11px]">Tarefas objetivas de 10 a 25 min com templates prontos.</div>
                    </div>
                  </div>

                  <div className="p-2.5 rounded-lg bg-neutral-950/70 border border-neutral-800/80 flex items-start space-x-2.5">
                    <div className="w-5 h-5 rounded bg-amber-500/10 text-amber-400 flex items-center justify-center font-bold text-[10px] shrink-0 mt-0.5">
                      5
                    </div>
                    <div>
                      <div className="font-semibold text-neutral-200">Qual conteúdo posso criar sobre isso?</div>
                      <div className="text-neutral-400 text-[11px]">Ganchos virais e threads com código limpo e valor técnico.</div>
                    </div>
                  </div>
                </div>

                {/* Quick Advisor Direct Button */}
                <button
                  onClick={() => setActiveTab("chat")}
                  className="w-full mt-2 py-2.5 px-3 rounded-xl bg-neutral-800 hover:bg-neutral-750 text-neutral-200 hover:text-white text-xs font-semibold flex items-center justify-center space-x-2 border border-neutral-700 transition-colors"
                >
                  <Terminal className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Perguntar ao VG Advisor: "O que priorizar hoje?"</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
