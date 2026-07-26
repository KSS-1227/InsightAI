// src/types/index.ts

export type AgentName = 'supervisor' | 'researcher' | 'writer' | 'critiquer';
export type AgentStatus = 'waiting' | 'running' | 'completed' | 'error';

export interface AgentStep {
  step: number;
  node: AgentName;
  progress: number;
  // supervisor fields
  next_step?: string;
  task?: string;
  // researcher fields
  findings_count?: number;
  latest_finding?: string;
  // writer fields
  revision?: number;
  draft_length?: number;
  draft_preview?: string;
  // critiquer fields
  approved?: boolean;
  critique_preview?: string;
}

export interface ResearchReport {
  draft: string;
  revision_number: number;
  research_count: number;
  word_count: number;
  char_count: number;
  research_findings: string[];
}

export interface ResearchSession {
  id: string;
  topic: string;
  timestamp: string;
  report?: ResearchReport;
  steps: AgentStep[];
  status: 'idle' | 'running' | 'complete' | 'error';
  error?: string;
}

export interface AgentCardInfo {
  id: AgentName;
  label: string;
  description: string;
  icon: string;
  color: string;
}

export type Theme = 'dark' | 'light';
