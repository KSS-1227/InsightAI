// src/pages/HomePage.tsx
import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ChevronDown,
  Brain,
  ShieldCheck,
  Lightbulb,
  BookOpen,
  BarChart3,
  Layers,
  Sparkles,
  Search,
  PenLine,
  Zap,
} from 'lucide-react';
import FloatingOrbs from '../components/FloatingOrbs';

const FEATURES = [
  {
    icon: Brain,
    title: 'Multi-Agent Collaboration',
    desc: 'Four autonomous AI agents work synchronously in a dynamic loop to perform deep research and report synthesis.',
    color: 'from-blue-500/20 to-indigo-500/10 border-blue-500/30 text-blue-400',
    glow: 'shadow-glow',
  },
  {
    icon: ShieldCheck,
    title: 'Evidence & Fact Verification',
    desc: 'The Critic agent rigorously scrutinizes every claim and citation to prevent hallucination and guarantee accuracy.',
    color: 'from-emerald-500/20 to-teal-500/10 border-emerald-500/30 text-emerald-400',
    glow: 'shadow-glow-cyan',
  },
  {
    icon: Lightbulb,
    title: 'Transparent Reasoning',
    desc: 'Real-time state streaming lets you watch each decision, source search, draft iteration, and approval step.',
    color: 'from-amber-500/20 to-orange-500/10 border-amber-500/30 text-amber-400',
    glow: '',
  },
  {
    icon: BookOpen,
    title: 'Live Web Intelligence',
    desc: 'Integrated with Tavily Search API to pull up-to-the-minute web facts, statistical data, and direct citations.',
    color: 'from-cyan-500/20 to-blue-500/10 border-cyan-500/30 text-cyan-400',
    glow: '',
  },
  {
    icon: BarChart3,
    title: 'Structured Reports',
    desc: 'Get formatted executive summaries, inline markdown tables, syntax-highlighted code blocks, and source links.',
    color: 'from-purple-500/20 to-pink-500/10 border-purple-500/30 text-purple-400',
    glow: 'shadow-glow-purple',
  },
  {
    icon: Layers,
    title: 'Persistent Session Memory',
    desc: 'Session history is preserved locally — switch between past topics, compare revisions, and export anytime.',
    color: 'from-indigo-500/20 to-violet-500/10 border-indigo-500/30 text-indigo-400',
    glow: '',
  },
];

const PIPELINE_STEPS = [
  {
    step: '01',
    agent: 'Planner (Supervisor)',
    role: 'Orchestration & Planning',
    desc: 'Analyzes the prompt, determines missing details, and conditionally routes tasks between search, writing, and review.',
    icon: Brain,
    color: 'border-blue-500/40 bg-blue-500/5 text-blue-400',
    badge: 'bg-blue-500/20 text-blue-400 border border-blue-500/30',
  },
  {
    step: '02',
    agent: 'Researcher',
    role: 'Live Web Retrieval',
    desc: 'Queries Tavily search for authoritative sources, extracts facts, and organizes findings for the writer.',
    icon: Search,
    color: 'border-cyan-500/40 bg-cyan-500/5 text-cyan-400',
    badge: 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30',
  },
  {
    step: '03',
    agent: 'Writer',
    role: 'Report Synthesis',
    desc: 'Drafts detailed, evidence-grounded reports formatted with executive summaries, findings, and conclusion takeaways.',
    icon: PenLine,
    color: 'border-purple-500/40 bg-purple-500/5 text-purple-400',
    badge: 'bg-purple-500/20 text-purple-400 border border-purple-500/30',
  },
  {
    step: '04',
    agent: 'Critic',
    role: 'Quality & Fact Review',
    desc: 'Evaluates drafts across clarity, factual grounding, and structure — approving or requiring targeted revisions.',
    icon: ShieldCheck,
    color: 'border-emerald-500/40 bg-emerald-500/5 text-emerald-400',
    badge: 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30',
  },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const HomePage: React.FC = () => {
  return (
    <div className="relative overflow-hidden">
      {/* Background radial glow */}
      <div className="pointer-events-none absolute inset-0 bg-hero-glow" />
      <FloatingOrbs />

      {/* ---------------------------------------------------------------- */}
      {/* HERO                                                             */}
      {/* ---------------------------------------------------------------- */}
      <section className="relative min-h-[calc(100vh-5rem)] flex flex-col items-center justify-center px-4 py-20 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto flex flex-col items-center"
        >
          {/* Top Pill Badge */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full glass-light text-xs sm:text-sm text-white/80 mb-8 border border-white/10 shadow-sm"
          >
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
            </span>
            <span className="font-medium text-white/90">Autonomous LangGraph Agent Architecture</span>
            <span className="text-white/30">|</span>
            <span className="text-blue-400 font-mono text-xs">FastAPI + SSE</span>
          </motion.div>

          {/* Title */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="text-6xl sm:text-7xl lg:text-8xl font-black leading-[1.05] tracking-tight mb-6"
          >
            <span className="gradient-text">InsightAI</span>
          </motion.h1>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="text-2xl sm:text-3xl lg:text-4xl text-white/90 font-semibold mb-3 tracking-tight"
          >
            Autonomous Multi-Agent Research &amp; Fact Verification System
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="text-base sm:text-lg text-white/50 max-w-2xl font-normal leading-relaxed mb-10"
          >
            Transform complex questions into publication-ready research reports. 
            Coordinated AI agents research, draft, fact-check, and refine with full explainability.
          </motion.p>

          {/* Large CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto"
          >
            <Link
              to="/research"
              className="w-full sm:w-auto btn-primary text-base px-8 py-4 shadow-glow hover:shadow-glow-purple text-white font-semibold rounded-2xl group flex items-center justify-center gap-3 transition-all duration-300"
            >
              <Sparkles className="w-5 h-5 text-cyan-300 group-hover:rotate-12 transition-transform duration-300" />
              <span>Start Research</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
            </Link>
            <a
              href="#features"
              className="w-full sm:w-auto btn-secondary text-base px-7 py-4 text-white/80 hover:text-white rounded-2xl flex items-center justify-center gap-2 border border-white/10 hover:border-white/20 transition-all duration-200"
            >
              <span>Explore Features</span>
              <ChevronDown className="w-4 h-4 text-white/50" />
            </a>
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/30"
        >
          <span className="text-[10px] tracking-widest uppercase font-mono">Scroll to explore</span>
          <motion.div
            animate={{ y: [0, 5, 0] }}
            transition={{ repeat: Infinity, duration: 1.8 }}
          >
            <ChevronDown className="w-4 h-4" />
          </motion.div>
        </motion.div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* FEATURES SECTION                                                 */}
      {/* ---------------------------------------------------------------- */}
      <section id="features" className="relative py-28 px-4 border-t border-white/5 bg-[#07090E]/60">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-semibold uppercase tracking-wider mb-4">
              <Zap className="w-3.5 h-3.5" /> Key Capabilities
            </div>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight mb-4 text-white">
              Built for Serious Autonomous Research
            </h2>
            <p className="text-white/50 text-base sm:text-lg max-w-2xl mx-auto">
              Our state-of-the-art multi-agent workflow automates information retrieval, evidence evaluation, report composition, and critique.
            </p>
          </motion.div>

          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {FEATURES.map(({ icon: Icon, title, desc, color, glow }) => (
              <motion.div
                key={title}
                variants={fadeUp}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className={`glass-card p-7 rounded-2xl border transition-all duration-300 group ${color} ${
                  glow ? 'hover:' + glow : ''
                }`}
              >
                <div
                  className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center mb-5 group-hover:scale-110 group-hover:border-white/20 transition-all duration-300"
                >
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-lg text-white mb-2.5 group-hover:text-blue-300 transition-colors">
                  {title}
                </h3>
                <p className="text-white/60 text-sm leading-relaxed">{desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* AGENT PIPELINE SHOWCASE                                          */}
      {/* ---------------------------------------------------------------- */}
      <section className="relative py-28 px-4 border-t border-white/5">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 text-xs font-semibold uppercase tracking-wider mb-4">
              <Brain className="w-3.5 h-3.5" /> Workflow Architecture
            </div>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight mb-4 text-white">
              The 4-Stage Agent Pipeline
            </h2>
            <p className="text-white/50 text-base sm:text-lg max-w-xl mx-auto">
              Each specialized agent operates autonomously within the LangGraph state loop to guarantee rigorous reports.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {PIPELINE_STEPS.map(({ step, agent, role, desc, icon: Icon, color, badge }, i) => (
              <motion.div
                key={agent}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className={`glass-card p-6 rounded-2xl border ${color} hover:border-white/20 transition-all duration-300 flex flex-col justify-between`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className={`px-2.5 py-1 rounded-lg text-xs font-bold font-mono ${badge}`}>
                        {step}
                      </div>
                      <h3 className="font-bold text-white text-lg">{agent}</h3>
                    </div>
                    <div className="w-9 h-9 rounded-xl bg-white/5 flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>
                  <p className="text-xs text-white/40 uppercase font-mono tracking-wider mb-2">
                    {role}
                  </p>
                  <p className="text-white/60 text-sm leading-relaxed">{desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* CTA BANNER                                                       */}
      {/* ---------------------------------------------------------------- */}
      <section className="relative py-24 px-4 border-t border-white/5 bg-gradient-to-b from-transparent to-[#07090E]">
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto text-center glass-card rounded-3xl p-10 sm:p-14 border border-white/10 shadow-card relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />

          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">
            Ready to Generate Deep Research?
          </h2>
          <p className="text-white/60 text-base sm:text-lg mb-8 max-w-xl mx-auto">
            Input any research query or thesis topic. Experience the power of autonomous AI agents collaborating in real time.
          </p>
          <Link
            to="/research"
            className="btn-primary text-base px-9 py-4 shadow-glow font-semibold rounded-xl inline-flex items-center gap-3"
          >
            <Sparkles className="w-5 h-5 text-cyan-300" />
            <span>Launch Research System</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 border-t border-white/5 text-center bg-[#05070B]">
        <p className="text-white/30 text-xs sm:text-sm font-mono">
          InsightAI MVP · Autonomous Multi-Agent Research System
        </p>
      </footer>
    </div>
  );
};

export default HomePage;

