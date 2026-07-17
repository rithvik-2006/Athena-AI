"use client";

import { useEffect, useRef } from 'react';
import { useResearchStore, ResearchProgressLog } from '@/store/useResearchStore';
import { Brain, Search, Database, PenTool, CheckCircle, AlertCircle, Activity } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

function getIconForStep(step: ResearchProgressLog['step'], isLatest: boolean) {
  const color = isLatest ? 'var(--white)' : 'var(--secondary-white)';
  const size = "w-3.5 h-3.5";
  switch (step) {
    case 'planning': return <Brain className={size} style={{ color }} />;
    case 'searching': return <Search className={size} style={{ color }} />;
    case 'scraping': return <Database className={size} style={{ color }} />;
    case 'synthesizing': return <PenTool className={size} style={{ color }} />;
    case 'complete': return <CheckCircle className={size} style={{ color }} />;
    default: return <AlertCircle className={size} style={{ color }} />;
  }
}

export function ProgressLogs() {
  const { logs } = useResearchStore();
  const endOfLogsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endOfLogsRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logs]);

  return (
    <div
      className="flex flex-col h-full max-h-[calc(100vh-6rem)] overflow-hidden"
      style={{
        background: 'var(--off-black)',
        border: '1px solid var(--surface-border)',
        borderRadius: '24px',
      }}
    >
      {/* Header */}
      <div
        className="flex items-center gap-2 px-6 py-4 shrink-0"
        style={{ borderBottom: '1px solid var(--surface-border)' }}
      >
        <Activity className="w-4 h-4" style={{ color: 'var(--secondary-white)' }} />
        <span
          className="text-xs font-medium uppercase tracking-widest"
          style={{ color: 'var(--secondary-white)' }}
        >
          Activity
        </span>
      </div>

      {/* Logs */}
      <div className="flex-1 overflow-y-auto px-6 py-4">
        <div className="flex flex-col">
          <AnimatePresence initial={false}>
            {logs.map((log, index) => {
              const isLatest = index === logs.length - 1;
              return (
                <motion.div
                  key={log.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="flex items-start gap-3 py-3"
                  style={{
                    borderBottom: index < logs.length - 1 ? '1px solid rgba(255,255,255,0.04)' : 'none',
                  }}
                >
                  {/* Icon */}
                  <div
                    className="mt-0.5 shrink-0 w-7 h-7 rounded-lg flex items-center justify-center"
                    style={{
                      background: isLatest ? 'rgba(255,255,255,0.08)' : 'rgba(255,255,255,0.04)',
                      border: isLatest ? '1px solid rgba(255,255,255,0.12)' : '1px solid transparent',
                    }}
                  >
                    {getIconForStep(log.step, isLatest)}
                  </div>

                  {/* Content */}
                  <div className="flex flex-col min-w-0 gap-1">
                    <span
                      className="text-[13px] leading-relaxed break-words"
                      style={{ color: isLatest ? 'var(--white)' : 'var(--secondary-white)' }}
                    >
                      {log.message}
                    </span>
                    <span
                      className="text-[11px] font-mono"
                      style={{ color: 'var(--muted)' }}
                    >
                      {new Date(log.timestamp).toLocaleTimeString([], { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' })}
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>

          {logs.length === 0 && (
            <div
              className="flex items-center justify-center py-16 text-sm"
              style={{ color: 'var(--muted)' }}
            >
              Awaiting prompt…
            </div>
          )}
          <div ref={endOfLogsRef} />
        </div>
      </div>
    </div>
  );
}
