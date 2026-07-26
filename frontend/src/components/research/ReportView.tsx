// src/components/research/ReportView.tsx
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import ReactMarkdown from 'react-markdown';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { oneDark } from 'react-syntax-highlighter/dist/esm/styles/prism';
import {
  Download,
  Copy,
  CheckCheck,
  FileText,
  BookOpen,
  BarChart3,
  ShieldCheck,
} from 'lucide-react';
import type { ResearchReport } from '../../types';

interface Props {
  report: ResearchReport;
  topic: string;
}

const TABS = [
  { id: 'report', label: 'Executive Report', icon: FileText },
  { id: 'sources', label: 'Sources & Evidence', icon: BookOpen },
  { id: 'stats', label: 'Metrics & Quality', icon: BarChart3 },
] as const;

type Tab = (typeof TABS)[number]['id'];

const ReportView: React.FC<Props> = ({ report, topic }) => {
  const [tab, setTab] = useState<Tab>('report');
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(report.draft);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const blob = new Blob([report.draft], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `InsightAI_${topic.replace(/\s+/g, '_').slice(0, 30)}.md`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="rounded-2xl glass-card border border-white/10 shadow-card overflow-hidden">
      {/* Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-4 bg-[#0D121F] border-b border-white/8">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs uppercase font-mono tracking-wider text-emerald-400 font-bold">
                Verified Final Output
              </span>
              <span className="px-1.5 py-0.5 text-[10px] rounded bg-emerald-500/10 text-emerald-300 font-mono border border-emerald-500/20">
                Critic Approved
              </span>
            </div>
            <p className="text-xs text-white/50">
              {report.word_count.toLocaleString()} words · {report.revision_number} revision round(s)
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleCopy}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-medium text-white/70 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 transition-all focus:outline-none"
            aria-label="Copy report content"
          >
            {copied ? (
              <CheckCheck className="w-4 h-4 text-emerald-400" />
            ) : (
              <Copy className="w-4 h-4 text-white/60" />
            )}
            <span>{copied ? 'Copied!' : 'Copy Markdown'}</span>
          </button>

          <button
            onClick={handleDownload}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-medium text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 shadow-glow transition-all focus:outline-none"
            aria-label="Export report as markdown"
          >
            <Download className="w-4 h-4 text-cyan-300" />
            <span>Export Report</span>
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-white/8 bg-black/30 px-6">
        {TABS.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => setTab(id)}
            className={`flex items-center gap-2 px-5 py-3.5 text-xs sm:text-sm font-medium border-b-2 transition-all duration-200 focus:outline-none font-mono ${
              tab === id
                ? 'text-white border-blue-500 font-semibold bg-white/3'
                : 'text-white/40 border-transparent hover:text-white/70 hover:bg-white/2'
            }`}
            aria-selected={tab === id}
          >
            <Icon className={`w-4 h-4 ${tab === id ? 'text-blue-400' : 'text-white/30'}`} />
            {label}
          </button>
        ))}
      </div>

      {/* Content Container */}
      <div className="p-6 bg-[#07090E]/60">
        {tab === 'report' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="markdown-body max-w-none text-white/80"
          >
            <ReactMarkdown
              components={{
                code({ node, inline, className, children, ...props }: any) {
                  const match = /language-(\w+)/.exec(className || '');
                  return !inline && match ? (
                    <SyntaxHighlighter
                      style={oneDark as any}
                      language={match[1]}
                      PreTag="div"
                      className="!rounded-xl !text-sm !my-4 !border !border-white/10"
                      {...props}
                    >
                      {String(children).replace(/\n$/, '')}
                    </SyntaxHighlighter>
                  ) : (
                    <code className={className} {...props}>
                      {children}
                    </code>
                  );
                },
              }}
            >
              {report.draft}
            </ReactMarkdown>
          </motion.div>
        )}

        {tab === 'sources' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-4"
          >
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-bold text-white font-mono uppercase tracking-wider">
                Extracted Evidence &amp; Findings ({report.research_findings.length})
              </h3>
              <span className="text-xs text-white/40 font-mono">Tavily Web Search</span>
            </div>

            {report.research_findings.length === 0 ? (
              <p className="text-white/30 text-sm italic">No external web sources were recorded during this execution.</p>
            ) : (
              <div className="grid gap-3">
                {report.research_findings.map((finding, i) => (
                  <div
                    key={i}
                    className="p-4 rounded-xl bg-white/4 border border-white/8 hover:border-white/15 transition-colors"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[11px] font-mono font-bold text-cyan-300 px-2 py-0.5 rounded bg-cyan-500/10 border border-cyan-500/20">
                        Evidence #{i + 1}
                      </span>
                    </div>
                    <p className="text-sm text-white/70 leading-relaxed font-sans">
                      {finding}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </motion.div>
        )}

        {tab === 'stats' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="grid grid-cols-2 sm:grid-cols-4 gap-4"
          >
            {[
              { label: 'Word Count', value: report.word_count.toLocaleString(), sub: 'Target: 900 - 1400', color: 'text-blue-400' },
              { label: 'Character Count', value: report.char_count.toLocaleString(), sub: 'Raw Text Output', color: 'text-indigo-400' },
              { label: 'Critique Revisions', value: report.revision_number, sub: 'Quality Passes', color: 'text-purple-400' },
              { label: 'Sources Processed', value: report.research_count, sub: 'Verified Sources', color: 'text-emerald-400' },
            ].map(({ label, value, sub, color }) => (
              <div
                key={label}
                className="p-5 rounded-xl bg-white/4 border border-white/8 text-center flex flex-col justify-between"
              >
                <div>
                  <p className={`text-3xl font-extrabold font-mono ${color}`}>{value}</p>
                  <p className="text-xs font-semibold text-white/90 mt-1">{label}</p>
                </div>
                <p className="text-[10px] font-mono text-white/30 mt-3 pt-2 border-t border-white/5">{sub}</p>
              </div>
            ))}
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default ReportView;

