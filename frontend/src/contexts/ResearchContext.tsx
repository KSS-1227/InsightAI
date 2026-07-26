// src/contexts/ResearchContext.tsx
import React, {
  createContext,
  useContext,
  useState,
  useCallback,
  useRef,
} from 'react';
import type { ResearchSession, AgentStep, ResearchReport } from '../types';
import { streamResearch } from '../services/api';
import { nanoid } from '../utils/nanoid';

interface ResearchContextValue {
  sessions: ResearchSession[];
  activeSession: ResearchSession | null;
  startResearch: (topic: string, maxIterations?: number) => void;
  stopResearch: () => void;
  clearSessions: () => void;
  setActiveSession: (id: string) => void;
}

const ResearchContext = createContext<ResearchContextValue>({
  sessions: [],
  activeSession: null,
  startResearch: () => undefined,
  stopResearch: () => undefined,
  clearSessions: () => undefined,
  setActiveSession: () => undefined,
});

const STORAGE_KEY = 'insightai-sessions';

function loadSessions(): ResearchSession[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as ResearchSession[]) : [];
  } catch {
    return [];
  }
}

function saveSessions(sessions: ResearchSession[]) {
  try {
    // Keep latest 20 sessions
    const trimmed = sessions.slice(-20);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(trimmed));
  } catch {
    // storage full — ignore
  }
}

export const ResearchProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [sessions, setSessions] = useState<ResearchSession[]>(loadSessions);
  const [activeId, setActiveId] = useState<string | null>(null);
  const stopRef = useRef<(() => void) | null>(null);

  const activeSession =
    sessions.find((s) => s.id === activeId) ?? null;

  const upsertSession = useCallback((updated: ResearchSession) => {
    setSessions((prev) => {
      const idx = prev.findIndex((s) => s.id === updated.id);
      const next =
        idx >= 0
          ? [...prev.slice(0, idx), updated, ...prev.slice(idx + 1)]
          : [...prev, updated];
      saveSessions(next);
      return next;
    });
  }, []);

  const startResearch = useCallback(
    (topic: string, maxIterations = 15) => {
      if (stopRef.current) stopRef.current();

      const id = nanoid();
      const session: ResearchSession = {
        id,
        topic,
        timestamp: new Date().toISOString(),
        steps: [],
        status: 'running',
      };

      upsertSession(session);
      setActiveId(id);

      const stop = streamResearch(topic, maxIterations, {
        onStep: (step: AgentStep) => {
          setSessions((prev) => {
            const idx = prev.findIndex((s) => s.id === id);
            if (idx < 0) return prev;
            const s = prev[idx];
            const updated: ResearchSession = {
              ...s,
              steps: [...s.steps, step],
              status: 'running',
            };
            const next = [
              ...prev.slice(0, idx),
              updated,
              ...prev.slice(idx + 1),
            ];
            saveSessions(next);
            return next;
          });
        },
        onComplete: (report: ResearchReport) => {
          setSessions((prev) => {
            const idx = prev.findIndex((s) => s.id === id);
            if (idx < 0) return prev;
            const s = prev[idx];
            const updated: ResearchSession = {
              ...s,
              report,
              status: 'complete',
            };
            const next = [
              ...prev.slice(0, idx),
              updated,
              ...prev.slice(idx + 1),
            ];
            saveSessions(next);
            return next;
          });
        },
        onError: (message: string) => {
          setSessions((prev) => {
            const idx = prev.findIndex((s) => s.id === id);
            if (idx < 0) return prev;
            const s = prev[idx];
            const updated: ResearchSession = {
              ...s,
              status: 'error',
              error: message,
            };
            const next = [
              ...prev.slice(0, idx),
              updated,
              ...prev.slice(idx + 1),
            ];
            saveSessions(next);
            return next;
          });
        },
      });

      stopRef.current = stop;
    },
    [upsertSession],
  );

  const stopResearch = useCallback(() => {
    if (stopRef.current) {
      stopRef.current();
      stopRef.current = null;
    }
    if (activeId) {
      setSessions((prev) => {
        const idx = prev.findIndex((s) => s.id === activeId);
        if (idx < 0) return prev;
        const s = prev[idx];
        if (s.status !== 'running') return prev;
        const updated = { ...s, status: 'error' as const, error: 'Stopped by user.' };
        const next = [...prev.slice(0, idx), updated, ...prev.slice(idx + 1)];
        saveSessions(next);
        return next;
      });
    }
  }, [activeId]);

  const clearSessions = useCallback(() => {
    setSessions([]);
    setActiveId(null);
    localStorage.removeItem(STORAGE_KEY);
  }, []);

  const setActiveSession = useCallback((id: string) => {
    setActiveId(id);
  }, []);

  return (
    <ResearchContext.Provider
      value={{
        sessions,
        activeSession,
        startResearch,
        stopResearch,
        clearSessions,
        setActiveSession,
      }}
    >
      {children}
    </ResearchContext.Provider>
  );
};

export const useResearch = () => useContext(ResearchContext);
