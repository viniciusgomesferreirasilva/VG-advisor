import React from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  X,
  BookOpen,
  Keyboard,
  HelpCircle,
  ShieldCheck,
  Zap,
  ExternalLink,
  MessageSquare,
  Sparkles,
} from "lucide-react";

interface HelpModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const HelpModal: React.FC<HelpModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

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
                <HelpCircle className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-white tracking-tight">
                  Central de Ajuda & Documentação
                </h3>
                <p className="text-[12px] text-zinc-400">
                  Guia de uso, atalhos de teclado e princípios do VG Social Advisor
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

          {/* Content */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {/* Core Principle Banner */}
            <div className="p-4 bg-[#141414] border border-white/8 rounded-xl space-y-2">
              <div className="flex items-center space-x-2">
                <Sparkles className="w-4 h-4 text-white" />
                <span className="text-xs font-semibold text-white uppercase tracking-wider">
                  Diretriz Central do Sistema
                </span>
              </div>
              <p className="text-sm text-zinc-200 font-medium">
                &ldquo;O que devo fazer hoje para me aproximar da minha próxima oportunidade profissional?&rdquo;
              </p>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Toda análise, pontuação e recomendação visa gerar resultados práticos tangíveis: convites de recrutadores, autoridade na comunidade técnica e validação imediata do seu código.
              </p>
            </div>

            {/* Keyboard Shortcuts */}
            <div className="space-y-3">
              <div className="flex items-center space-x-2 text-xs font-semibold text-white uppercase tracking-wider">
                <Keyboard className="w-3.5 h-3.5 text-zinc-400" />
                <span>Atalhos de Teclado</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                <div className="p-3 bg-[#141414] border border-white/6 rounded-xl flex items-center justify-between">
                  <span className="text-zinc-300">Recolher / Expandir Sidebar</span>
                  <kbd className="px-2 py-1 bg-black/60 border border-white/10 rounded font-mono text-[11px] text-white">
                    ⌘ + B / Ctrl + B
                  </kbd>
                </div>
                <div className="p-3 bg-[#141414] border border-white/6 rounded-xl flex items-center justify-between">
                  <span className="text-zinc-300">Fechar Janelas & Modais</span>
                  <kbd className="px-2 py-1 bg-black/60 border border-white/10 rounded font-mono text-[11px] text-white">
                    ESC
                  </kbd>
                </div>
              </div>
            </div>

            {/* Feature Guide */}
            <div className="space-y-3">
              <div className="flex items-center space-x-2 text-xs font-semibold text-white uppercase tracking-wider">
                <BookOpen className="w-3.5 h-3.5 text-zinc-400" />
                <span>Módulos Principais</span>
              </div>
              <div className="space-y-2.5 text-xs text-zinc-300">
                <div className="p-3.5 bg-[#141414] border border-white/6 rounded-xl space-y-1">
                  <span className="font-semibold text-white block">1. VG Score (0 a 100)</span>
                  <p className="text-[12px] text-zinc-400">
                    Métrica algorítmica proprietária que pondera 6 dimensões da sua presença: Perfil, Portfólio, Consistência, Networking, Conteúdo e Visibilidade.
                  </p>
                </div>

                <div className="p-3.5 bg-[#141414] border border-white/6 rounded-xl space-y-1">
                  <span className="font-semibold text-white block">2. Plano de Ação em 24h-48h</span>
                  <p className="text-[12px] text-zinc-400">
                    Tarefas cirúrgicas de menos de 15 minutos com roteiros prontos para cópia para elevar seu alcance sem perder tempo.
                  </p>
                </div>

                <div className="p-3.5 bg-[#141414] border border-white/6 rounded-xl space-y-1">
                  <span className="font-semibold text-white block">3. Gerador de Conteúdo com IA</span>
                  <p className="text-[12px] text-zinc-400">
                    Crie postagens técnicas estruturadas para LinkedIn e 𝕏 com ganchos atrativos, tom profissional e hashtags estratégicas.
                  </p>
                </div>

                <div className="p-3.5 bg-[#141414] border border-white/6 rounded-xl space-y-1">
                  <span className="font-semibold text-white block">4. VG Advisor (Mentor Conversacional)</span>
                  <p className="text-[12px] text-zinc-400">
                    Converse diretamente com o estrategista digital treinado para orientar sua evolução na carreira de tecnologia.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="flex items-center justify-between px-6 py-4 border-t border-white/6 bg-[#141414]">
            <span className="text-[11px] text-zinc-500">
              Versão 2.4.0 &bull; Build Enterprise
            </span>
            <button
              onClick={onClose}
              className="px-4 py-2 text-xs font-semibold bg-white text-black hover:bg-zinc-200 rounded-lg transition-colors cursor-pointer"
            >
              Entendido
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
