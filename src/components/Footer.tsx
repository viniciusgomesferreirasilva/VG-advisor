import React from "react";
import { SocialLinks } from "./SocialLinks";
import { defaultSocialLinks } from "../config/socialLinks";
import {
  ShieldCheck,
  Globe,
  ExternalLink,
} from "lucide-react";

export const Footer: React.FC = () => {
  return (
    <footer className="mt-16 border-t border-white/[0.06] bg-[#000000] text-[#71717A] text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
        {/* Dedicated Social Connection Experience */}
        <SocialLinks />

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pt-2 border-t border-white/[0.04]">
          {/* Brand Col */}
          <div className="md:col-span-5 space-y-3">
            <div className="flex items-center space-x-2.5">
              <div className="w-6 h-6 rounded-md bg-[#111111] border border-white/10 flex items-center justify-center font-bold text-white text-xs">
                VG
              </div>
              <span className="font-semibold text-sm text-white tracking-tight">
                VG Social Advisor
              </span>
            </div>
            <p className="text-[#A1A1AA] text-xs leading-relaxed max-w-sm">
              Plataforma Inteligente de Crescimento Profissional e Marca Pessoal. Transformando dados públicos e tendências técnicas em planos de ação de alto impacto para sua carreira.
            </p>
            <div className="flex items-center space-x-2 text-[11px] text-[#71717A] font-mono pt-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400/80" />
              <span>Perfis sociais oficiais sincronizados</span>
            </div>
          </div>

          {/* Core Philosophy & Method */}
          <div className="md:col-span-3 space-y-2">
            <h4 className="text-white font-medium text-xs uppercase tracking-wider">
              Pilares do Sistema
            </h4>
            <ul className="space-y-1.5 text-[#A1A1AA]">
              <li className="hover:text-white transition-colors">LinkedIn: SEO & Recrutadores</li>
              <li className="hover:text-white transition-colors">X: Tendências & Autoridade</li>
              <li className="hover:text-white transition-colors">GitHub: Portfólio & Prova de Código</li>
              <li className="hover:text-white transition-colors">VG Score: Métrica de Evolução Real</li>
              <li className="hover:text-white transition-colors">Roadmap: 4 Fases Estruturadas</li>
            </ul>
          </div>

          {/* Privacy & LGPD */}
          <div className="md:col-span-4 space-y-2">
            <div className="flex items-center space-x-1.5 text-white font-medium text-xs uppercase tracking-wider">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span>Privacidade & LGPD</span>
            </div>
            <p className="text-[#A1A1AA] text-xs leading-relaxed bg-[#111111] p-3 rounded-xl border border-white/[0.06]">
              Não armazenamos senhas e não temos acesso a credenciais confidenciais. As análises são conduzidas estritamente sobre informações públicas e boas práticas abertas de mercado.
            </p>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-6 border-t border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-[#71717A]">
          <div className="flex items-center space-x-1">
            <span>© {new Date().getFullYear()} VG Social Advisor. Todos os direitos reservados.</span>
          </div>

          <div className="flex items-center space-x-4">
            <span className="inline-flex items-center text-zinc-300">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse mr-1.5" />
              Gemini 3.8 Flash AI Engine Ativa
            </span>
            <span className="text-[#71717A]">Ambiente Seguro</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
