import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useApp } from "../context/AppContext";
import { VGLogo } from "./VGLogo";
import {
  LayoutDashboard,
  Share2,
  Sparkles,
  ListTodo,
  PenTool,
  Bot,
  MapPin,
  Settings,
  HelpCircle,
  PanelLeftClose,
  PanelLeftOpen,
  ChevronRight,
  LogOut,
  User,
  ShieldCheck,
  Award,
  Command,
} from "lucide-react";

interface SidebarProps {
  isCollapsed: boolean;
  setIsCollapsed: (collapsed: boolean) => void;
  isMobileOpen: boolean;
  setIsMobileOpen: (open: boolean) => void;
  onOpenSettings: (tab?: "general" | "profile" | "ai" | "privacy") => void;
  onOpenHelp: () => void;
}

interface NavItemConfig {
  id: string;
  label: string;
  description: string;
  icon: React.ElementType;
  badge?: number;
  isAdvisor?: boolean;
}

export const Sidebar: React.FC<SidebarProps> = ({
  isCollapsed,
  setIsCollapsed,
  isMobileOpen,
  setIsMobileOpen,
  onOpenSettings,
  onOpenHelp,
}) => {
  const {
    activeTab,
    setActiveTab,
    userName,
    actionPlan,
    vgScore,
  } = useApp();

  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const [hoveredItemId, setHoveredItemId] = useState<string | null>(null);
  const profileMenuRef = useRef<HTMLDivElement>(null);

  const pendingActionsCount = actionPlan.filter((a) => !a.completed).length;

  // Primary navigation items
  const primaryNavItems: NavItemConfig[] = [
    {
      id: "dashboard",
      label: "Dashboard",
      description: "Resumo e métricas gerais",
      icon: LayoutDashboard,
    },
    {
      id: "networks",
      label: "Minhas Redes",
      description: "Gestão das redes conectadas",
      icon: Share2,
    },
    {
      id: "opportunities",
      label: "Oportunidades",
      description: "Insights e tendências",
      icon: Sparkles,
    },
    {
      id: "action-plan",
      label: "Plano de Ação",
      description: "Estratégias sugeridas",
      icon: ListTodo,
      badge: pendingActionsCount > 0 ? pendingActionsCount : undefined,
    },
    {
      id: "content-generator",
      label: "Gerador de Posts",
      description: "Conteúdo com IA",
      icon: PenTool,
    },
    {
      id: "chat",
      label: "VG Advisor",
      description: "Consultor inteligente",
      icon: Bot,
      isAdvisor: true,
    },
    {
      id: "roadmap",
      label: "Minha Jornada",
      description: "Plano de carreira",
      icon: MapPin,
    },
  ];

  // Close profile menu on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (profileMenuRef.current && !profileMenuRef.current.contains(event.target as Node)) {
        setProfileMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Keyboard shortcut ⌘B / Ctrl+B
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "b") {
        e.preventDefault();
        setIsCollapsed(!isCollapsed);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isCollapsed, setIsCollapsed]);

  const handleNavClick = (id: string) => {
    setActiveTab(id);
    setIsMobileOpen(false);
  };

  const renderNavButton = (item: NavItemConfig) => {
    const Icon = item.icon;
    const isActive = activeTab === item.id;
    const isHovered = hoveredItemId === item.id;

    return (
      <div
        key={item.id}
        className="relative group px-3 py-0.5"
        onMouseEnter={() => setHoveredItemId(item.id)}
        onMouseLeave={() => setHoveredItemId(null)}
      >
        <button
          type="button"
          onClick={() => handleNavClick(item.id)}
          className={`relative w-full flex items-center h-11 px-3 rounded-lg text-left transition-all duration-200 ease-out cursor-pointer select-none active:scale-[0.98] ${
            isActive
              ? "bg-white/[0.08] text-white"
              : isHovered
              ? "bg-white/[0.04] text-white scale-[1.01]"
              : "bg-transparent text-[#A1A1AA] hover:text-white"
          }`}
          aria-label={`${item.label}: ${item.description}`}
        >
          {/* Active Indicator Bar: 3px rounded white bar on left */}
          {isActive && (
            <motion.div
              layoutId="active-sidebar-indicator"
              className="absolute left-0 top-1.5 bottom-1.5 w-[3px] bg-white rounded-r-full"
              transition={{ type: "spring", stiffness: 380, damping: 30 }}
            />
          )}

          {/* Icon */}
          <div
            className={`flex items-center justify-center shrink-0 w-6 h-6 transition-colors duration-200 ${
              isActive
                ? "text-white"
                : isHovered
                ? "text-white"
                : item.isAdvisor
                ? "text-[#D4D4D8]"
                : "text-[#71717A]"
            }`}
          >
            <Icon className="w-5 h-5" strokeWidth={1.6} />
          </div>

          {/* Text & Description (Expanded Mode) */}
          {!isCollapsed && (
            <motion.div
              initial={{ opacity: 0, x: -6 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -6 }}
              transition={{ duration: 0.15 }}
              className="ml-3 flex-1 min-w-0 pr-1 flex items-center justify-between"
            >
              <div className="flex flex-col min-w-0 truncate">
                <span
                  className={`text-[13px] font-medium tracking-tight truncate leading-tight ${
                    isActive ? "text-white font-semibold" : "text-[#D4D4D8]"
                  }`}
                >
                  {item.label}
                </span>
                <span className="text-[11px] text-[#71717A] truncate font-normal leading-tight mt-0.5">
                  {item.description}
                </span>
              </div>

              {/* Badges */}
              {item.badge !== undefined && (
                <span className="ml-2 px-1.5 py-0.5 rounded-full text-[10px] font-mono font-semibold bg-white text-black shrink-0">
                  {item.badge}
                </span>
              )}

              {item.isAdvisor && !isActive && (
                <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse shrink-0 ml-1.5" />
              )}
            </motion.div>
          )}
        </button>

        {/* Compact Tooltip on Hover */}
        {isCollapsed && isHovered && (
          <div className="absolute left-[76px] top-1/2 -translate-y-1/2 z-50 pointer-events-none whitespace-nowrap">
            <div className="bg-[#171717] text-white border border-white/10 px-3 py-1.5 rounded-lg shadow-xl text-left">
              <div className="text-xs font-semibold text-white flex items-center space-x-1.5">
                <span>{item.label}</span>
                {item.badge !== undefined && (
                  <span className="px-1.5 py-0.2 rounded-full text-[10px] bg-white text-black font-mono font-bold">
                    {item.badge}
                  </span>
                )}
              </div>
              <div className="text-[10px] text-[#A1A1AA] font-normal">{item.description}</div>
            </div>
          </div>
        )}
      </div>
    );
  };

  const sidebarContent = (
    <div className="flex flex-col h-full bg-[#0A0A0A] text-white select-none border-r border-white/[0.06] backdrop-blur-[12px] transition-all duration-300">
      {/* Premium Header */}
      <div className="h-16 px-4 flex items-center justify-between border-b border-white/[0.06] shrink-0">
        <div
          onClick={() => handleNavClick("home")}
          className={`flex items-center cursor-pointer group ${
            isCollapsed ? "w-full justify-center" : "space-x-3"
          }`}
          title="Ir para Visão Geral"
        >
          <VGLogo size={30} />

          {!isCollapsed && (
            <div className="flex flex-col min-w-0">
              <div className="flex items-center space-x-1.5">
                <span className="text-[14px] font-semibold tracking-tight text-white group-hover:text-zinc-200 transition-colors">
                  VG Social Advisor
                </span>
              </div>
              <span className="text-[11px] text-[#A1A1AA] font-normal tracking-tight">
                Seu estrategista digital inteligente
              </span>
            </div>
          )}
        </div>

        {/* Collapse toggle (Desktop only) */}
        {!isCollapsed && (
          <button
            type="button"
            onClick={() => setIsCollapsed(true)}
            className="hidden lg:flex w-7 h-7 rounded-md items-center justify-center text-[#71717A] hover:text-white hover:bg-white/[0.04] transition-colors cursor-pointer"
            title="Recolher menu (⌘B)"
          >
            <PanelLeftClose className="w-4 h-4" strokeWidth={1.6} />
          </button>
        )}
      </div>

      {/* Expand trigger when collapsed */}
      {isCollapsed && (
        <div className="hidden lg:flex justify-center py-2 border-b border-white/[0.06]">
          <button
            type="button"
            onClick={() => setIsCollapsed(false)}
            className="w-8 h-8 rounded-md flex items-center justify-center text-[#71717A] hover:text-white hover:bg-white/[0.04] transition-colors cursor-pointer"
            title="Expandir menu (⌘B)"
          >
            <PanelLeftOpen className="w-4 h-4" strokeWidth={1.6} />
          </button>
        </div>
      )}

      {/* Navigation Sections */}
      <div className="flex-1 overflow-y-auto py-3 space-y-6 scrollbar-none">
        {/* Section: Principal */}
        <div className="space-y-1">
          {!isCollapsed && (
            <div className="px-6 pb-1 text-[10px] font-semibold uppercase tracking-wider text-[#71717A]">
              Principal
            </div>
          )}
          {primaryNavItems.map(renderNavButton)}
        </div>

        {/* Section: Sistema */}
        <div className="space-y-1 pt-2 border-t border-white/[0.06]">
          {!isCollapsed && (
            <div className="px-6 pb-1 text-[10px] font-semibold uppercase tracking-wider text-[#71717A]">
              Sistema
            </div>
          )}

          {/* Configurações Item */}
          <div className="relative group px-3 py-0.5">
            <button
              type="button"
              onClick={() => {
                onOpenSettings();
                setIsMobileOpen(false);
              }}
              className="relative w-full flex items-center h-11 px-3 rounded-lg text-left transition-all duration-200 ease-out cursor-pointer select-none text-[#A1A1AA] hover:text-white hover:bg-white/[0.04] hover:scale-[1.01] active:scale-[0.98]"
            >
              <div className="flex items-center justify-center shrink-0 w-6 h-6 text-[#71717A] group-hover:text-white transition-colors">
                <Settings className="w-5 h-5" strokeWidth={1.6} />
              </div>

              {!isCollapsed && (
                <div className="ml-3 flex-1 min-w-0 truncate">
                  <span className="text-[13px] font-medium tracking-tight text-[#D4D4D8] block leading-tight">
                    Configurações
                  </span>
                  <span className="text-[11px] text-[#71717A] truncate font-normal leading-tight mt-0.5 block">
                    Preferências da conta
                  </span>
                </div>
              )}
            </button>

            {isCollapsed && (
              <div className="absolute left-[76px] top-1/2 -translate-y-1/2 z-50 pointer-events-none whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="bg-[#171717] text-white border border-white/10 px-3 py-1.5 rounded-lg shadow-xl text-left">
                  <div className="text-xs font-semibold text-white">Configurações</div>
                  <div className="text-[10px] text-[#A1A1AA]">Preferências da conta</div>
                </div>
              </div>
            )}
          </div>

          {/* Ajuda Item */}
          <div className="relative group px-3 py-0.5">
            <button
              type="button"
              onClick={() => {
                onOpenHelp();
                setIsMobileOpen(false);
              }}
              className="relative w-full flex items-center h-11 px-3 rounded-lg text-left transition-all duration-200 ease-out cursor-pointer select-none text-[#A1A1AA] hover:text-white hover:bg-white/[0.04] hover:scale-[1.01] active:scale-[0.98]"
            >
              <div className="flex items-center justify-center shrink-0 w-6 h-6 text-[#71717A] group-hover:text-white transition-colors">
                <HelpCircle className="w-5 h-5" strokeWidth={1.6} />
              </div>

              {!isCollapsed && (
                <div className="ml-3 flex-1 min-w-0 truncate">
                  <span className="text-[13px] font-medium tracking-tight text-[#D4D4D8] block leading-tight">
                    Ajuda
                  </span>
                  <span className="text-[11px] text-[#71717A] truncate font-normal leading-tight mt-0.5 block">
                    Documentação e suporte
                  </span>
                </div>
              )}
            </button>

            {isCollapsed && (
              <div className="absolute left-[76px] top-1/2 -translate-y-1/2 z-50 pointer-events-none whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="bg-[#171717] text-white border border-white/10 px-3 py-1.5 rounded-lg shadow-xl text-left">
                  <div className="text-xs font-semibold text-white">Ajuda</div>
                  <div className="text-[10px] text-[#A1A1AA]">Documentação e suporte</div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* User Profile Card (Bottom of Sidebar) */}
      <div className="p-3 border-t border-white/[0.06] shrink-0 relative" ref={profileMenuRef}>
        <div
          onClick={() => setProfileMenuOpen(!profileMenuOpen)}
          className={`flex items-center rounded-xl p-2 transition-all duration-200 cursor-pointer ${
            profileMenuOpen
              ? "bg-white/[0.08]"
              : "hover:bg-white/[0.04]"
          } ${isCollapsed ? "justify-center" : "justify-between"}`}
        >
          <div className="flex items-center space-x-3 min-w-0">
            {/* User Avatar */}
            <div className="w-8 h-8 rounded-lg bg-[#1F1F1F] border border-white/10 flex items-center justify-center font-semibold text-xs text-white shrink-0">
              {userName ? userName.slice(0, 2).toUpperCase() : "VG"}
            </div>

            {!isCollapsed && (
              <div className="flex flex-col min-w-0">
                <span className="text-[13px] font-medium text-white tracking-tight truncate leading-tight">
                  {userName || "Vinícius Gomes"}
                </span>
                <div className="flex items-center space-x-1.5 mt-0.5">
                  <span className="text-[11px] text-[#A1A1AA] font-normal leading-tight">
                    Plano Pro
                  </span>
                  <span className="w-1 h-1 rounded-full bg-emerald-400" />
                  <span className="text-[10px] text-zinc-400 font-mono">
                    {vgScore.overall} pts
                  </span>
                </div>
              </div>
            )}
          </div>

          {!isCollapsed && (
            <ChevronRight
              className={`w-4 h-4 text-[#71717A] transition-transform duration-200 ${
                profileMenuOpen ? "rotate-90 text-white" : ""
              }`}
            />
          )}
        </div>

        {/* Profile Contextual Menu Popover */}
        <AnimatePresence>
          {profileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: 8, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.96 }}
              transition={{ duration: 0.15 }}
              className={`absolute bottom-full mb-2 bg-[#171717] border border-white/10 rounded-xl shadow-2xl p-1.5 z-50 text-xs ${
                isCollapsed ? "left-3 w-56" : "left-3 right-3"
              }`}
            >
              <div className="px-3 py-2 border-b border-white/[0.06] mb-1">
                <p className="text-xs font-semibold text-white truncate">
                  {userName || "Vinícius Gomes"}
                </p>
                <p className="text-[11px] text-[#A1A1AA]">Membro Estrategista</p>
              </div>

              <button
                type="button"
                onClick={() => {
                  onOpenSettings("general");
                  setProfileMenuOpen(false);
                }}
                className="w-full flex items-center space-x-2.5 px-3 py-2 rounded-lg text-zinc-300 hover:text-white hover:bg-white/[0.06] transition-colors cursor-pointer"
              >
                <User className="w-3.5 h-3.5 text-[#71717A]" />
                <span>Conta & Perfil</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  onOpenSettings("ai");
                  setProfileMenuOpen(false);
                }}
                className="w-full flex items-center space-x-2.5 px-3 py-2 rounded-lg text-zinc-300 hover:text-white hover:bg-white/[0.06] transition-colors cursor-pointer"
              >
                <Bot className="w-3.5 h-3.5 text-[#71717A]" />
                <span>Preferências de IA</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  onOpenSettings("privacy");
                  setProfileMenuOpen(false);
                }}
                className="w-full flex items-center space-x-2.5 px-3 py-2 rounded-lg text-zinc-300 hover:text-white hover:bg-white/[0.06] transition-colors cursor-pointer"
              >
                <ShieldCheck className="w-3.5 h-3.5 text-[#71717A]" />
                <span>Privacidade & LGPD</span>
              </button>

              <div className="my-1 border-t border-white/[0.06]" />

              <button
                type="button"
                onClick={() => {
                  setProfileMenuOpen(false);
                  onOpenHelp();
                }}
                className="w-full flex items-center space-x-2.5 px-3 py-2 rounded-lg text-zinc-300 hover:text-white hover:bg-white/[0.06] transition-colors cursor-pointer"
              >
                <HelpCircle className="w-3.5 h-3.5 text-[#71717A]" />
                <span>Documentação & Suporte</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setProfileMenuOpen(false);
                  handleNavClick("home");
                }}
                className="w-full flex items-center space-x-2.5 px-3 py-2 rounded-lg text-red-400 hover:text-red-300 hover:bg-red-500/10 transition-colors cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Voltar ao Início</span>
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar (Fixed, 100vh) */}
      <aside
        className={`hidden lg:block fixed top-0 left-0 bottom-0 z-30 transition-[width] duration-300 ease-out ${
          isCollapsed ? "w-[72px]" : "w-[280px]"
        }`}
      >
        {sidebarContent}
      </aside>

      {/* Mobile Drawer Navigation */}
      <AnimatePresence>
        {isMobileOpen && (
          <div className="lg:hidden fixed inset-0 z-50 flex">
            {/* Dark Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setIsMobileOpen(false)}
              className="fixed inset-0 bg-black/80 backdrop-blur-md"
            />

            {/* Slide-out Sidebar */}
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", stiffness: 350, damping: 32 }}
              className="relative w-[280px] max-w-[85vw] h-full shadow-2xl z-10"
            >
              {sidebarContent}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};
