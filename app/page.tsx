"use client";

import { useState } from "react";
import { useResearchStore } from "@/store/useResearchStore";
import { useResearchAgent } from "@/hooks/useResearchAgent";
import { ProgressLogs } from "@/components/ProgressLogs";
import { ReportViewer } from "@/components/ReportViewer";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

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
    <main className="relative min-h-screen bg-black font-sans overflow-hidden">
      {/* Radial spotlight behind hero */}
      {!isActive && (
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 60% 50% at 50% 40%, rgba(255,255,255,0.03) 0%, transparent 70%)",
          }}
        />
      )}

      <div className="relative z-10 max-w-[900px] mx-auto px-6 md:px-8 h-full">
        <AnimatePresence mode="wait">
          {/* ─── Hero Section ─── */}
          {!isActive && (
            <motion.div
              key="hero"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col items-center justify-center min-h-screen -mt-16 space-y-10"
            >
              {/* Title */}
              <motion.div
                className="text-center space-y-5 flex flex-col items-center"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              >
                <Image
                  src="/logo.svg"
                  alt="Athena AI Logo"
                  width={484}
                  height={434}
                  style={{ width: '160px', height: 'auto', mixBlendMode: 'screen' }}
                  className="mb-2 rounded-2xl"
                  priority
                />
                <h1
                  className="text-[clamp(2.5rem,6vw,4.5rem)] font-bold tracking-tighter leading-[1.05]"
                  style={{ color: "var(--white)" }}
                >
                  Athena AI
                </h1>
                <p
                  className="text-base leading-relaxed max-w-[560px] mx-auto"
                  style={{ color: "var(--secondary-white)" }}
                >
                  Enter a topic, and Athena will dispatch specialized agents to plan, search,
                  scrape, and synthesize a comprehensive, cited report.
                </p>
              </motion.div>

              {/* Search Form */}
              <motion.form
                onSubmit={handleSubmit}
                className="w-full max-w-[640px] space-y-5"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
              >
                {/* Search Bar */}
                <div className="relative flex items-center group">
                  <input
                    type="text"
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    placeholder="What would you like to research?"
                    className="w-full h-16 pl-7 pr-16 rounded-full text-base transition-all duration-200 placeholder:text-[#555]"
                    style={{
                      background: "var(--off-black)",
                      border: "1px solid var(--surface-border)",
                      color: "var(--white)",
                      boxShadow: "0 0 0 0 rgba(255,255,255,0)",
                    }}
                    onFocus={(e) => {
                      e.currentTarget.style.borderColor = "var(--surface-border-hover)";
                      e.currentTarget.style.boxShadow = "0 0 24px 0 rgba(255,255,255,0.04)";
                    }}
                    onBlur={(e) => {
                      e.currentTarget.style.borderColor = "var(--surface-border)";
                      e.currentTarget.style.boxShadow = "0 0 0 0 rgba(255,255,255,0)";
                    }}
                    autoFocus
                  />
                  <motion.button
                    type="submit"
                    disabled={!prompt.trim()}
                    whileTap={{ scale: 0.92 }}
                    className="absolute right-2.5 w-11 h-11 rounded-full flex items-center justify-center transition-all duration-150 disabled:opacity-20"
                    style={{
                      background: "var(--white)",
                      color: "var(--black)",
                    }}
                  >
                    <ArrowRight className="w-[18px] h-[18px]" strokeWidth={2} />
                  </motion.button>
                </div>

                {/* Segmented Control */}
                <div className="flex justify-center">
                  <div
                    className="relative inline-flex items-center h-10 rounded-full p-1"
                    style={{
                      background: "var(--dark-gray)",
                      border: "1px solid var(--surface-border)",
                    }}
                  >
                    {['Quick Answer', 'Deep Research'].map((option) => (
                      <button
                        key={option}
                        type="button"
                        onClick={() => setDepth(option)}
                        className="relative flex items-center justify-center px-5 py-1.5 text-sm font-medium rounded-full transition-colors duration-200"
                        style={{
                          color: depth === option ? "var(--black)" : "var(--muted)",
                        }}
                      >
                        {depth === option && (
                          <motion.div
                            layoutId="active-pill"
                            className="absolute inset-0 rounded-full"
                            style={{ background: "var(--white)" }}
                            transition={{ type: "spring", stiffness: 450, damping: 40 }}
                          />
                        )}
                        <span className="relative z-10">{option}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </motion.form>
            </motion.div>
          )}

          {/* ─── Dashboard Layout ─── */}
          {isActive && (
            <motion.div
              key="dashboard"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-[calc(100vh-4rem)] py-8 max-w-[1400px] mx-auto"
              style={{ maxWidth: "1400px" }}
            >
              {/* Agent Terminal */}
              <div className="lg:col-span-4 h-full print-hidden">
                <ProgressLogs />
              </div>

              {/* Report Viewer */}
              <div className="lg:col-span-8 h-full">
                <ReportViewer streamedContent={streamedContent} />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </main>
  );
}
