import React from "react";
import { OFFICIAL_SOCIAL_LINKS, SocialLinkItem } from "../config/socialLinks";
import {
  Linkedin,
  Twitter,
  Github,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";

interface SocialLinksProps {
  /**
   * Layout display mode:
   * - 'full': Complete experience with section title, description and 3 rich interactive cards.
   * - 'compact': Minimalist inline-card strip for tighter placements.
   */
  variant?: "full" | "compact";
  className?: string;
}

export const SocialLinks: React.FC<SocialLinksProps> = ({
  variant = "full",
  className = "",
}) => {
  const getSocialIcon = (id: string) => {
    switch (id) {
      case "linkedin":
        return <Linkedin className="w-4 h-4 text-[#E4E4E7] group-hover:text-white transition-colors" />;
      case "x":
        return <Twitter className="w-4 h-4 text-[#E4E4E7] group-hover:text-white transition-colors" />;
      case "github":
        return <Github className="w-4 h-4 text-[#E4E4E7] group-hover:text-white transition-colors" />;
      default:
        return <ArrowUpRight className="w-4 h-4 text-[#E4E4E7] group-hover:text-white transition-colors" />;
    }
  };

  if (variant === "compact") {
    return (
      <div className={`grid grid-cols-1 sm:grid-cols-3 gap-2.5 ${className}`}>
        {OFFICIAL_SOCIAL_LINKS.map((item: SocialLinkItem) => (
          <a
            key={item.id}
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={item.ariaLabel}
            className="group relative flex items-center justify-between p-3 rounded-xl bg-[#0D0D0D] border border-white/[0.08] hover:border-white/25 hover:bg-[#141414] transition-all duration-200 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white focus-visible:border-white/40 cursor-pointer"
          >
            <div className="flex items-center space-x-2.5 min-w-0">
              <div className="w-7 h-7 rounded-lg bg-[#18181B] border border-white/[0.06] flex items-center justify-center shrink-0 group-hover:border-white/20 transition-colors">
                {getSocialIcon(item.id)}
              </div>
              <div className="truncate">
                <span className="block text-xs font-semibold text-white tracking-tight truncate">
                  {item.name}
                </span>
                <span className="block text-[11px] font-mono text-[#71717A] group-hover:text-[#A1A1AA] truncate transition-colors">
                  {item.username}
                </span>
              </div>
            </div>
            <ArrowUpRight className="w-3.5 h-3.5 text-[#71717A] group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0 ml-2" />
          </a>
        ))}
      </div>
    );
  }

  return (
    <section
      aria-labelledby="social-presence-heading"
      className={`relative rounded-2xl bg-[#0A0A0A] border border-white/[0.08] p-5 sm:p-6 lg:p-7 overflow-hidden ${className}`}
    >
      {/* Subtle top light gradient line for refined contrast */}
      <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-white/15 to-transparent pointer-events-none" />

      {/* Header with Title & Context */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-6 border-b border-white/[0.06]">
        <div className="space-y-1">
          <div className="inline-flex items-center space-x-1.5 text-[11px] font-mono uppercase tracking-wider text-[#A1A1AA]">
            <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
            <span>Minha Presença Digital</span>
          </div>
          <h3
            id="social-presence-heading"
            className="text-lg sm:text-xl font-semibold text-white tracking-tight"
          >
            Canais Oficiais & Conexão Profissional
          </h3>
          <p className="text-xs text-[#71717A] max-w-xl leading-relaxed">
            Perfis oficiais, projetos em código aberto e publicações de Vinícius Gomes. Conecte-se e acompanhe o trabalho em tempo real.
          </p>
        </div>

        <div className="hidden md:flex items-center space-x-2 text-[11px] text-[#71717A] font-mono">
          <span className="px-2 py-0.5 rounded bg-white/[0.04] border border-white/[0.06]">
            3 Plataformas Ativas
          </span>
        </div>
      </div>

      {/* Interactive Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 pt-6">
        {OFFICIAL_SOCIAL_LINKS.map((item: SocialLinkItem) => (
          <a
            key={item.id}
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={item.ariaLabel}
            className="group relative flex flex-col justify-between p-4 sm:p-4.5 rounded-xl bg-[#0E0E0E] border border-white/[0.08] hover:border-white/25 hover:bg-[#141414] transition-all duration-200 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white focus-visible:border-white/40 cursor-pointer"
          >
            {/* Top row: Icon, Category & Arrow */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2.5">
                  <div className="w-8 h-8 rounded-lg bg-[#18181B] border border-white/[0.08] group-hover:border-white/20 flex items-center justify-center transition-colors">
                    {getSocialIcon(item.id)}
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-white tracking-tight group-hover:text-white transition-colors">
                      {item.name}
                    </h4>
                    <span className="text-[10px] font-mono text-[#71717A] group-hover:text-[#A1A1AA] transition-colors">
                      {item.category}
                    </span>
                  </div>
                </div>

                <div className="w-6 h-6 rounded-md bg-white/[0.04] group-hover:bg-white/[0.08] flex items-center justify-center text-[#71717A] group-hover:text-white transition-colors">
                  <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
                </div>
              </div>

              {/* Middle row: Handle / Username */}
              <div className="pt-1">
                <div className="inline-block px-2 py-1 rounded bg-[#161616] border border-white/[0.06] group-hover:border-white/12 transition-colors">
                  <span className="font-mono text-xs text-zinc-300 group-hover:text-white transition-colors break-all">
                    {item.username}
                  </span>
                </div>
              </div>

              {/* Description */}
              <p className="text-xs text-[#71717A] group-hover:text-[#A1A1AA] transition-colors leading-relaxed line-clamp-2">
                {item.description}
              </p>
            </div>

            {/* Bottom Row: Action Prompt */}
            <div className="pt-4 mt-3 border-t border-white/[0.06] flex items-center justify-between text-[11px] text-[#71717A] group-hover:text-zinc-300 transition-colors">
              <span>Acessar perfil oficial</span>
              <span className="font-mono text-[10px] text-[#71717A] group-hover:text-white transition-colors">
                Abrir ↗
              </span>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
};
