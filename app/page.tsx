"use client";

import { useState } from "react";
import { useResearchStore } from "@/store/useResearchStore";
import { useResearchAgent } from "@/hooks/useResearchAgent";
import { ProgressLogs } from "@/components/ProgressLogs";
import { ReportViewer } from "@/components/ReportViewer";
import { Sparkles, ArrowRight } from "lucide-react";
import { clsx } from "clsx";

export default function Home() {
  const [prompt, setPrompt] = useState("");
  const [depth, setDepth] = useState("Quick Answer");
  const { isActive } = useResearchStore();
  const { startResearch, isProcessing, streamedContent } = useResearchAgent();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim() || isProcessing) return;
    startResearch(prompt, depth);
  };

  return (
    <main className="min-h-screen bg-slate-50 dark:bg-slate-950 p-4 md:p-8 font-sans">
      <div className="max-w-7xl mx-auto space-y-8 h-full">
        
        {/* Header / Hero Section (Hidden when active and printed) */}
        {!isActive && (
          <div className="flex flex-col items-center justify-center min-h-[70vh] space-y-8 animate-in fade-in zoom-in duration-500">
            <div className="text-center space-y-4">
              {/* <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-sm font-medium mb-4">
                <Sparkles className="w-4 h-4" />
                Athena AI
              </div> */}
              <h1 className="text-4xl md:text-6xl font-bold text-slate-900 dark:text-white tracking-tight">
                Agentic Deep Research
              </h1>
              <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
                Enter a topic, and Athena will dispatch specialized agents to plan, search, scrape, and synthesize a comprehensive, cited report.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="w-full max-w-3xl space-y-4">
              <div className="relative flex items-center">
                <input
                  type="text"
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder="e.g., What are the latest breakthroughs in solid-state batteries?"
                  className="w-full pl-6 pr-16 py-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-lg text-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all dark:text-white"
                  autoFocus
                />
                <button
                  type="submit"
                  disabled={!prompt.trim()}
                  className="absolute right-2 p-2.5 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-300 dark:disabled:bg-slate-800 text-white rounded-xl transition-colors"
                >
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>

              <div className="flex items-center justify-center gap-4">
                <button
                  type="button"
                  onClick={() => setDepth("Quick Answer")}
                  className={clsx(
                    "px-4 py-2 rounded-lg text-sm font-medium transition-colors border",
                    depth === "Quick Answer" 
                      ? "bg-white dark:bg-slate-800 border-blue-500 text-blue-600 dark:text-blue-400 shadow-sm" 
                      : "bg-transparent border-transparent text-slate-500 hover:bg-slate-200 dark:hover:bg-slate-800"
                  )}
                >
                  Quick Answer
                </button>
                <button
                  type="button"
                  onClick={() => setDepth("Deep Research")}
                  className={clsx(
                    "px-4 py-2 rounded-lg text-sm font-medium transition-colors border",
                    depth === "Deep Research" 
                      ? "bg-white dark:bg-slate-800 border-purple-500 text-purple-600 dark:text-purple-400 shadow-sm" 
                      : "bg-transparent border-transparent text-slate-500 hover:bg-slate-200 dark:hover:bg-slate-800"
                  )}
                >
                  Deep Research
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Dashboard Layout (Visible when active) */}
        {isActive && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-[calc(100vh-4rem)]">
            {/* Sidebar / Terminal (Hidden when printing) */}
            <div className="lg:col-span-4 h-full print:hidden">
              <ProgressLogs />
            </div>
            
            {/* Main Report Viewer */}
            <div className="lg:col-span-8 h-full">
              <ReportViewer streamedContent={streamedContent} />
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
