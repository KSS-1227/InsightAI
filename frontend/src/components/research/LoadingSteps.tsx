// src/components/research/LoadingSteps.tsx
import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Brain,
  Search,
  PenLine,
  CheckCircle2,
  Loader2,
  Clock,
  ShieldCheck,
} from 'lucide-react';
import type { AgentStep } from '../../types';

interface Props {
  steps: AgentStep[];
  isRunning: boolean;
}

function getStageMessage(lastStep?: AgentStep): string {
  if (!lastStep) return 'Initializing Agent Pipeline...';
  switch (lastStep.node) {
    case 'researcher':
      return 'Researching...';
    case 'writer':
      return 'Writing Report...';
    case 'critiquer':
      return 'Reviewing...';
    case 'supervisor':
    default:
      return 'Generating Output...';
  }
}

function nodeIcon(node: string) {
  switch (node) {
    case 'supervisor':
      return Brain;
    case 'researcher':
      return Search;
    case 'writer':
      return PenLine;
    case 'critiquer':
      return ShieldCheck;
    default:
      return Clock;
  }
}

function nodeColor(node: string) {
  switch (node) {
    case 'supervisor':
      return 'text-blue-400 bg-blue-500/10 border-blue-500/30';
    case 'researcher':
      return 'text-cyan-400 bg-cyan-500/10 border-cyan-500/30';
    case 'writer':
      return 'text-purple-400 bg-purple-500/10 border-purple-500/30';
    case 'critiquer':
      return 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30';
    default:
      return 'text-white/40 bg-white/5 border-white/10';
  }
}

function stepSummary(step: AgentStep): string {
  switch (step.node) {
    case 'supervisor':
      return step.task || `Routing execution to ${step.next_step || 'next step'}`;
    case 'researcher':
      return `Gathered ${step.findings_count ?? 0} evidence finding(s)`;
    case 'writer':
      return `Drafted Revision ${step.revision ?? 1} (${(step.draft_length ?? 0).toLocaleString()} chars)`;
    case 'critiquer':
      return step.approved ? '✓ Report Approved by Critic' : 'Critique complete - Revisions requested';
    default:
      return '';
  }
}

const LoadingSteps: React.FC<Props> = ({ steps, isRunning }) => {
  const lastStep = steps[steps.length - 1];
  const stageMessage = getStageMessage(lastStep);
  const currentProgress = Math.round((lastStep?.progress ?? 0) * 100);

  // Show last 10 execution steps
  const displayed = steps.slice(-10);

  return (
    <div className="space-y-4">
      {/* Live Stage-Aware Banner */}
      <AnimatePresence mode="wait">
        {isRunning && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="flex items-center justify-between px-5 py-3.5 rounded-2xl bg-blue-950/40 border border-blue-500/30 shadow-glow"
          >
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-blue-500/20 border border-blue-500/40 flex items-center justify-center">
                <Loader2 className="w-4 h-4 text-cyan-300 animate-spin" />
              </div>
              <div>
                <p className="text-xs uppercase font-mono tracking-wider text-blue-400 font-semibold">
                  Active Workflow Stage
                </p>
                <p className="text-sm font-bold text-white flex items-center gap-2">
                  <span>{stageMessage}</span>
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-xs font-mono font-bold text-cyan-300 px-2.5 py-1 rounded-lg bg-blue-500/20 border border-blue-500/30">
                {currentProgress}%
              </span>
              <div className="hidden sm:flex gap-1.5">
                {[0, 1, 2].map((i) => (
                  <motion.div
                    key={i}
                    className="w-2 h-2 rounded-full bg-cyan-400"
                    animate={{ opacity: [0.2, 1, 0.2] }}
                    transition={{ repeat: Infinity, duration: 1.2, delay: i * 0.25 }}
                  />
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Progress Bar */}
      {(isRunning || steps.length > 0) && (
        <div className="h-2 rounded-full bg-white/5 overflow-hidden p-[1px] border border-white/8">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-blue-500 via-indigo-500 to-cyan-400"
            initial={{ width: '0%' }}
            animate={{ width: `${currentProgress}%` }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
          />
        </div>
      )}

      {/* Execution Timeline Logs */}
      <div className="space-y-2">
        <p className="text-xs font-mono uppercase tracking-wider text-white/40 px-1">
          Execution Log ({steps.length} steps)
        </p>

        <AnimatePresence initial={false}>
          {displayed.map((step, i) => {
            const Icon = nodeIcon(step.node);
            const colorClass = nodeColor(step.node);
            const isLast = i === displayed.length - 1;

            return (
              <motion.div
                key={`${step.node}-${step.step}-${i}`}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.25 }}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl border transition-all duration-200 ${
                  isLast && isRunning
                    ? colorClass + ' shimmer-bg shadow-sm'
                    : 'bg-white/3 border-white/6 text-white/70'
                }`}
              >
                <div
                  className={`w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 ${
                    isLast && isRunning ? colorClass : 'bg-white/5 text-white/40'
                  }`}
                >
                  {isLast && isRunning ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <Icon className="w-3.5 h-3.5" />
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold font-mono uppercase tracking-wider text-white">
                      {step.node}
                    </span>
                    <span className="text-white/20">·</span>
                    <span className="text-xs text-white/60 truncate font-sans">
                      {stepSummary(step)}
                    </span>
                  </div>
                </div>

                <div className="flex-shrink-0">
                  {isLast && isRunning ? (
                    <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-blue-500/20 text-blue-300 border border-blue-500/30">
                      Running
                    </span>
                  ) : (
                    <CheckCircle2 className="w-4 h-4 text-emerald-400/80" />
                  )}
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default LoadingSteps;

