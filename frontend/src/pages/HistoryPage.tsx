// src/pages/HistoryPage.tsx
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Clock,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Trash2,
  Search,
  FileText,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  History,
  Sparkles,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useResearch } from '../contexts/ResearchContext';
import { formatDate, formatRelative } from '../utils/format';
import type { ResearchSession } from '../types';

function StatusBadge({ status }: { status: ResearchSession['status'] }) {
  const map = {
    running: { color: 'bg-blue-500/20 text-cyan-300 border-blue-500/30', icon: Loader2, label: 'Running' },
    complete: { color: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30', icon: CheckCircle2, label: 'Complete' },
    error: { color: 'bg-rose-500/20 text-rose-300 border-rose-500/30', icon: AlertCircle, label: 'Error' },
    idle: { color: 'bg-white/8 text-white/40 border-white/10', icon: Clock, label: 'Idle' },
  };
  const { color, icon: Icon, label } = map[status];
  return (
    <span
      className={`inline-flex items-center gap-1.5 text-xs px-3 py-1 rounded-full font-mono font-medium border ${color}`}
    >
      <Icon className={`w-3 h-3 ${status === 'running' ? 'animate-spin' : ''}`} />
      {label}
    </span>
  );
}

const HistoryPage: React.FC = () => {
  const { sessions, clearSessions, setActiveSession } = useResearch();
  const [query, setQuery] = useState('');
  const [expanded, setExpanded] = useState<string | null>(null);

  const filtered = sessions
    .filter((s) => s.topic.toLowerCase().includes(query.toLowerCase()))
    .sort(
      (a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime(),
    );

  const toggle = (id: string) =>
    setExpanded((prev) => (prev === id ? null : id));

  return (
    <div className="min-h-screen px-4 py-12 bg-[#07090E]">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-wrap items-center justify-between gap-4"
        >
          <div>
            <div className="flex items-center gap-2 mb-2">
              <div className="w-8 h-8 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center">
                <History className="w-4 h-4 text-blue-400" />
              </div>
              <h1 className="text-3xl font-extrabold text-white tracking-tight">Research History</h1>
            </div>
            <p className="text-white/40 text-sm">
              {sessions.length} session{sessions.length !== 1 ? 's' : ''} saved in local persistent memory
            </p>
          </div>

          <Link
            to="/research"
            className="btn-primary px-5 py-2.5 text-xs font-semibold rounded-xl"
          >
            <Sparkles className="w-4 h-4 text-cyan-300" />
            <span>New Research</span>
          </Link>
        </motion.div>

        {/* Search + clear bar */}
        <div className="flex items-center gap-3">
          <div className="flex-1 relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
            <input
              type="text"
              placeholder="Search research topics..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-white/4 border border-white/10 rounded-xl text-sm text-white placeholder-white/30 outline-none focus:border-blue-500/50 focus:bg-blue-950/20 transition-all font-sans"
              aria-label="Search history"
            />
          </div>
          {sessions.length > 0 && (
            <button
              onClick={clearSessions}
              className="flex items-center gap-2 px-4 py-3 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 text-rose-300 text-xs font-medium border border-rose-500/20 transition-all focus:outline-none"
            >
              <Trash2 className="w-4 h-4" />
              <span>Clear History</span>
            </button>
          )}
        </div>

        {/* Empty state */}
        {filtered.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col items-center justify-center py-20 text-center glass-card rounded-2xl border border-white/8 p-8"
          >
            <FileText className="w-12 h-12 text-white/15 mb-4" />
            <h2 className="text-white/60 font-semibold mb-2 text-lg">
              {query ? 'No matching research sessions' : 'No research sessions recorded yet'}
            </h2>
            <p className="text-white/30 text-sm mb-6 max-w-sm">
              {query
                ? 'Try adjusting your search query term'
                : 'Start your first research query to generate and store structured reports.'}
            </p>
            {!query && (
              <Link to="/research" className="btn-primary text-sm px-6 py-3">
                <span>Start Research</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            )}
          </motion.div>
        )}

        {/* Sessions list */}
        <div className="space-y-3">
          <AnimatePresence>
            {filtered.map((session, i) => (
              <motion.div
                key={session.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ delay: i * 0.04, duration: 0.3 }}
                className="rounded-2xl glass-card border border-white/8 hover:border-white/15 transition-all overflow-hidden"
              >
                {/* Session header button */}
                <button
                  onClick={() => toggle(session.id)}
                  className="w-full flex items-start gap-4 p-5 text-left hover:bg-white/3 transition-colors focus:outline-none"
                  aria-expanded={expanded === session.id}
                >
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3 mb-2 flex-wrap">
                      <h3 className="font-bold text-white text-base truncate flex-1">
                        {session.topic}
                      </h3>
                      <StatusBadge status={session.status} />
                    </div>
                    <div className="flex items-center gap-3 text-xs text-white/40 flex-wrap font-mono">
                      <span>{formatDate(session.timestamp)}</span>
                      <span>·</span>
                      <span>{formatRelative(session.timestamp)}</span>
                      {session.report && (
                        <>
                          <span>·</span>
                          <span className="text-cyan-300 font-semibold">{session.report.word_count.toLocaleString()} words</span>
                          <span>·</span>
                          <span>{session.steps.length} steps</span>
                        </>
                      )}
                    </div>
                  </div>
                  <div className="flex-shrink-0 mt-1 text-white/40">
                    {expanded === session.id ? (
                      <ChevronUp className="w-5 h-5 text-blue-400" />
                    ) : (
                      <ChevronDown className="w-5 h-5" />
                    )}
                  </div>
                </button>

                {/* Expanded content details */}
                <AnimatePresence>
                  {expanded === session.id && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden border-t border-white/8 bg-black/30"
                    >
                      <div className="p-6 space-y-4">
                        {/* Stats metrics */}
                        {session.report && (
                          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                            {[
                              { label: 'Words', val: session.report.word_count.toLocaleString(), color: 'text-blue-400' },
                              { label: 'Sources', val: session.report.research_count, color: 'text-cyan-400' },
                              { label: 'Revisions', val: session.report.revision_number, color: 'text-purple-400' },
                              { label: 'Pipeline Steps', val: session.steps.length, color: 'text-emerald-400' },
                            ].map(({ label, val, color }) => (
                              <div key={label} className="p-3.5 rounded-xl bg-white/4 border border-white/8 text-center">
                                <p className={`text-xl font-bold font-mono ${color}`}>{val}</p>
                                <p className="text-[11px] font-mono text-white/40 mt-1">{label}</p>
                              </div>
                            ))}
                          </div>
                        )}

                        {/* Report Draft preview */}
                        {session.report && (
                          <div className="p-4 rounded-xl bg-white/3 border border-white/8">
                            <p className="text-xs font-mono uppercase tracking-wider text-white/40 mb-2">
                              Report Preview
                            </p>
                            <p className="text-sm text-white/70 leading-relaxed line-clamp-3">
                              {session.report.draft.slice(0, 350)}…
                            </p>
                          </div>
                        )}

                        {/* Error info */}
                        {session.error && (
                          <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/20 text-xs text-rose-300">
                            {session.error}
                          </div>
                        )}

                        {/* Action buttons */}
                        <div className="flex justify-end pt-2">
                          <Link
                            to="/research"
                            onClick={() => setActiveSession(session.id)}
                            className="btn-primary text-xs px-5 py-2.5 rounded-xl font-medium"
                          >
                            <span>Open Full Workspace Report</span>
                            <ArrowRight className="w-4 h-4" />
                          </Link>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default HistoryPage;

