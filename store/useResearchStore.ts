import { create } from 'zustand';

export interface ResearchProgressLog {
  id: string;
  timestamp: string;
  step: 'planning' | 'searching' | 'scraping' | 'synthesizing' | 'complete';
  message: string;
}

interface ResearchState {
  isActive: boolean;
  logs: ResearchProgressLog[];
  generatedDocument: string | null;
  setIsActive: (status: boolean) => void;
  addLog: (log: Omit<ResearchProgressLog, 'id' | 'timestamp'>) => void;
  setGeneratedDocument: (doc: string) => void;
  reset: () => void;
}

export const useResearchStore = create<ResearchState>((set) => ({
  isActive: false,
  logs: [],
  generatedDocument: null,
  setIsActive: (status) => set({ isActive: status }),
  addLog: (log) => set((state) => ({
    logs: [
      ...state.logs,
      {
        ...log,
        id: crypto.randomUUID(),
        timestamp: new Date().toISOString()
      }
    ]
  })),
  setGeneratedDocument: (doc) => set({ generatedDocument: doc }),
  reset: () => set({ isActive: false, logs: [], generatedDocument: null }),
}));
