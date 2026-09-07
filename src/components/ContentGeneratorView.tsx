import React, { useState, useEffect } from "react";
import { useApp } from "../context/AppContext";
import { PlatformType, ContentGenerationResult } from "../types";
import {
  PenTool,
  Sparkles,
  Linkedin,
  Twitter,
  Copy,
  Check,
  RefreshCw,
  Sliders,
  Target,
  Image as ImageIcon,
  MessageSquare,
  Repeat2,
  Heart,
  Share,
  Send,
  CheckCircle2,
  Lightbulb,
} from "lucide-react";
import confetti from "canvas-confetti";

export const ContentGeneratorView: React.FC = () => {
  const {
    userName,
    generateAiContent,
    selectedTrendForContent,
    setSelectedTrendForContent,
  } = useApp();

  const [platform, setPlatform] = useState<PlatformType>("linkedin");
  const [topic, setTopic] = useState("");
  const [formality, setFormality] = useState("Profissional e Moderno");
  const [goal, setGoal] = useState("Construir autoridade técnica e atrair recrutadores");
  const [targetAudience, setTargetAudience] = useState("Desenvolvedores de Software, Tech Leads e Recrutadores");
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedResult, setGeneratedResult] = useState<ContentGenerationResult | null>(null);
  const [copied, setCopied] = useState(false);

  // If a trend was selected from Opportunities, pre-fill topic
  useEffect(() => {
    if (selectedTrendForContent) {
      setTopic(`Tendência: ${selectedTrendForContent.title} - ${selectedTrendForContent.contentIdea}`);
      setSelectedTrendForContent(null);
    }
  }, [selectedTrendForContent, setSelectedTrendForContent]);

  const presetTopics = [
    "Refatoração de código com TypeScript e Clean Architecture",
    "Um bug complexo que resolvi em produção e o que aprendi",
    "Por que documentação no README é mais valiosa que 10 comentários soltos",
    "Build in Public: Lições da construção de um projeto fullstack com IA",
    "Como preparar seu perfil do GitHub para testes técnicos",
  ];

  const handleGenerate = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setIsGenerating(true);

    const result = await generateAiContent({
      platform,
      topic: topic || "Boas práticas de engenharia de software e posicionamento profissional",
      formality,
      goal,
      targetAudience,
    });

    if (result) {
      setGeneratedResult(result);
      try {
        confetti({
          particleCount: 45,
          spread: 60,
          origin: { y: 0.6 },
        });
      } catch {
        // ignore
      }
    }
    setIsGenerating(false);
  };

  const handleCopy = () => {
    if (!generatedResult) return;
    const textToCopy = `${generatedResult.fullText}\n\n${generatedResult.hashtags.join(" ")}`;
    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="py-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
      {/* Header */}
      <div>
        <div className="flex items-center space-x-2 text-xs font-semibold text-indigo-400 uppercase tracking-wider mb-1">
          <PenTool className="w-3.5 h-3.5" />
          <span>Inteligência Artificial Criativa</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
          Content Generator
        </h2>
        <p className="text-sm text-neutral-400 max-w-xl mt-1">
          Gere posts persuasivos e tecnicamente embasados para LinkedIn e X com ganchos virais, público-alvo e sugestão de mídia.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Form: Parameters */}
        <div className="lg:col-span-6 space-y-6">
          <form onSubmit={handleGenerate} className="p-6 rounded-2xl bg-neutral-900 border border-neutral-800 space-y-5 shadow-xl">
            {/* Platform Selector */}
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-neutral-400">
                Plataforma de Destino
              </label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setPlatform("linkedin")}
                  className={`py-3 px-4 rounded-xl border flex items-center justify-center space-x-2 text-xs font-bold transition-all cursor-pointer ${
                    platform === "linkedin"
                      ? "bg-blue-600 text-white border-blue-500 shadow-md shadow-blue-600/30"
                      : "bg-neutral-950 text-neutral-400 border-neutral-800 hover:text-white"
                  }`}
                >
                  <Linkedin className="w-4 h-4" />
                  <span>LinkedIn (Post Longo & Carrossel)</span>
                </button>

                <button
                  type="button"
                  onClick={() => setPlatform("x")}
                  className={`py-3 px-4 rounded-xl border flex items-center justify-center space-x-2 text-xs font-bold transition-all cursor-pointer ${
                    platform === "x"
                      ? "bg-sky-600 text-white border-sky-500 shadow-md shadow-sky-600/30"
                      : "bg-neutral-950 text-neutral-400 border-neutral-800 hover:text-white"
                  }`}
                >
                  <Twitter className="w-4 h-4" />
                  <span>X / Twitter (Thread Dinâmica)</span>
                </button>
              </div>
            </div>

            {/* Topic Input & Quick Chips */}
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-neutral-400 flex items-center justify-between">
                <span>Tema ou Assunto do Post</span>
                <span className="text-[10px] text-neutral-500 font-normal">Ex: Bug, Projeto, Stack</span>
              </label>
              <textarea
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="Ex: Refatoração de um componente React para TypeScript Strict, reduzindo re-renders..."
                rows={3}
                className="w-full p-3 text-xs bg-neutral-950 border border-neutral-800 rounded-xl text-white placeholder-neutral-500 focus:outline-none focus:border-indigo-500 transition-colors"
              />

              {/* Preset Chips */}
              <div className="space-y-1.5 pt-1">
                <span className="text-[11px] text-neutral-500 font-medium flex items-center">
                  <Lightbulb className="w-3 h-3 mr-1 text-amber-400" />
                  Sugestões Rápidas de Alto Engajamento:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {presetTopics.map((pt, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setTopic(pt)}
                      className="px-2.5 py-1 rounded-lg bg-neutral-950 border border-neutral-800 hover:border-neutral-700 text-[11px] text-neutral-400 hover:text-neutral-200 transition-colors"
                    >
                      {pt}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Formality, Goal & Audience */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold uppercase tracking-wider text-neutral-400">
                  Nível de Formalidade
                </label>
                <select
                  value={formality}
                  onChange={(e) => setFormality(e.target.value)}
                  className="w-full p-2.5 text-xs bg-neutral-950 border border-neutral-800 rounded-xl text-neutral-200 focus:outline-none focus:border-indigo-500"
                >
                  <option value="Profissional e Moderno">Profissional e Moderno</option>
                  <option value="Técnico e Direto">Técnico e Direto</option>
                  <option value="Inspirador e Storytelling">Inspirador & Storytelling</option>
                  <option value="Descontraído e Autêntico">Descontraído & Autêntico</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold uppercase tracking-wider text-neutral-400">
                  Objetivo Principal
                </label>
                <select
                  value={goal}
                  onChange={(e) => setGoal(e.target.value)}
                  className="w-full p-2.5 text-xs bg-neutral-950 border border-neutral-800 rounded-xl text-neutral-200 focus:outline-none focus:border-indigo-500"
                >
                  <option value="Construir autoridade técnica e atrair recrutadores">Atrair Recrutadores & Autoridade</option>
                  <option value="Gerar conexões e engajamento com pares">Networking com Desenvolvedores</option>
                  <option value="Demonstrar evolução de portfólio">Demonstrar Evolução de Projeto</option>
                  <option value="Compartilhar lição de código ou arquitetura">Compartilhar Tutorial/Dica</option>
                </select>
              </div>
            </div>

            {/* Target Audience */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold uppercase tracking-wider text-neutral-400">
                Público-Alvo
              </label>
              <input
                type="text"
                value={targetAudience}
                onChange={(e) => setTargetAudience(e.target.value)}
                className="w-full p-2.5 text-xs bg-neutral-950 border border-neutral-800 rounded-xl text-white focus:outline-none focus:border-indigo-500"
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isGenerating}
              className="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-indigo-600 via-blue-600 to-indigo-700 text-white font-bold text-xs tracking-wide transition-all shadow-lg shadow-indigo-600/30 hover:shadow-indigo-600/50 flex items-center justify-center space-x-2 disabled:opacity-50 cursor-pointer"
            >
              <Sparkles className={`w-4 h-4 ${isGenerating ? "animate-spin text-emerald-300" : ""}`} />
              <span>{isGenerating ? "Gerando Post com Inteligência Artificial..." : "Gerar Post Estratégico"}</span>
            </button>
          </form>
        </div>

        {/* Right Preview: Live Simulated Platform Card */}
        <div className="lg:col-span-6 space-y-6">
          <div className="p-6 rounded-2xl bg-neutral-900 border border-neutral-800 space-y-5 shadow-xl">
            <div className="flex items-center justify-between pb-4 border-b border-neutral-800">
              <div className="flex items-center space-x-2">
                <span className="text-xs font-bold uppercase tracking-wider text-neutral-300">
                  Prévia do Post ({platform === "linkedin" ? "LinkedIn" : "X / Twitter"})
                </span>
              </div>

              {generatedResult && (
                <button
                  onClick={handleCopy}
                  className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-neutral-800 hover:bg-neutral-700 text-white text-xs font-semibold transition-colors"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span className="text-emerald-400">Copiado!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copiar Post</span>
                    </>
                  )}
                </button>
              )}
            </div>

            {generatedResult ? (
              <div className="space-y-4">
                {/* Simulated Social Post Container */}
                <div className="p-5 rounded-2xl bg-neutral-950 border border-neutral-800 space-y-4 shadow-inner">
                  {/* Author Header */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-600 flex items-center justify-center text-sm font-bold text-white">
                        {userName.slice(0, 1).toUpperCase()}
                      </div>
                      <div>
                        <div className="flex items-center space-x-1.5">
                          <span className="text-sm font-bold text-white">{userName}</span>
                          <span className="text-[11px] text-neutral-500">• 1º</span>
                        </div>
                        <p className="text-[11px] text-neutral-400">
                          Desenvolvedor Full Stack | TypeScript, React & Node.js
                        </p>
                        <span className="text-[10px] text-neutral-500">Agora mesmo • 🌐</span>
                      </div>
                    </div>

                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                      {generatedResult.formality}
                    </span>
                  </div>

                  {/* Hook Highlight */}
                  <div className="p-2.5 rounded-lg bg-indigo-950/20 border border-indigo-900/30 text-xs text-indigo-300">
                    <span className="font-bold text-indigo-200">Gancho Inicial (Hook):</span>
                    <p className="mt-0.5 italic">"{generatedResult.hook}"</p>
                  </div>

                  {/* Post Full Text */}
                  <div className="text-xs text-neutral-200 whitespace-pre-line leading-relaxed font-sans">
                    {generatedResult.fullText}
                  </div>

                  {/* Hashtags */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {generatedResult.hashtags.map((tag, i) => (
                      <span key={i} className="text-xs font-semibold text-blue-400 hover:underline">
                        {tag.startsWith("#") ? tag : `#${tag}`}
                      </span>
                    ))}
                  </div>

                  {/* Suggested Image / Graphic Card */}
                  {generatedResult.imageSuggestion && (
                    <div className="p-3.5 rounded-xl bg-neutral-900/80 border border-neutral-800 flex items-start space-x-3 text-xs">
                      <div className="w-8 h-8 rounded-lg bg-neutral-800 flex items-center justify-center shrink-0 text-neutral-400">
                        <ImageIcon className="w-4 h-4 text-indigo-400" />
                      </div>
                      <div>
                        <span className="font-semibold text-neutral-300">Sugestão de Mídia / Imagem:</span>
                        <p className="text-[11px] text-neutral-400 mt-0.5">
                          {generatedResult.imageSuggestion}
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Interaction bar */}
                  <div className="pt-3 border-t border-neutral-800/80 flex items-center justify-around text-neutral-400 text-xs">
                    <span className="flex items-center space-x-1 hover:text-rose-400 cursor-pointer">
                      <Heart className="w-4 h-4" />
                      <span>Curtir</span>
                    </span>
                    <span className="flex items-center space-x-1 hover:text-blue-400 cursor-pointer">
                      <MessageSquare className="w-4 h-4" />
                      <span>Comentar</span>
                    </span>
                    <span className="flex items-center space-x-1 hover:text-emerald-400 cursor-pointer">
                      <Repeat2 className="w-4 h-4" />
                      <span>Compartilhar</span>
                    </span>
                    <span className="flex items-center space-x-1 hover:text-indigo-400 cursor-pointer">
                      <Send className="w-4 h-4" />
                      <span>Enviar</span>
                    </span>
                  </div>
                </div>

                {/* Metadata audit */}
                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div className="p-3 rounded-xl bg-neutral-950 border border-neutral-800">
                    <span className="text-[10px] uppercase font-bold text-neutral-400">Objetivo</span>
                    <p className="text-neutral-300 mt-0.5">{generatedResult.objective}</p>
                  </div>
                  <div className="p-3 rounded-xl bg-neutral-950 border border-neutral-800">
                    <span className="text-[10px] uppercase font-bold text-neutral-400">Público-Alvo</span>
                    <p className="text-neutral-300 mt-0.5">{generatedResult.targetAudience}</p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="py-16 text-center space-y-3">
                <div className="w-12 h-12 rounded-2xl bg-neutral-800 flex items-center justify-center mx-auto text-neutral-500">
                  <PenTool className="w-6 h-6" />
                </div>
                <div className="space-y-1">
                  <h4 className="text-sm font-bold text-neutral-300">Nenhum post gerado ainda</h4>
                  <p className="text-xs text-neutral-500 max-w-sm mx-auto">
                    Preencha o tema ao lado ou selecione uma das sugestões rápidas para a IA montar seu post estruturado.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleGenerate()}
                  className="px-4 py-2 rounded-xl bg-neutral-800 hover:bg-neutral-750 text-neutral-200 text-xs font-semibold inline-flex items-center space-x-1.5 transition-colors"
                >
                  <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
                  <span>Gerar post de exemplo</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
