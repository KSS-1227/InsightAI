// src/components/research/ResearchCenter.tsx
import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Send,
  Square,
  Sparkles,
  ChevronDown,
  SlidersHorizontal,
  AlertCircle,
} from 'lucide-react';
import { useResearch } from '../../contexts/ResearchContext';
import LoadingSteps from './LoadingSteps';
import ReportView from './ReportView';
import EmptyState from './EmptyState';

const ResearchCenter: React.FC = () => {
  const { activeSession, startResearch, stopResearch } = useResearch();
  const [topic, setTopic] = useState('');
  const [maxIterations, setMaxIterations] = useState(15);
  const [showConfig, setShowConfig] = useState(false);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  const isRunning = activeSession?.status === 'running';
  const isComplete = activeSession?.status === 'complete';
  const hasError = activeSession?.status === 'error';

  // Auto-scroll during research
  useEffect(() => {
    if (isRunning) {
      bottomRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
    }
  }, [activeSession?.steps.length, isRunning]);

  const handleSubmit = (e?: React.FormEvent) => {
    e?.preventDefault();
    const t = topic.trim();
    if (!t || isRunning) return;
    startResearch(t, maxIterations);
    setTopic('');
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  const handlePlaceholder = (q: string) => {
    setTopic(q);
    inputRef.current?.focus();
  };

  return (
    <div className="h-full flex flex-col bg-[#07090E] overflow-hidden">
      {/* ---- Scrollable content area ---- */}
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-4xl mx-auto px-4 py-8 space-y-6">
          {!activeSession && <EmptyState onSelect={handlePlaceholder} />}

          {activeSession && (
            <div className="space-y-6">
              {/* Topic header banner */}
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-5 rounded-2xl glass-card border border-white/10 shadow-card flex items-start gap-4"
              >
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center flex-shrink-0 shadow-glow">
                  <Sparkles className="w-5 h-5 text-cyan-300 animate-pulse" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs uppercase font-mono tracking-wider text-blue-400 font-semibold">
                      Research Query
                    </span>
                    <span className="text-white/20">·</span>
                    <span className="text-xs text-white/40 font-mono">
                      {new Date(activeSession.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                  <h2 className="text-xl font-bold text-white leading-snug tracking-tight">
                    {activeSession.topic}
                  </h2>
                </div>
              </motion.div>

              {/* Loading steps & Live agent feedback */}
              {(isRunning || activeSession.steps.length > 0) && (
                <LoadingSteps steps={activeSession.steps} isRunning={isRunning} />
              )}

              {/* Final Report View */}
              <AnimatePresence>
                {isComplete && activeSession.report && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                  >
                    <ReportView
                      report={activeSession.report}
                      topic={activeSession.topic}
                    />
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Error state alert */}
              {hasError && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="p-5 rounded-2xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-sm flex items-start gap-3"
                >
                  <AlertCircle className="w-5 h-5 text-rose-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-rose-200 mb-1">Research Execution Error</p>
                    <p className="text-rose-300/80 leading-relaxed text-xs">{activeSession.error}</p>
                  </div>
                </motion.div>
              )}
            </div>
          )}

          <div ref={bottomRef} className="h-6" />
        </div>
      </div>

      {/* ---- Input Command Bar (Perplexity / OpenAI Style) ---- */}
      <div className="border-t border-white/8 bg-[#0D121F]/90 backdrop-blur-2xl px-4 py-4 shadow-card">
        <div className="max-w-4xl mx-auto">
          {/* Configuration toggle row */}
          <div className="flex items-center justify-between mb-2">
            <button
              onClick={() => setShowConfig((v) => !v)}
              className="flex items-center gap-1.5 text-xs text-white/50 hover:text-white transition-colors focus:outline-none font-mono"
              aria-expanded={showConfig}
            >
              <SlidersHorizontal className="w-3.5 h-3.5 text-blue-400" />
              <span>Workflow Iterations: <strong className="text-white">{maxIterations} max steps</strong></span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${showConfig ? 'rotate-180 text-blue-400' : ''}`}
              />
            </button>
            <span className="text-[11px] text-white/30 hidden sm:inline-block font-mono">
              LangGraph SSE Pipeline
            </span>
          </div>

          <AnimatePresence>
            {showConfig && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="mb-3 overflow-hidden"
              >
                <div className="p-3.5 rounded-xl bg-white/5 border border-white/10">
                  <div className="flex justify-between items-center text-xs text-white/70 mb-2 font-mono">
                    <span>Iteration Depth Limit:</span>
                    <span className="text-blue-400 font-bold">{maxIterations} loops</span>
                  </div>
                  <input
                    type="range"
                    min={5}
                    max={25}
                    value={maxIterations}
                    onChange={(e) => setMaxIterations(Number(e.target.value))}
                    className="w-full accent-blue-500 h-1.5 rounded-full cursor-pointer bg-white/10"
                    aria-label="Max iterations slider"
                  />
                  <div className="flex justify-between text-[10px] text-white/30 mt-1 font-mono">
                    <span>5 (Fast Draft)</span>
                    <span>25 (Deep Critique Loop)</span>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <form onSubmit={handleSubmit} className="relative">
            <div
              className={`relative flex items-end gap-3 p-3.5 rounded-2xl border transition-all duration-300 ${
                isRunning
                  ? 'border-blue-500/50 bg-blue-950/20 shadow-glow'
                  : 'border-white/12 bg-white/4 hover:border-white/20 focus-within:border-blue-500/60 focus-within:bg-blue-950/20 focus-within:shadow-glow'
              }`}
            >
              <textarea
                id="research-input"
                ref={inputRef}
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder={
                  isRunning
                    ? 'Autonomous agents are actively researching...'
                    : 'Ask any research question or topic (e.g. "Future of Quantum Encryption")...'
                }
                disabled={isRunning}
                rows={1}
                className="flex-1 bg-transparent text-white placeholder-white/30 text-sm sm:text-base resize-none overflow-hidden outline-none leading-relaxed max-h-40 disabled:opacity-50 font-sans"
                style={{ minHeight: '26px' }}
                onInput={(e) => {
                  const el = e.currentTarget;
                  el.style.height = 'auto';
                  el.style.height = Math.min(el.scrollHeight, 160) + 'px';
                }}
                aria-label="Research query input"
              />

              {isRunning ? (
                <button
                  type="button"
                  onClick={stopResearch}
                  className="flex-shrink-0 p-2.5 rounded-xl bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 border border-rose-500/30 transition-all duration-200 focus:outline-none active:scale-95"
                  aria-label="Stop research"
                  title="Stop research execution"
                >
                  <Square className="w-4 h-4 fill-rose-300" />
                </button>
              ) : (
                <button
                  type="submit"
                  disabled={!topic.trim()}
                  className="flex-shrink-0 p-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 disabled:opacity-30 disabled:cursor-not-allowed text-white shadow-glow transition-all duration-200 active:scale-95"
                  aria-label="Submit research query"
                >
                  <Send className="w-4 h-4" />
                </button>
              )}
            </div>

            <div className="flex items-center justify-between text-[11px] text-white/30 px-2 mt-2">
              <span className="flex items-center gap-1">
                Press <kbd className="px-1.5 py-0.5 rounded bg-white/8 text-white/50 font-mono text-[10px]">Enter</kbd> to submit query
              </span>
              <span className="hidden sm:inline">
                <kbd className="px-1.5 py-0.5 rounded bg-white/8 text-white/50 font-mono text-[10px]">Shift + Enter</kbd> for newline
              </span>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ResearchCenter;

