// src/pages/ResearchPage.tsx
import React, { useState } from 'react';
import ResearchSidebar from '../components/research/ResearchSidebar';
import ResearchCenter from '../components/research/ResearchCenter';
import ResearchInsightsPanel from '../components/research/ResearchInsightsPanel';
import { Activity, History } from 'lucide-react';

const ResearchPage: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [panelOpen, setPanelOpen] = useState(false);

  return (
    <div className="flex h-[calc(100vh-4rem)] overflow-hidden relative bg-[#07090E]">
      {/* ---- Mobile backdrop overlay ---- */}
      {(sidebarOpen || panelOpen) && (
        <div
          className="fixed inset-0 z-30 bg-black/70 backdrop-blur-sm md:hidden"
          onClick={() => {
            setSidebarOpen(false);
            setPanelOpen(false);
          }}
          aria-hidden="true"
        />
      )}

      {/* ---- LEFT SIDEBAR ---- */}
      <aside
        className={`
          fixed md:static top-0 left-0 z-40 h-full w-72 md:w-64 lg:w-72 flex-shrink-0
          transform transition-transform duration-300 ease-in-out border-r border-white/8
          ${sidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
        `}
      >
        <ResearchSidebar onClose={() => setSidebarOpen(false)} />
      </aside>

      {/* ---- CENTER WORKSPACE ---- */}
      <main className="flex-1 min-w-0 flex flex-col overflow-hidden bg-[#07090E]">
        {/* Mobile top navigation bar */}
        <div className="flex md:hidden items-center justify-between px-4 py-2.5 border-b border-white/8 bg-[#0D121F]/90 backdrop-blur-md">
          <button
            onClick={() => setSidebarOpen(true)}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium text-white/70 hover:text-white bg-white/5 border border-white/10"
            aria-label="Open sessions sidebar"
          >
            <History className="w-4 h-4 text-blue-400" />
            <span>Sessions</span>
          </button>
          <span className="text-xs font-semibold text-white/80 tracking-wide uppercase font-mono">
            Research Workspace
          </span>
          <button
            onClick={() => setPanelOpen((v) => !v)}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium text-white/70 hover:text-white bg-white/5 border border-white/10"
            aria-label="Toggle agent status panel"
          >
            <Activity className="w-4 h-4 text-purple-400" />
            <span>Agents</span>
          </button>
        </div>

        <div className="flex flex-1 min-h-0 overflow-hidden">
          <div className="flex-1 min-w-0 overflow-hidden">
            <ResearchCenter />
          </div>

          {/* ---- RIGHT AGENT STATUS PANEL ---- */}
          <aside
            className={`
              fixed md:static top-0 right-0 z-40 h-full w-80 lg:w-96 flex-shrink-0
              transform transition-transform duration-300 ease-in-out border-l border-white/8
              ${panelOpen ? 'translate-x-0' : 'translate-x-full md:translate-x-0'}
            `}
          >
            <ResearchInsightsPanel onClose={() => setPanelOpen(false)} />
          </aside>
        </div>
      </main>
    </div>
  );
};

export default ResearchPage;

