// src/components/research/EmptyState.tsx
import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ArrowRight, Compass } from 'lucide-react';

const SUGGESTIONS = [
  'Impact of quantum computing on modern cybersecurity & cryptography',
  'Autonomous multi-agent LLM systems in clinical healthcare',
  'CRISPR gene-editing technology: 2026 breakthroughs & bioethics',
  'Global renewable energy grid transitions & battery storage outlook',
  'Geopolitical & economic implications of frontier AI regulation',
];

interface Props {
  onSelect: (q: string) => void;
}

const EmptyState: React.FC<Props> = ({ onSelect }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5 }}
    className="flex flex-col items-center justify-center py-12 text-center"
  >
    {/* Glowing icon */}
    <div className="relative mb-6">
      <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-blue-500 to-indigo-600 blur-2xl opacity-40 scale-125" />
      <div className="relative w-20 h-20 rounded-3xl bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-600 p-[1px] shadow-glow">
        <div className="w-full h-full bg-[#0D121F] rounded-[23px] flex items-center justify-center">
          <Sparkles className="w-9 h-9 text-cyan-300 animate-pulse" />
        </div>
      </div>
    </div>

    <h2 className="text-3xl font-extrabold text-white mb-3 tracking-tight">
      What research question would you like to explore?
    </h2>
    <p className="text-white/50 text-sm sm:text-base mb-10 max-w-lg leading-relaxed">
      Our autonomous multi-agent pipeline will gather live web evidence, compose a structured report, and fact-check every claim.
    </p>

    {/* Suggestion chips */}
    <div className="w-full max-w-2xl space-y-2.5">
      <div className="flex items-center justify-center gap-2 text-xs font-mono uppercase tracking-wider text-white/40 mb-4">
        <Compass className="w-4 h-4 text-blue-400" />
        <span>Suggested Deep Research Queries</span>
      </div>
      {SUGGESTIONS.map((q, idx) => (
        <motion.button
          key={q}
          onClick={() => onSelect(q)}
          whileHover={{ x: 4, transition: { duration: 0.15 } }}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: idx * 0.05, duration: 0.3 }}
          className="w-full flex items-center justify-between px-5 py-3.5 rounded-2xl glass-card hover:bg-white/6 border border-white/8 hover:border-blue-500/40 text-left text-xs sm:text-sm text-white/80 hover:text-white transition-all duration-200 group focus:outline-none shadow-sm"
        >
          <span className="leading-snug pr-4 font-medium">{q}</span>
          <div className="w-7 h-7 rounded-lg bg-blue-500/10 border border-blue-500/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center flex-shrink-0">
            <ArrowRight className="w-3.5 h-3.5 text-blue-400" />
          </div>
        </motion.button>
      ))}
    </div>
  </motion.div>
);

export default EmptyState;

