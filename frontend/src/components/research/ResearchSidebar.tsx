// src/components/research/ResearchSidebar.tsx
import React from 'react';
import { motion } from 'framer-motion';
import {
  Plus,
  Clock,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Trash2,
  X,
  History,
  Layers,
} from 'lucide-react';
import { useResearch } from '../../contexts/ResearchContext';
import { formatRelative, truncate } from '../../utils/format';
import type { ResearchSession } from '../../types';

interface Props {
  onClose?: () => void;
}

function StatusIcon({ status }: { status: ResearchSession['status'] }) {
  switch (status) {
    case 'running':
      return <Loader2 className="w-3.5 h-3.5 text-blue-400 animate-spin flex-shrink-0" />;
    case 'complete':
      return <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />;
    case 'error':
      return <AlertCircle className="w-3.5 h-3.5 text-rose-400 flex-shrink-0" />;
    default:
      return <Clock className="w-3.5 h-3.5 text-white/30 flex-shrink-0" />;
  }
}

const ResearchSidebar: React.FC<Props> = ({ onClose }) => {
  const { sessions, activeSession, setActiveSession, clearSessions } =
    useResearch();

  const sorted = [...sessions].sort(
    (a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime(),
  );

  return (
    <div className="h-full flex flex-col bg-[#0D121F] border-r border-white/8">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-4 border-b border-white/8">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center">
            <History className="w-3.5 h-3.5 text-blue-400" />
          </div>
          <span className="font-semibold text-xs uppercase tracking-wider text-white/80 font-mono">
            History ({sessions.length})
          </span>
        </div>
        <div className="flex items-center gap-1">
          {sessions.length > 0 && (
            <button
              onClick={clearSessions}
              className="p-1.5 rounded-lg text-white/40 hover:text-rose-400 hover:bg-rose-500/10 transition-all duration-200 focus:outline-none"
              title="Clear history"
              aria-label="Clear all sessions"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          )}
          {onClose && (
            <button
              onClick={onClose}
              className="md:hidden p-1.5 rounded-lg text-white/40 hover:text-white hover:bg-white/8 transition-all"
              aria-label="Close sidebar"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* New Research button */}
      <div className="p-3">
        <button
          onClick={() => {
            onClose?.();
            const el = document.getElementById('research-input');
            if (el) el.focus();
          }}
          className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white rounded-xl text-sm font-medium shadow-glow transition-all duration-200 active:scale-95"
        >
          <Plus className="w-4 h-4" />
          <span>New Research</span>
        </button>
      </div>

      {/* Sessions list */}
      <div className="flex-1 overflow-y-auto px-2 pb-4 space-y-1">
        {sorted.length === 0 ? (
          <div className="px-3 py-12 text-center flex flex-col items-center">
            <div className="w-10 h-10 rounded-xl bg-white/3 border border-white/5 flex items-center justify-center mb-3 text-white/20">
              <Clock className="w-5 h-5" />
            </div>
            <p className="text-white/40 text-xs font-medium">No sessions stored</p>
            <p className="text-white/25 text-[11px] mt-1 max-w-[160px]">
              Your research queries will appear here automatically.
            </p>
          </div>
        ) : (
          sorted.map((session) => {
            const isActive = activeSession?.id === session.id;
            return (
              <motion.button
                key={session.id}
                onClick={() => {
                  setActiveSession(session.id);
                  onClose?.();
                }}
                whileHover={{ x: 2 }}
                className={`w-full text-left px-3 py-2.5 rounded-xl transition-all duration-200 focus:outline-none border group ${
                  isActive
                    ? 'bg-blue-600/15 border-blue-500/30 text-white shadow-sm'
                    : 'hover:bg-white/5 border-transparent text-white/70 hover:text-white'
                }`}
              >
                <div className="flex items-start gap-2.5">
                  <div className="mt-0.5">
                    <StatusIcon status={session.status} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p
                      className={`text-xs font-medium truncate leading-tight ${
                        isActive ? 'text-white font-semibold' : 'group-hover:text-white'
                      }`}
                    >
                      {truncate(session.topic, 45)}
                    </p>
                    <div className="flex items-center gap-1.5 text-[11px] text-white/30 mt-1">
                      <span>{formatRelative(session.timestamp)}</span>
                      {session.report && (
                        <>
                          <span>·</span>
                          <span className="text-white/40">{session.report.word_count.toLocaleString()} words</span>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              </motion.button>
            );
          })
        )}
      </div>

      {/* Footer info */}
      <div className="p-3 border-t border-white/8 bg-black/20">
        <div className="flex items-center gap-2 px-2 py-1 text-xs text-white/40">
          <Layers className="w-3.5 h-3.5 text-blue-400" />
          <span>InsightAI Storage: Local</span>
        </div>
      </div>
    </div>
  );
};

export default ResearchSidebar;

