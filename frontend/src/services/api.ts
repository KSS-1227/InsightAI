// src/services/api.ts
//
// All HTTP communication with the InsightAI FastAPI backend.
// Base URL is read from the VITE_API_URL environment variable.
// Never hardcode URLs — use the env var.

import axios from 'axios';
import type { AgentStep, ResearchReport } from '../types';

const BASE_URL = (import.meta.env.VITE_API_URL as string | undefined) || 'http://localhost:8000';

// ---------------------------------------------------------------------------
// Axios instance (for simple JSON endpoints)
// ---------------------------------------------------------------------------
export const http = axios.create({
  baseURL: BASE_URL,
  timeout: 300_000, // 5 min — research runs can be slow
  headers: { 'Content-Type': 'application/json' },
});

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export interface ApiHealth {
  status: string;
  version: string;
  api_keys_present: boolean;
}

/** Shape returned by POST /research (sync) */
export interface SyncResearchResponse {
  answer: string;
  report: string;
  sources: string[];
  revision_number: number;
  word_count: number;
  char_count: number;
}

export interface StreamCallbacks {
  onStep: (step: AgentStep) => void;
  onComplete: (report: ResearchReport) => void;
  onError: (message: string) => void;
}

// ---------------------------------------------------------------------------
// Health check
// ---------------------------------------------------------------------------
export async function checkHealth(): Promise<ApiHealth> {
  const { data } = await http.get<ApiHealth>('/health');
  return data;
}

// ---------------------------------------------------------------------------
// Streaming research — POST /research/stream (SSE)
// ---------------------------------------------------------------------------
export function streamResearch(
  topic: string,
  maxIterations: number,
  callbacks: StreamCallbacks,
): () => void {
  let aborted = false;

  const run = async () => {
    try {
      const response = await fetch(`${BASE_URL}/research/stream`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        // Send both `query` (new schema) and `topic` (old schema) for compat
        body: JSON.stringify({ query: topic, topic, max_iterations: maxIterations }),
      });

      if (!response.ok) {
        const text = await response.text();
        callbacks.onError(`Server error ${response.status}: ${text}`);
        return;
      }

      const reader = response.body?.getReader();
      if (!reader) {
        callbacks.onError('No response body from server.');
        return;
      }

      const decoder = new TextDecoder();
      let buffer = '';

      while (!aborted) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split('\n');
        buffer = lines.pop() ?? '';

        let eventType = '';
        for (const line of lines) {
          if (line.startsWith('event: ')) {
            eventType = line.slice(7).trim();
          } else if (line.startsWith('data: ')) {
            const raw = line.slice(6).trim();
            if (!raw) continue;
            try {
              const payload = JSON.parse(raw);
              if (eventType === 'step') {
                callbacks.onStep(payload as AgentStep);
              } else if (eventType === 'complete') {
                // Map new schema (report) to legacy ResearchReport shape (draft)
                const report: ResearchReport = {
                  draft: payload.draft ?? payload.report ?? '',
                  revision_number: payload.revision_number ?? 0,
                  research_count: payload.research_count ?? (payload.sources?.length ?? 0),
                  word_count: payload.word_count ?? 0,
                  char_count: payload.char_count ?? 0,
                  research_findings: payload.research_findings ?? payload.sources ?? [],
                };
                callbacks.onComplete(report);
                return;
              } else if (eventType === 'error') {
                callbacks.onError(payload.message ?? 'Unknown error');
                return;
              }
            } catch {
              // ignore malformed frames
            }
            eventType = '';
          }
        }
      }
    } catch (err: unknown) {
      if (!aborted) {
        const msg = err instanceof Error ? err.message : 'Network error';
        callbacks.onError(msg);
      }
    }
  };

  run();
  return () => { aborted = true; };
}

// ---------------------------------------------------------------------------
// Sync research — POST /research
// ---------------------------------------------------------------------------
export async function researchSync(
  topic: string,
  maxIterations = 15,
): Promise<SyncResearchResponse> {
  const { data } = await http.post<SyncResearchResponse>('/research', {
    query: topic,
    topic,                        // backward-compat
    max_iterations: maxIterations,
  });
  return data;
}

// ---------------------------------------------------------------------------
// Chat — POST /chat  (stub, returns placeholder)
// ---------------------------------------------------------------------------
export async function sendChatMessage(
  message: string,
  sessionId?: string,
): Promise<{ status: string; message: string }> {
  const { data } = await http.post('/chat', { message, session_id: sessionId });
  return data;
}

// ---------------------------------------------------------------------------
// History — GET /history  (stub)
// ---------------------------------------------------------------------------
export async function fetchHistory(): Promise<{ items: unknown[]; total: number }> {
  const { data } = await http.get('/history');
  return data;
}
