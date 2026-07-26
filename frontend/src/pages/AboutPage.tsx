// src/pages/AboutPage.tsx
import React from 'react';
import { motion } from 'framer-motion';
import {
  Brain,
  Search,
  PenLine,
  ShieldCheck,
  Globe,
  Code2,
  Layers,
  ArrowRight,
  Sparkles,
  Cpu,
} from 'lucide-react';
import { Link } from 'react-router-dom';

const STACK = [
  { label: 'LangGraph', desc: 'Stateful multi-agent orchestration loop', color: 'text-blue-400' },
  { label: 'LangChain', desc: 'LLM application framework & prompts', color: 'text-blue-400' },
  { label: 'Together AI', desc: 'Mixtral-8x7B inference backend', color: 'text-purple-400' },
  { label: 'Tavily Search', desc: 'Real-time web intelligence & citations', color: 'text-cyan-400' },
  { label: 'FastAPI', desc: 'Python async REST + SSE streaming server', color: 'text-emerald-400' },
  { label: 'React 18 + Vite', desc: 'Frontend with TypeScript & Tailwind', color: 'text-amber-400' },
];

const AGENTS = [
  {
    icon: Brain,
    label: 'Supervisor (Planner)',
    desc: 'Orchestrates the workflow via conditional routing. Analyzes the question state, decides which agent runs next, and terminates when approved.',
    color: 'from-blue-500/20 to-transparent border-blue-500/30',
    badge: 'bg-blue-500/20 text-blue-400 border border-blue-500/30',
  },
  {
    icon: Search,
    label: 'Researcher',
    desc: 'Retrieves live web intelligence using Tavily Search, extracts authoritative facts, and structures raw findings for report drafting.',
    color: 'from-cyan-500/20 to-transparent border-cyan-500/30',
    badge: 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30',
  },
  {
    icon: PenLine,
    label: 'Writer',
    desc: 'Synthesizes all gathered evidence into a structured 900–1,400 word report with executive summaries, findings, tables, and takeaways.',
    color: 'from-purple-500/20 to-transparent border-purple-500/30',
    badge: 'bg-purple-500/20 text-purple-400 border border-purple-500/30',
  },
  {
    icon: ShieldCheck,
    label: 'Critic',
    desc: 'Reviews the report draft across key quality dimensions — coverage, factual evidence, structure, and actionability — driving revisions until quality meets standards.',
    color: 'from-emerald-500/20 to-transparent border-emerald-500/30',
    badge: 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30',
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
};

const AboutPage: React.FC = () => {
  return (
    <div className="min-h-screen px-4 py-16 bg-[#07090E]">
      <div className="max-w-4xl mx-auto space-y-20">
        {/* Hero Banner */}
        <motion.div
          initial="hidden"
          animate="show"
          variants={fadeUp}
          transition={{ duration: 0.6 }}
          className="text-center flex flex-col items-center"
        >
          <div className="relative w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-600 p-[1px] shadow-glow mb-6">
            <div className="w-full h-full bg-[#0D121F] rounded-[15px] flex items-center justify-center">
              <Cpu className="w-8 h-8 text-blue-400" />
            </div>
          </div>
          <h1 className="text-4xl sm:text-5xl font-black text-white mb-4 tracking-tight">
            About <span className="gradient-text">InsightAI</span>
          </h1>
          <p className="text-white/60 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            InsightAI is an autonomous multi-agent research assistant powered by LangGraph.
            Multiple specialized AI agents collaborate in a stateful loop to research, synthesize, and fact-check publication-grade reports.
          </p>
        </motion.div>

        {/* How it works */}
        <motion.section
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={{ show: { transition: { staggerChildren: 0.1 } } }}
        >
          <motion.div variants={fadeUp} className="text-center mb-10">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              The Autonomous Pipeline
            </h2>
            <p className="text-white/40 text-sm mt-1">Four specialized agents executing within a LangGraph state graph</p>
          </motion.div>

          <div className="grid sm:grid-cols-2 gap-5">
            {AGENTS.map(({ icon: Icon, label, desc, color, badge }) => (
              <motion.div
                key={label}
                variants={fadeUp}
                className={`glass-card p-6 rounded-2xl border ${color} hover:border-white/20 transition-all`}
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${badge}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="font-bold text-white text-base">{label}</span>
                </div>
                <p className="text-xs sm:text-sm text-white/60 leading-relaxed">{desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Tech stack */}
        <motion.section
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={{ show: { transition: { staggerChildren: 0.08 } } }}
        >
          <motion.div variants={fadeUp} className="flex items-center gap-3 mb-8">
            <div className="w-8 h-8 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center">
              <Layers className="w-4 h-4 text-blue-400" />
            </div>
            <h2 className="text-2xl font-bold text-white tracking-tight">Technology Stack</h2>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {STACK.map(({ label, desc, color }) => (
              <motion.div
                key={label}
                variants={fadeUp}
                className="p-5 rounded-2xl glass-card border border-white/8 hover:border-white/15 transition-all"
              >
                <p className={`font-mono font-bold text-sm ${color}`}>{label}</p>
                <p className="text-xs text-white/40 mt-1.5 leading-snug">{desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* API Specification */}
        <motion.section
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={{ show: { transition: { staggerChildren: 0.1 } } }}
        >
          <motion.div variants={fadeUp} className="flex items-center gap-3 mb-6">
            <div className="w-8 h-8 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center">
              <Code2 className="w-4 h-4 text-cyan-400" />
            </div>
            <h2 className="text-2xl font-bold text-white tracking-tight">Backend API Endpoints</h2>
          </motion.div>

          <motion.div
            variants={fadeUp}
            className="rounded-2xl glass-card border border-white/8 overflow-hidden"
          >
            {[
              { method: 'GET', path: '/health', desc: 'Backend health check & API key verification' },
              { method: 'POST', path: '/research/stream', desc: 'Streaming SSE response delivering live agent steps' },
              { method: 'POST', path: '/research', desc: 'Synchronous REST endpoint returning completed report' },
            ].map(({ method, path, desc }, i) => (
              <div
                key={path}
                className={`flex flex-wrap items-center gap-4 px-6 py-4.5 ${
                  i < 2 ? 'border-b border-white/6' : ''
                }`}
              >
                <span
                  className={`text-xs font-bold px-2.5 py-1 rounded-md font-mono flex-shrink-0 ${
                    method === 'GET'
                      ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                      : 'bg-blue-500/20 text-cyan-300 border border-blue-500/30'
                  }`}
                >
                  {method}
                </span>
                <code className="text-sm text-white/80 font-mono flex-shrink-0">
                  {path}
                </code>
                <span className="text-xs text-white/40 ml-auto">
                  {desc}
                </span>
              </div>
            ))}
          </motion.div>
          <motion.p variants={fadeUp} className="text-xs text-white/30 mt-3.5 flex items-center gap-2 font-mono">
            <Globe className="w-3.5 h-3.5 text-blue-400" />
            Backend location is configured via <code className="bg-white/8 px-1.5 py-0.5 rounded text-cyan-300">VITE_API_URL</code> environment variable.
          </motion.p>
        </motion.section>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="text-center py-12 glass-card rounded-3xl border border-white/10 shadow-card p-8"
        >
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white mb-3">
            Experience Autonomous AI Research
          </h2>
          <p className="text-white/50 text-sm mb-8 max-w-md mx-auto">
            Input any research query to watch our agents research, write, and fact-check live.
          </p>
          <Link to="/research" className="btn-primary px-8 py-3.5 text-sm font-semibold rounded-xl inline-flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-cyan-300" />
            <span>Launch Research Workspace</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </div>
    </div>
  );
};

export default AboutPage;

