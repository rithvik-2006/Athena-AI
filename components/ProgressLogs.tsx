"use client";

import { useEffect, useRef } from 'react';
import { useResearchStore, ResearchProgressLog } from '@/store/useResearchStore';
import { Brain, Search, Database, PenTool, CheckCircle, AlertCircle } from 'lucide-react';
import { clsx } from 'clsx';

function getIconForStep(step: ResearchProgressLog['step']) {
  switch (step) {
    case 'planning': return <Brain className="w-4 h-4 text-blue-400" />;
    case 'searching': return <Search className="w-4 h-4 text-purple-400" />;
    case 'scraping': return <Database className="w-4 h-4 text-yellow-400" />;
    case 'synthesizing': return <PenTool className="w-4 h-4 text-orange-400" />;
    case 'complete': return <CheckCircle className="w-4 h-4 text-green-400" />;
    default: return <AlertCircle className="w-4 h-4 text-gray-400" />;
  }
}

export function ProgressLogs() {
  const { logs } = useResearchStore();
  const endOfLogsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endOfLogsRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logs]);

  return (
    <div className="flex flex-col bg-slate-950 rounded-xl border border-slate-800 p-4 h-full max-h-[800px] overflow-y-auto font-mono text-sm shadow-xl">
      <div className="flex items-center gap-2 border-b border-slate-800 pb-3 mb-3 text-slate-400 font-semibold tracking-wider text-xs uppercase">
        <Database className="w-4 h-4" />
        Agent Terminal
      </div>
      
      <div className="flex flex-col gap-3">
        {logs.map((log) => (
          <div key={log.id} className="flex items-start gap-3 animate-in fade-in slide-in-from-bottom-2 duration-300">
            <div className="mt-0.5 shrink-0 bg-slate-900 rounded-md p-1.5 border border-slate-800">
              {getIconForStep(log.step)}
            </div>
            <div className="flex flex-col min-w-0">
              <span className="text-slate-300 break-words leading-relaxed">
                {log.message}
              </span>
              <span className="text-xs text-slate-600 mt-1">
                {new Date(log.timestamp).toLocaleTimeString([], { hour12: false, hour: '2-digit', minute:'2-digit', second:'2-digit' })}
              </span>
            </div>
          </div>
        ))}
        {logs.length === 0 && (
          <div className="text-slate-500 italic text-center py-8">
            System ready. Awaiting prompt...
          </div>
        )}
        <div ref={endOfLogsRef} />
      </div>
    </div>
  );
}
