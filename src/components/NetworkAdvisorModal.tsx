import React, { useState } from "react";
import { useApp } from "../context/AppContext";
import { PlatformType } from "../types";
import {
  X as CloseIcon,
  Sparkles,
  CheckCircle2,
  Copy,
  Check,
  TrendingUp,
  AlertTriangle,
  Key,
  Users,
  FileText,
  Linkedin,
  Twitter,
  Github,
  Award,
  ArrowRight,
  ExternalLink,
  ShieldCheck,
} from "lucide-react";

interface NetworkAdvisorModalProps {
  platform: PlatformType | null;
  onClose: () => void;
  onSelectContentTopic?: (topic: string) => void;
}

export const NetworkAdvisorModal: React.FC<NetworkAdvisorModalProps> = ({
  platform,
  onClose,
  onSelectContentTopic,
}) => {
  const { networks, setActiveTab, setSelectedTrendForContent } = useApp();
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  if (!platform) return null;

  const currentNetwork = networks.find((n) => n.id === platform);
  if (!currentNetwork) return null;

  const handleCopy = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const getPlatformHeader = () => {
    switch (platform) {
      case "linkedin":
        return {
          title: "LinkedIn Advisor",
          subtitle: "Avaliação Estratégica, Headline e Atração de Recrutadores",
          icon: <Linkedin className="w-6 h-6 text-blue-400" />,
          accent: "from-blue-600 to-indigo-600",
        };
      case "x":
        return {
          title: "X Advisor",
          subtitle: "Tendências em Alta, Networking Técnico e Ideias de Threads",
          icon: <Twitter className="w-6 h-6 text-sky-400" />,
          accent: "from-sky-600 to-blue-600",
        };
      case "github":
        return {
          title: "GitHub Advisor",
          subtitle: "Qualidade dos READMEs, Organização de Portfólio e Prova de Código",
          icon: <Github className="w-6 h-6 text-purple-400" />,
          accent: "from-purple-600 to-indigo-600",
        };
    }
  };

  const info = getPlatformHeader();

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-neutral-950/80 backdrop-blur-sm overflow-y-auto">
      <div className="relative w-full max-w-3xl rounded-2xl bg-neutral-900 border border-neutral-800 shadow-2xl overflow-hidden my-8">
        {/* Modal Header */}
        <div className="flex items-center justify-between p-6 border-b border-neutral-800 bg-neutral-950/50">
          <div className="flex items-center space-x-3">
            <div className="w-11 h-11 rounded-xl bg-neutral-800 flex items-center justify-center border border-neutral-700">
              {info.icon}
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h3 className="text-xl font-bold text-white tracking-tight">
                  {info.title}
                </h3>
                <span className="px-2 py-0.5 rounded text-xs font-bold bg-neutral-800 text-neutral-300 border border-neutral-700">
                  Score: {currentNetwork.qualityScore}/100
                </span>
              </div>
              <p className="text-xs text-neutral-400">{info.subtitle}</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-lg text-neutral-400 hover:text-white hover:bg-neutral-800 transition-colors"
          >
            <CloseIcon className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-6 max-h-[75vh] overflow-y-auto text-neutral-200 text-sm">
          {/* Diagnostic Overview Banner */}
          <div className="p-4 rounded-xl bg-neutral-950 border border-neutral-800 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-neutral-400 uppercase tracking-wider flex items-center">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 mr-1.5" />
                Diagnóstico Executivo do VG Advisor
              </span>
              <span className="text-xs text-emerald-400 font-semibold">
                Status: {currentNetwork.status}
              </span>
            </div>
            <p className="text-xs text-neutral-300 leading-relaxed">
              {platform === "linkedin"
                ? "Seu perfil possui alta relevância inicial. O fator decisivo para conversão de visualizações em abordagens é alinhar a headline com cargos reais e listar projetos com resultados mensuráveis no 'Em Destaque'."
                : platform === "x"
                ? "O X é a plataforma onde conexões informais com fundadores acontecem mais rápido. Sua bio deve deixar claro o nicho e você deve interagir publicando raciocínios técnicos concisos."
                : "Seu GitHub possui boa constância. Para posições pleno ou sênior, a documentação com GIFs e decisões de arquitetura no README dos 3 repositórios fixados é o diferencial definitivo."}
            </p>
          </div>

          {/* Platform Specific Breakdown */}
          {platform === "linkedin" && (
            <div className="space-y-6">
              {/* Headline Suggestions */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-blue-400 flex items-center">
                    <Sparkles className="w-3.5 h-3.5 mr-1" />
                    Sugestões de Headline para Alto Impacto (SEO & Recrutadores)
                  </h4>
                </div>

                <div className="space-y-2">
                  {[
                    "Desenvolvedor Full Stack | React, TypeScript, Node.js & Cloud | Criando produtos escaláveis de alta performance",
                    "Engenheiro de Software | Frontend Moderno (Next.js) & APIs REST | Foco em UX, Clean Code e Arquitetura",
                    "Software Engineer | Especialista TypeScript & Integração com IA | Construindo soluções com foco em negócio",
                  ].map((headline, idx) => (
                    <div
                      key={idx}
                      className="p-3 rounded-xl bg-neutral-950/70 border border-neutral-800 flex items-center justify-between gap-3 text-xs"
                    >
                      <span className="text-neutral-300 font-medium">{headline}</span>
                      <button
                        onClick={() => handleCopy(headline, `hl-${idx}`)}
                        className="px-2.5 py-1.5 rounded-lg bg-neutral-800 hover:bg-neutral-700 text-neutral-200 text-[11px] font-semibold flex items-center space-x-1 shrink-0 transition-colors"
                      >
                        {copiedKey === `hl-${idx}` ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-400" />
                            <span className="text-emerald-400">Copiado</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>Copiar</span>
                          </>
                        )}
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Summary Suggestion */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-blue-400 flex items-center">
                    <FileText className="w-3.5 h-3.5 mr-1" />
                    Sugestão de Resumo Profissional ("Sobre")
                  </h4>
                  <button
                    onClick={() =>
                      handleCopy(
                        currentNetwork.summary ||
                          "Engenheiro de Software com foco em aplicações web modernas...",
                        "summary"
                      )
                    }
                    className="text-xs text-indigo-400 hover:text-indigo-300 font-medium flex items-center space-x-1"
                  >
                    {copiedKey === "summary" ? (
                      <span className="text-emerald-400">Copiado com sucesso!</span>
                    ) : (
                      <>
                        <Copy className="w-3 h-3" />
                        <span>Copiar Resumo</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="p-4 rounded-xl bg-neutral-950/70 border border-neutral-800 text-xs text-neutral-300 leading-relaxed whitespace-pre-line font-mono">
                  {currentNetwork.summary}
                </div>
              </div>

              {/* Keywords & Recruiter Potential */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-neutral-950/70 border border-neutral-800 space-y-2">
                  <div className="text-xs font-bold uppercase tracking-wider text-neutral-400 flex items-center">
                    <Key className="w-3.5 h-3.5 mr-1 text-amber-400" />
                    Palavras-Chave de Busca Recruiter
                  </div>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {(currentNetwork.keywords || []).map((kw, i) => (
                      <span
                        key={i}
                        className="px-2 py-0.5 rounded bg-neutral-800 text-[11px] text-neutral-300 border border-neutral-700 font-medium"
                      >
                        {kw}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-neutral-950/70 border border-neutral-800 space-y-2">
                  <div className="text-xs font-bold uppercase tracking-wider text-neutral-400 flex items-center">
                    <Users className="w-3.5 h-3.5 mr-1 text-emerald-400" />
                    Potencial Estimado para Recrutadores
                  </div>
                  <p className="text-xs text-neutral-300">
                    {currentNetwork.recruiterPotential}
                  </p>
                  <p className="text-[11px] text-neutral-400">
                    Baseado em densidade de termos técnicos e completude das seções.
                  </p>
                </div>
              </div>
            </div>
          )}

          {platform === "x" && (
            <div className="space-y-6">
              {/* Trends & Trending Topics */}
              <div className="space-y-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-sky-400 flex items-center">
                  <TrendingUp className="w-3.5 h-3.5 mr-1" />
                  Assuntos em Alta na Comunidade Tech (X)
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {[
                    { tag: "#BuildInPublic", desc: "Criadores compartilhando métricas e lições de código" },
                    { tag: "#TypeScript", desc: "Debates sobre type safety vs velocidade de prototipação" },
                    { tag: "#FullStackDev", desc: "Arquiteturas com Next.js, Cloudflare e Edge computing" },
                    { tag: "#AIagents", desc: "Engenheiros implementando automações com LLMs" },
                  ].map((topic, i) => (
                    <div
                      key={i}
                      className="p-3 rounded-xl bg-neutral-950/70 border border-neutral-800 flex flex-col justify-between"
                    >
                      <div>
                        <span className="font-bold text-sky-400 text-xs font-mono">{topic.tag}</span>
                        <p className="text-[11px] text-neutral-400 mt-1">{topic.desc}</p>
                      </div>
                      <button
                        onClick={() => {
                          onClose();
                          setActiveTab("content-generator");
                        }}
                        className="mt-2 text-[11px] text-indigo-400 hover:text-indigo-300 font-semibold flex items-center space-x-1 self-start"
                      >
                        <span>Criar post sobre isso</span>
                        <ArrowRight className="w-3 h-3" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Suggestions for Participation */}
              <div className="p-4 rounded-xl bg-neutral-950/70 border border-neutral-800 space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-300">
                  Sugestões de Participação e Networking
                </h4>
                <ul className="text-xs text-neutral-300 space-y-2">
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>
                      <strong>Comente agregando código ou soluções:</strong> Quando alguém postar uma dúvida sobre TypeScript ou arquitetura, responda com um exemplo prático.
                    </span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>
                      <strong>Compartilhe pequenos bugs do dia a dia:</strong> "Passei 2 horas procurando um erro que era apenas um type guard incorreto. Aqui está a lição..."
                    </span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>
                      <strong>Evite polarizações vazias:</strong> O mercado valoriza pragmatismo técnico e respeito às ferramentas alheias.
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          )}

          {platform === "github" && (
            <div className="space-y-6">
              {/* README Quality Checklist */}
              <div className="p-4 rounded-xl bg-neutral-950/70 border border-neutral-800 space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-purple-400 flex items-center">
                  <FileText className="w-3.5 h-3.5 mr-1" />
                  Padrão Ouro de README para Recrutadores & Tech Leads
                </h4>
                <div className="space-y-2 text-xs text-neutral-300">
                  <div className="p-2.5 rounded-lg bg-neutral-900 border border-neutral-800 flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                      <span>Demonstração Visual (GIF animado de 10s ou vídeo de deploy)</span>
                    </div>
                    <span className="text-[10px] font-bold text-rose-400">Indispensável</span>
                  </div>
                  <div className="p-2.5 rounded-lg bg-neutral-900 border border-neutral-800 flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                      <span>Decisões Técnicas & Justificativa da Stack</span>
                    </div>
                    <span className="text-[10px] font-bold text-amber-400">Alto Impacto</span>
                  </div>
                  <div className="p-2.5 rounded-lg bg-neutral-900 border border-neutral-800 flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                      <span>Instruções de Instalação e Testes (Docker ou npm run dev)</span>
                    </div>
                    <span className="text-[10px] font-bold text-emerald-400">Padrão</span>
                  </div>
                </div>
              </div>

              {/* Recommended Technologies for Portfolio */}
              <div className="p-4 rounded-xl bg-neutral-950/70 border border-neutral-800 space-y-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-400">
                  Tecnologias Recomendadas para Novos Repositórios
                </h4>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1 text-xs">
                  <div className="p-2 rounded-lg bg-neutral-900 border border-neutral-800 font-medium text-neutral-200 text-center">
                    TypeScript Strict
                  </div>
                  <div className="p-2 rounded-lg bg-neutral-900 border border-neutral-800 font-medium text-neutral-200 text-center">
                    Tailwind CSS v4
                  </div>
                  <div className="p-2 rounded-lg bg-neutral-900 border border-neutral-800 font-medium text-neutral-200 text-center">
                    Node.js & Express
                  </div>
                  <div className="p-2 rounded-lg bg-neutral-900 border border-neutral-800 font-medium text-neutral-200 text-center">
                    Gemini AI Integration
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Action Footer */}
          <div className="pt-4 border-t border-neutral-800 flex flex-col sm:flex-row items-center justify-between gap-3">
            <a
              href={currentNetwork.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-neutral-400 hover:text-white flex items-center space-x-1.5"
            >
              <span>Abrir {currentNetwork.name} em nova aba</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>

            <button
              onClick={() => {
                onClose();
                setActiveTab("action-plan");
              }}
              className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs transition-colors flex items-center justify-center space-x-1.5"
            >
              <span>Ver Plano de Ação Associado</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
