// src/components/research/ResearchInsightsPanel.tsx
import React from 'react';
import { motion } from 'framer-motion';
import {
  Brain,
  Search,
  PenLine,
  ShieldCheck,
  CheckCircle2,
  Loader2,
  X,
  Activity,
  Zap,
} from 'lucide-react';
import { useResearch } from '../../contexts/ResearchContext';
import type { AgentStep } from '../../types';

interface Props {
  onClose?: () => void;
}

interface AgentCardDef {
  id: string;
  label: string;
  role: string;
  description: string;
  icon: React.ElementType;
  activeColor: string;
  ringColor: string;
}

const AGENTS: AgentCardDef[] = [
  {
    id: 'supervisor',
    label: 'Planner',
    role: 'Supervisor Agent',
    description: 'Orchestrates state & routing',
    icon: Brain,
    activeColor: 'from-blue-600/20 to-blue-950/40 border-blue-500/40',
    ringColor: 'ring-blue-500/50',
  },
  {
    id: 'researcher',
    label: 'Researcher',
    role: 'Retrieval Agent',
    description: 'Queries live web sources',
    icon: Search,
    activeColor: 'from-cyan-600/20 to-cyan-950/40 border-cyan-500/40',
    ringColor: 'ring-cyan-500/50',
  },
  {
    id: 'writer',
    label: 'Writer',
    role: 'Synthesis Agent',
    description: 'Drafts structured reports',
    icon: PenLine,
    activeColor: 'from-purple-600/20 to-purple-950/40 border-purple-500/40',
    ringColor: 'ring-purple-500/50',
  },
  {
    id: 'critiquer',
    label: 'Critic',
    role: 'Review Agent',
    description: 'Evaluates facts & quality',
    icon: ShieldCheck,
    activeColor: 'from-emerald-600/20 to-emerald-950/40 border-emerald-500/40',
    ringColor: 'ring-emerald-500/50',
  },
];

function getAgentStatus(
  agentId: string,
  steps: AgentStep[],
  isRunning: boolean,
): 'waiting' | 'running' | 'completed' {
  const agentSteps = steps.filter((s) => s.node === agentId);
  if (agentSteps.length === 0) return 'waiting';
  const lastStep = steps[steps.length - 1];
  if (isRunning && lastStep?.node === agentId) return 'running';
  return 'completed';
}

function getRunCount(agentId: string, steps: AgentStep[]): number {
  return steps.filter((s) => s.node === agentId).length;
}

const ResearchInsightsPanel: React.FC<Props> = ({ onClose }) => {
  const { activeSession } = useResearch();
  const steps = activeSession?.steps ?? [];
  const isRunning = activeSession?.status === 'running';
  const lastStep = steps[steps.length - 1];
  const progress = lastStep?.progress ?? 0;

  return (
    <div className="h-full flex flex-col bg-[#0D121F] border-l border-white/8 overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-4 border-b border-white/8">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-lg bg-purple-500/10 border border-purple-500/20 flex items-center justify-center">
            <Activity className="w-3.5 h-3.5 text-purple-400" />
          </div>
          <span className="font-semibold text-xs uppercase tracking-wider text-white/80 font-mono">
            Research Status
          </span>
        </div>
        {onClose && (
          <button
            onClick={onClose}
            className="md:hidden p-1.5 rounded-lg text-white/40 hover:text-white hover:bg-white/8 transition-all"
            aria-label="Close panel"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-5">
        {/* Overall progress meter */}
        {activeSession ? (
          <div className="p-4 rounded-2xl glass-card border border-white/10 shadow-sm">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-mono uppercase tracking-wider text-white/50">
                Pipeline Progress
              </span>
              <span className="text-xs font-mono font-bold text-cyan-300">
                {Math.round(progress * 100)}%
              </span>
            </div>
            <div className="h-2 rounded-full bg-white/6 overflow-hidden p-[1px] border border-white/8">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-blue-500 via-indigo-500 to-cyan-400"
                initial={{ width: '0%' }}
                animate={{ width: `${Math.round(progress * 100)}%` }}
                transition={{ duration: 0.5 }}
              />
            </div>
            <div className="flex items-center justify-between mt-3 text-xs text-white/40 font-mono">
              <span className="flex items-center gap-1.5">
                <span
                  className={`w-2 h-2 rounded-full ${
                    isRunning ? 'bg-blue-400 animate-ping' : 
                    activeSession.status === 'complete' ? 'bg-emerald-400' : 
                    activeSession.status === 'error' ? 'bg-rose-400' : 'bg-white/30'
                  }`}
                />
                <span className="capitalize text-white/70">
                  {isRunning ? 'Running Loop' : activeSession.status}
                </span>
              </span>
              <span>{steps.length} step{steps.length !== 1 ? 's' : ''} executed</span>
            </div>
          </div>
        ) : null}

        {/* Workflow Agent Cards */}
        <div className="space-y-3">
          <div className="flex items-center justify-between px-1">
            <p className="text-xs text-white/40 uppercase font-mono tracking-wider">
              Agent Workflow Stages
            </p>
            <span className="text-[10px] font-mono text-white/30">LangGraph Nodes</span>
          </div>

          <div className="space-y-2.5">
            {AGENTS.map((agent, i) => {
              const Icon = agent.icon;
              const status = getAgentStatus(agent.id, steps, isRunning);
              const runs = getRunCount(agent.id, steps);

              return (
                <motion.div
                  key={agent.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05, duration: 0.3 }}
                  className={`p-3.5 rounded-2xl border transition-all duration-300 ${
                    status === 'running'
                      ? agent.activeColor + ' ring-1 ' + agent.ringColor + ' shadow-glow'
                      : status === 'completed'
                      ? 'bg-white/4 border-white/10'
                      : 'bg-white/2 border-white/5 opacity-60'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div
                      className={`w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5 ${
                        status === 'running'
                          ? 'bg-blue-500/20 text-cyan-300 border border-blue-500/30'
                          : status === 'completed'
                          ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/20'
                          : 'bg-white/5 text-white/30 border border-white/10'
                      }`}
                    >
                      {status === 'running' ? (
                        <Loader2 className="w-4 h-4 animate-spin text-cyan-300" />
                      ) : status === 'completed' ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                      ) : (
                        <Icon className="w-4 h-4" />
                      )}
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <div>
                          <span className="text-sm font-bold text-white block leading-tight">
                            {agent.label}
                          </span>
                          <span className="text-[10px] text-white/35 font-mono block">
                            {agent.role}
                          </span>
                        </div>
                        <StatusBadge status={status} />
                      </div>
                      <p className="text-xs text-white/50 mt-1.5 leading-snug">
                        {agent.description}
                      </p>

                      {runs > 0 && (
                        <div className="flex items-center justify-between mt-2.5 pt-2 border-t border-white/5 text-[11px] font-mono text-white/30">
                          <span>Execution count:</span>
                          <span className="text-white/60 font-semibold">{runs} pass{runs !== 1 ? 'es' : ''}</span>
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Empty state when no active session */}
        {!activeSession && (
          <div className="flex flex-col items-center justify-center py-16 text-center border border-dashed border-white/8 rounded-2xl p-6">
            <Zap className="w-8 h-8 text-white/15 mb-3" />
            <p className="text-white/40 text-xs font-semibold">No Active Research Session</p>
            <p className="text-white/25 text-[11px] mt-1">
              Start a query to monitor live agent routing, retrieval, drafting, and critique.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

function StatusBadge({ status }: { status: 'waiting' | 'running' | 'completed' }) {
  if (status === 'running') {
    return (
      <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-blue-500/20 text-cyan-300 border border-blue-500/30 font-mono font-semibold animate-pulse">
        Running
      </span>
    );
  }
  if (status === 'completed') {
    return (
      <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 font-mono font-semibold">
        Completed
      </span>
    );
  }
  return (
    <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-white/5 text-white/30 border border-white/10 font-mono">
      Waiting
    </span>
  );
}

export default ResearchInsightsPanel;

