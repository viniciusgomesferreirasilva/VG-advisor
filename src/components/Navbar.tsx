import React, { useState } from "react";
import { useApp } from "../context/AppContext";
import {
  Sparkles,
  LayoutDashboard,
  Share2,
  ListTodo,
  PenTool,
  TrendingUp,
  MapPin,
  Bot,
  Sun,
  Moon,
  Menu,
  X,
  Award,
  ChevronRight,
  ShieldCheck,
} from "lucide-react";

export const Navbar: React.FC = () => {
  const {
    userName,
    setUserName,
    theme,
    toggleTheme,
    activeTab,
    setActiveTab,
    vgScore,
    actionPlan,
  } = useApp();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isEditingName, setIsEditingName] = useState(false);
  const [tempName, setTempName] = useState(userName);

  const pendingActions = actionPlan.filter((a) => !a.completed).length;

  const navItems = [
    { id: "home", label: "Início", icon: LayoutDashboard },
    { id: "networks", label: "Minhas Redes", icon: Share2 },
    { id: "dashboard", label: "Evolução & Score", icon: TrendingUp },
    {
      id: "action-plan",
      label: "Plano de Ação",
      icon: ListTodo,
      badge: pendingActions > 0 ? pendingActions : undefined,
    },
    { id: "content-generator", label: "Gerador de Posts", icon: PenTool },
    { id: "opportunities", label: "Oportunidades", icon: Sparkles },
    { id: "roadmap", label: "Minha Jornada", icon: MapPin },
    { id: "chat", label: "VG Advisor AI", icon: Bot, isHighlight: true },
  ];

  const handleSaveName = (e: React.FormEvent) => {
    e.preventDefault();
    if (tempName.trim()) {
      setUserName(tempName.trim());
    }
    setIsEditingName(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b backdrop-blur-md transition-colors bg-neutral-950/85 border-neutral-800/80 text-neutral-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo Brand */}
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => setActiveTab("home")}>
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-blue-600 to-emerald-500 p-0.5 shadow-md shadow-indigo-900/30">
              <div className="w-full h-full bg-neutral-950 rounded-[10px] flex items-center justify-center font-bold text-lg tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">
                VG
              </div>
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="font-bold text-base tracking-tight text-white">
                  VG Social Advisor
                </span>
                <span className="hidden sm:inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-semibold uppercase tracking-wider bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  Mentor IA
                </span>
              </div>
              <p className="text-[11px] text-neutral-400 hidden sm:block">
                Crescimento Profissional & Marca Pessoal
              </p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`relative flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                    isActive
                      ? "bg-neutral-800 text-white shadow-sm border border-neutral-700"
                      : item.isHighlight
                      ? "text-indigo-400 hover:text-indigo-300 hover:bg-indigo-950/30"
                      : "text-neutral-400 hover:text-neutral-200 hover:bg-neutral-900"
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 ${item.isHighlight && !isActive ? "text-indigo-400" : ""}`} />
                  <span>{item.label}</span>
                  {item.badge !== undefined && (
                    <span className="ml-1 px-1.5 py-0.2 rounded-full text-[10px] font-bold bg-amber-500 text-neutral-950">
                      {item.badge}
                    </span>
                  )}
                  {item.isHighlight && (
                    <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-pulse ml-0.5" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right Actions: VG Score Pill, Theme, User */}
          <div className="flex items-center space-x-2.5">
            {/* VG Score Pill */}
            <button
              onClick={() => setActiveTab("dashboard")}
              className="flex items-center space-x-2 px-2.5 py-1 rounded-full bg-neutral-900 border border-neutral-800 hover:border-neutral-700 transition-colors"
              title="Ver detalhes do seu VG Score"
            >
              <div className="flex items-center justify-center w-5 h-5 rounded-full bg-indigo-500/20 text-indigo-400">
                <Award className="w-3 h-3" />
              </div>
              <div className="flex items-center space-x-1">
                <span className="text-[11px] font-medium text-neutral-400">Score:</span>
                <span className="text-xs font-bold text-white">{vgScore.overall}</span>
                <span className="text-[10px] text-emerald-400 font-semibold hidden md:inline">
                  ({vgScore.classification})
                </span>
              </div>
            </button>

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg text-neutral-400 hover:text-neutral-100 hover:bg-neutral-800 transition-colors"
              aria-label="Alternar tema"
              title={theme === "dark" ? "Mudar para modo claro" : "Mudar para modo escuro"}
            >
              {theme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            {/* User Profile Badge */}
            <div className="relative">
              {isEditingName ? (
                <form onSubmit={handleSaveName} className="flex items-center space-x-1">
                  <input
                    type="text"
                    value={tempName}
                    onChange={(e) => setTempName(e.target.value)}
                    className="w-24 px-2 py-0.5 text-xs bg-neutral-900 border border-indigo-500 rounded text-white focus:outline-none"
                    autoFocus
                    onBlur={() => setIsEditingName(false)}
                  />
                </form>
              ) : (
                <button
                  onClick={() => setIsEditingName(true)}
                  className="flex items-center space-x-2 px-2 py-1 rounded-lg hover:bg-neutral-900 transition-colors"
                  title="Clique para editar seu nome"
                >
                  <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-600 flex items-center justify-center text-xs font-bold text-white">
                    {userName.slice(0, 1).toUpperCase()}
                  </div>
                  <span className="text-xs font-medium text-neutral-200 hidden sm:inline">
                    {userName}
                  </span>
                </button>
              )}
            </div>

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg text-neutral-400 hover:text-white hover:bg-neutral-800"
              aria-label="Abrir menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-neutral-800 bg-neutral-950 px-4 pt-2 pb-4 space-y-1">
          <div className="px-3 py-2 text-xs font-semibold text-neutral-400 uppercase tracking-wider">
            Navegação Principal
          </div>
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-neutral-800 text-white font-semibold"
                    : "text-neutral-400 hover:text-white hover:bg-neutral-900"
                }`}
              >
                <div className="flex items-center space-x-3">
                  <Icon className={`w-4 h-4 ${item.isHighlight ? "text-indigo-400" : ""}`} />
                  <span>{item.label}</span>
                </div>
                {item.badge !== undefined ? (
                  <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-amber-500 text-neutral-950">
                    {item.badge} pendente{item.badge > 1 ? "s" : ""}
                  </span>
                ) : (
                  <ChevronRight className="w-4 h-4 text-neutral-600" />
                )}
              </button>
            );
          })}

          <div className="pt-3 mt-2 border-t border-neutral-800 flex items-center justify-between px-3 text-xs text-neutral-400">
            <div className="flex items-center space-x-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span>Privacidade LGPD Garantida</span>
            </div>
            <span>VG Score: {vgScore.overall}/100</span>
          </div>
        </div>
      )}
    </header>
  );
};
