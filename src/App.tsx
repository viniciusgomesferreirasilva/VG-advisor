import React, { useState, useEffect } from "react";
import { AppProvider, useApp } from "./context/AppContext";
import { Sidebar } from "./components/Sidebar";
import { TopHeader } from "./components/TopHeader";
import { HeroSection } from "./components/HeroSection";
import { NetworksSection } from "./components/NetworksSection";
import { ActionPlanSection } from "./components/ActionPlanSection";
import { DashboardView } from "./components/DashboardView";
import { OpportunitiesView } from "./components/OpportunitiesView";
import { ContentGeneratorView } from "./components/ContentGeneratorView";
import { RoadmapView } from "./components/RoadmapView";
import { AdvisorChatView } from "./components/AdvisorChatView";
import { NetworkAdvisorModal } from "./components/NetworkAdvisorModal";
import { ActionExecutionModal } from "./components/ActionExecutionModal";
import { DiagnosticModal } from "./components/DiagnosticModal";
import { SettingsModal } from "./components/SettingsModal";
import { HelpModal } from "./components/HelpModal";
import { Footer } from "./components/Footer";
import { ActionPlanItem, PlatformType } from "./types";

const MainContent: React.FC = () => {
  const { activeTab, setActiveTab } = useApp();

  // Sidebar collapse state with localStorage persistence
  const [isCollapsed, setIsCollapsed] = useState<boolean>(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("vg_sidebar_collapsed");
      return saved === "true";
    }
    return false;
  });

  const handleSetIsCollapsed = (collapsed: boolean) => {
    setIsCollapsed(collapsed);
    if (typeof window !== "undefined") {
      localStorage.setItem("vg_sidebar_collapsed", String(collapsed));
    }
  };

  // Mobile drawer state
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  // Modals
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [settingsInitialTab, setSettingsInitialTab] = useState<"general" | "profile" | "ai" | "privacy">("general");
  const [isHelpOpen, setIsHelpOpen] = useState(false);
  const [advisorModalPlatform, setAdvisorModalPlatform] = useState<PlatformType | null>(null);
  const [executingAction, setExecutingAction] = useState<ActionPlanItem | null>(null);
  const [isDiagnosticOpen, setIsDiagnosticOpen] = useState(false);

  // Keyboard shortcut Esc to close any open modal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsSettingsOpen(false);
        setIsHelpOpen(false);
        setAdvisorModalPlatform(null);
        setExecutingAction(null);
        setIsDiagnosticOpen(false);
        setIsMobileOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <div className="min-h-screen bg-[#000000] text-white flex flex-col font-sans selection:bg-white/20 selection:text-white antialiased">
      {/* Supreme World-Class Sidebar */}
      <Sidebar
        isCollapsed={isCollapsed}
        setIsCollapsed={handleSetIsCollapsed}
        isMobileOpen={isMobileOpen}
        setIsMobileOpen={setIsMobileOpen}
        onOpenSettings={(tab) => {
          setSettingsInitialTab(tab || "general");
          setIsSettingsOpen(true);
        }}
        onOpenHelp={() => setIsHelpOpen(true)}
      />

      {/* Main Content Area (shifted based on desktop sidebar width) */}
      <div
        className={`flex-1 flex flex-col min-h-screen transition-[padding-left] duration-300 ease-out ${
          isCollapsed ? "lg:pl-[72px]" : "lg:pl-[280px]"
        }`}
      >
        {/* Top Header & Breadcrumb Bar */}
        <TopHeader
          onOpenMobileSidebar={() => setIsMobileOpen(true)}
          onOpenDiagnostic={() => setIsDiagnosticOpen(true)}
        />

        {/* View Routing */}
        <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          {activeTab === "home" && (
            <div className="space-y-6">
              <HeroSection onStartAnalysis={() => setIsDiagnosticOpen(true)} />
              <ActionPlanSection onExecuteAction={(action) => setExecutingAction(action)} />
              <NetworksSection
                onOpenAdvisorModal={(platform) => setAdvisorModalPlatform(platform)}
              />
            </div>
          )}

          {activeTab === "dashboard" && <DashboardView />}

          {activeTab === "networks" && (
            <NetworksSection
              onOpenAdvisorModal={(platform) => setAdvisorModalPlatform(platform)}
            />
          )}

          {activeTab === "opportunities" && <OpportunitiesView />}

          {activeTab === "action-plan" && (
            <ActionPlanSection onExecuteAction={(action) => setExecutingAction(action)} />
          )}

          {activeTab === "content-generator" && <ContentGeneratorView />}

          {activeTab === "chat" && <AdvisorChatView />}

          {activeTab === "roadmap" && <RoadmapView />}
        </main>

        {/* Footer */}
        <Footer />
      </div>

      {/* System Modals */}
      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        initialTab={settingsInitialTab}
      />

      <HelpModal
        isOpen={isHelpOpen}
        onClose={() => setIsHelpOpen(false)}
      />

      <NetworkAdvisorModal
        platform={advisorModalPlatform}
        onClose={() => setAdvisorModalPlatform(null)}
      />

      <ActionExecutionModal
        action={executingAction}
        onClose={() => setExecutingAction(null)}
      />

      <DiagnosticModal
        isOpen={isDiagnosticOpen}
        onClose={() => setIsDiagnosticOpen(false)}
        onOpenPlatformAdvisor={(platform) => {
          setIsDiagnosticOpen(false);
          setAdvisorModalPlatform(platform);
        }}
      />
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <MainContent />
    </AppProvider>
  );
}
