import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useApp } from "../context/AppContext";
import {
  X,
  User,
  Sliders,
  Sparkles,
  ShieldCheck,
  Check,
  Globe,
  Bell,
  HardDrive,
  Key,
  Laptop,
} from "lucide-react";

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialTab?: "general" | "profile" | "ai" | "privacy";
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  isOpen,
  onClose,
  initialTab = "general",
}) => {
  const { userName, setUserName, vgScore } = useApp();
  const [activeTab, setActiveTab] = useState<"general" | "profile" | "ai" | "privacy">(initialTab);
  
  const [nameInput, setNameInput] = useState(userName);
  const [roleInput, setRoleInput] = useState("Software Engineer / Tech Lead");
  const [targetGoal, setTargetGoal] = useState("Transição para vaga internacional em Dólar/Euro");
  const [advisorTone, setAdvisorTone] = useState<"direct" | "detailed">("direct");
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [saveSuccess, setSaveSuccess] = useState(false);

  if (!isOpen) return null;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (nameInput.trim()) {
      setUserName(nameInput.trim());
    }
    setSaveSuccess(true);
    setTimeout(() => {
      setSaveSuccess(false);
      onClose();
    }, 800);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/80 backdrop-blur-md"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 8 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 8 }}
          transition={{ duration: 0.2, ease: "easeOut" }}
          className="relative w-full max-w-2xl bg-[#0F0F0F] border border-white/10 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
        >
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-white/6 bg-[#141414]">
            <div className="flex items-center space-x-2.5">
              <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-white">
                <Sliders className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-white tracking-tight">
                  Configurações do Sistema
                </h3>
                <p className="text-[12px] text-zinc-400">
                  Gerencie suas preferências de estrategista, perfil e IA
                </p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-lg flex items-center justify-center text-zinc-400 hover:text-white hover:bg-white/5 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Tab Navigation */}
          <div className="flex border-b border-white/6 px-6 bg-[#0A0A0A] overflow-x-auto scrollbar-none">
            <button
              onClick={() => setActiveTab("general")}
              className={`py-3 px-3.5 text-xs font-medium border-b-2 transition-colors flex items-center space-x-2 whitespace-nowrap cursor-pointer ${
                activeTab === "general"
                  ? "border-white text-white"
                  : "border-transparent text-zinc-400 hover:text-zinc-200"
              }`}
            >
              <User className="w-3.5 h-3.5" />
              <span>Geral & Conta</span>
            </button>
            <button
              onClick={() => setActiveTab("profile")}
              className={`py-3 px-3.5 text-xs font-medium border-b-2 transition-colors flex items-center space-x-2 whitespace-nowrap cursor-pointer ${
                activeTab === "profile"
                  ? "border-white text-white"
                  : "border-transparent text-zinc-400 hover:text-zinc-200"
              }`}
            >
              <Globe className="w-3.5 h-3.5" />
              <span>Canais & Presença</span>
            </button>
            <button
              onClick={() => setActiveTab("ai")}
              className={`py-3 px-3.5 text-xs font-medium border-b-2 transition-colors flex items-center space-x-2 whitespace-nowrap cursor-pointer ${
                activeTab === "ai"
                  ? "border-white text-white"
                  : "border-transparent text-zinc-400 hover:text-zinc-200"
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Motor do VG Advisor</span>
            </button>
            <button
              onClick={() => setActiveTab("privacy")}
              className={`py-3 px-3.5 text-xs font-medium border-b-2 transition-colors flex items-center space-x-2 whitespace-nowrap cursor-pointer ${
                activeTab === "privacy"
                  ? "border-white text-white"
                  : "border-transparent text-zinc-400 hover:text-zinc-200"
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Privacidade & LGPD</span>
            </button>
          </div>

          {/* Content Area */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {activeTab === "general" && (
              <form onSubmit={handleSave} className="space-y-5">
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-zinc-300">
                    Nome Completo ou Nome Profissional
                  </label>
                  <input
                    type="text"
                    value={nameInput}
                    onChange={(e) => setNameInput(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-[#141414] border border-white/10 rounded-xl text-sm text-white focus:outline-none focus:border-white/30 transition-colors"
                    placeholder="Seu nome"
                  />
                  <p className="text-[11px] text-zinc-500">
                    Utilizado para personalizar seus diagnósticos, roteiros e geração de conteúdo.
                  </p>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-zinc-300">
                    Título Profissional Atual
                  </label>
                  <input
                    type="text"
                    value={roleInput}
                    onChange={(e) => setRoleInput(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-[#141414] border border-white/10 rounded-xl text-sm text-white focus:outline-none focus:border-white/30 transition-colors"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-zinc-300">
                    Principal Objetivo de Carreira (Próximos 12 meses)
                  </label>
                  <input
                    type="text"
                    value={targetGoal}
                    onChange={(e) => setTargetGoal(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-[#141414] border border-white/10 rounded-xl text-sm text-white focus:outline-none focus:border-white/30 transition-colors"
                  />
                </div>

                <div className="p-4 bg-[#141414] border border-white/6 rounded-xl flex items-center justify-between">
                  <div className="space-y-0.5">
                    <span className="text-xs font-medium text-white block">
                      Notificações de Oportunidades Diárias
                    </span>
                    <span className="text-[11px] text-zinc-400">
                      Alertar quando tópicos técnicos de alta visibilidade estiverem em alta
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setNotificationsEnabled(!notificationsEnabled)}
                    className={`w-11 h-6 rounded-full transition-colors relative cursor-pointer ${
                      notificationsEnabled ? "bg-white" : "bg-white/10"
                    }`}
                  >
                    <div
                      className={`w-4 h-4 rounded-full bg-black absolute top-1 transition-transform ${
                        notificationsEnabled ? "left-6" : "left-1"
                      }`}
                    />
                  </button>
                </div>
              </form>
            )}

            {activeTab === "profile" && (
              <div className="space-y-4">
                <div className="p-4 bg-[#141414] border border-white/6 rounded-xl space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-zinc-300 text-xs font-bold">
                        in
                      </div>
                      <div>
                        <span className="text-xs font-semibold text-white block">LinkedIn</span>
                        <span className="text-[11px] text-zinc-400">Status: Conectado para auditoria pública</span>
                      </div>
                    </div>
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                      Ativo
                    </span>
                  </div>
                  <div className="text-[11px] text-zinc-400 bg-black/40 p-2.5 rounded-lg border border-white/5 flex items-center justify-between">
                    <span>Foco atual: Otimização de Headline & Resumo para Recrutadores</span>
                    <span className="text-white font-mono">Score 85</span>
                  </div>
                </div>

                <div className="p-4 bg-[#141414] border border-white/6 rounded-xl space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-zinc-300 text-xs font-bold">
                        𝕏
                      </div>
                      <div>
                        <span className="text-xs font-semibold text-white block">X (Twitter)</span>
                        <span className="text-[11px] text-zinc-400">Status: Conectado para radar de tendências</span>
                      </div>
                    </div>
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                      Ativo
                    </span>
                  </div>
                  <div className="text-[11px] text-zinc-400 bg-black/40 p-2.5 rounded-lg border border-white/5 flex items-center justify-between">
                    <span>Foco atual: Participação em discussões técnicas e #BuildInPublic</span>
                    <span className="text-white font-mono">Score 70</span>
                  </div>
                </div>

                <div className="p-4 bg-[#141414] border border-white/6 rounded-xl space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-zinc-300 text-xs font-bold">
                        GH
                      </div>
                      <div>
                        <span className="text-xs font-semibold text-white block">GitHub</span>
                        <span className="text-[11px] text-zinc-400">Status: Conectado para análise de portfólio</span>
                      </div>
                    </div>
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                      Ativo
                    </span>
                  </div>
                  <div className="text-[11px] text-zinc-400 bg-black/40 p-2.5 rounded-lg border border-white/5 flex items-center justify-between">
                    <span>Foco atual: README de perfil e curadoria de repositórios fixados</span>
                    <span className="text-white font-mono">Score 78</span>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "ai" && (
              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-xs font-medium text-zinc-300">
                    Estilo de Resposta do VG Advisor
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    <div
                      onClick={() => setAdvisorTone("direct")}
                      className={`p-3.5 rounded-xl border cursor-pointer transition-all ${
                        advisorTone === "direct"
                          ? "bg-white/10 border-white text-white"
                          : "bg-[#141414] border-white/6 text-zinc-400 hover:text-white"
                      }`}
                    >
                      <span className="text-xs font-bold block mb-1">Direto & Estratégico</span>
                      <p className="text-[11px] text-zinc-400 leading-relaxed">
                        Focado em decisões de alto impacto, sem rodeios, com planos práticos imediatos.
                      </p>
                    </div>
                    <div
                      onClick={() => setAdvisorTone("detailed")}
                      className={`p-3.5 rounded-xl border cursor-pointer transition-all ${
                        advisorTone === "detailed"
                          ? "bg-white/10 border-white text-white"
                          : "bg-[#141414] border-white/6 text-zinc-400 hover:text-white"
                      }`}
                    >
                      <span className="text-xs font-bold block mb-1">Didático & Analítico</span>
                      <p className="text-[11px] text-zinc-400 leading-relaxed">
                        Explica os porquês por trás de cada recomendação com exemplos aprofundados.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-[#141414] border border-white/6 rounded-xl space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-white">Modelo Fundacional</span>
                    <span className="text-xs font-mono text-zinc-300">Gemini 3.8 Flash (Server-Side)</span>
                  </div>
                  <p className="text-[11px] text-zinc-400">
                    As chamadas à API são executadas estritamente no backend seguro com isolamento de credenciais.
                  </p>
                </div>
              </div>
            )}

            {activeTab === "privacy" && (
              <div className="space-y-4 text-xs text-zinc-300">
                <div className="p-4 bg-[#141414] border border-white/6 rounded-xl space-y-3">
                  <div className="flex items-center space-x-2 text-white font-semibold">
                    <ShieldCheck className="w-4 h-4 text-emerald-400" />
                    <span>Conformidade Estrita com LGPD</span>
                  </div>
                  <p className="text-zinc-400 text-xs leading-relaxed">
                    O VG Social Advisor não solicita nem armazena senhas, tokens privados de acesso nem dados financeiros. As análises baseiam-se unicamente em padrões públicos de mercado e parâmetros fornecidos por você.
                  </p>
                </div>

                <div className="p-4 bg-[#141414] border border-white/6 rounded-xl space-y-2">
                  <span className="text-xs font-semibold text-white block">Armazenamento Local</span>
                  <p className="text-zinc-400 text-[11px] leading-relaxed">
                    Suas preferências de interface, como recolhimento da sidebar e metas marcadas, permanecem gravadas localmente no seu navegador para total controle da sua experiência.
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Footer actions */}
          <div className="flex items-center justify-between px-6 py-4 border-t border-white/6 bg-[#141414]">
            <span className="text-[11px] text-zinc-500">
              VG Score atual: <strong className="text-white">{vgScore.overall} pts</strong>
            </span>
            <div className="flex items-center space-x-2.5">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-xs font-medium text-zinc-400 hover:text-white rounded-lg transition-colors cursor-pointer"
              >
                Cancelar
              </button>
              <button
                type="button"
                onClick={handleSave}
                className="flex items-center space-x-1.5 px-4 py-2 text-xs font-semibold bg-white text-black hover:bg-zinc-200 rounded-lg transition-colors cursor-pointer"
              >
                {saveSuccess ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-black" />
                    <span>Salvo</span>
                  </>
                ) : (
                  <span>Salvar Alterações</span>
                )}
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
