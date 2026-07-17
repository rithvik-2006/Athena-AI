"use client";

import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Download, FileText, Printer } from 'lucide-react';
import { useResearchStore } from '@/store/useResearchStore';
import { motion } from 'framer-motion';

interface ReportViewerProps {
  streamedContent: string;
}

export function ReportViewer({ streamedContent }: ReportViewerProps) {
  const { generatedDocument } = useResearchStore();

  const contentToRender = generatedDocument || streamedContent;

  const handleDownload = () => {
    if (!contentToRender) return;
    const blob = new Blob([contentToRender], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `athena-report-${new Date().toISOString().slice(0, 10)}.md`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div
      className="flex flex-col h-full max-h-[calc(100vh-6rem)] overflow-hidden print-visible"
      style={{
        background: 'var(--off-black)',
        border: '1px solid var(--surface-border)',
        borderRadius: '24px',
      }}
    >
      {/* Header */}
      <div
        className="flex items-center justify-between px-6 py-4 shrink-0 print-hidden"
        style={{ borderBottom: '1px solid var(--surface-border)' }}
      >
        <div className="flex items-center gap-2">
          <FileText className="w-4 h-4" style={{ color: 'var(--secondary-white)' }} />
          <span
            className="text-xs font-medium uppercase tracking-widest"
            style={{ color: 'var(--secondary-white)' }}
          >
            Report
          </span>
        </div>

        <div className="flex gap-2">
          {/* Download button — secondary outlined */}
          <motion.button
            onClick={handleDownload}
            disabled={!contentToRender}
            whileTap={{ scale: 0.96 }}
            className="flex items-center gap-2 h-9 px-4 text-[13px] font-medium rounded-full transition-all duration-150 disabled:opacity-30"
            style={{
              color: 'var(--white)',
              border: '1px solid var(--surface-border)',
              background: 'transparent',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = 'var(--surface-border-hover)';
              e.currentTarget.style.boxShadow = '0 2px 12px rgba(0,0,0,0.3)';
              e.currentTarget.style.transform = 'translateY(-1px)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = 'var(--surface-border)';
              e.currentTarget.style.boxShadow = 'none';
              e.currentTarget.style.transform = 'translateY(0)';
            }}
          >
            <Download className="w-3.5 h-3.5" />
            Markdown
          </motion.button>

          {/* Export PDF — primary white */}
          <motion.button
            onClick={handlePrint}
            disabled={!contentToRender}
            whileTap={{ scale: 0.96 }}
            className="flex items-center gap-2 h-9 px-4 text-[13px] font-medium rounded-full transition-all duration-150 disabled:opacity-30"
            style={{
              background: 'var(--white)',
              color: 'var(--black)',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.boxShadow = '0 2px 16px rgba(255,255,255,0.1)';
              e.currentTarget.style.transform = 'translateY(-1px)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.boxShadow = 'none';
              e.currentTarget.style.transform = 'translateY(0)';
            }}
          >
            <Printer className="w-3.5 h-3.5" />
            Export PDF
          </motion.button>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto px-6 md:px-10 py-8 print-visible">
        {contentToRender ? (
          <motion.article
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4 }}
            className="prose prose-invert max-w-[800px] mx-auto prose-headings:font-bold prose-headings:tracking-tight prose-h1:text-3xl prose-h2:text-2xl prose-h2:mt-10 prose-h2:mb-4 prose-p:leading-[1.8] prose-li:leading-[1.8]"
          >
            <ReactMarkdown remarkPlugins={[remarkGfm]}>
              {contentToRender}
            </ReactMarkdown>
          </motion.article>
        ) : (
          <div className="h-full flex flex-col items-center justify-center gap-4">
            {/* Elegant pulsing dots loader */}
            <div className="flex items-center gap-1.5">
              {[0, 1, 2].map((i) => (
                <motion.div
                  key={i}
                  className="w-1.5 h-1.5 rounded-full"
                  style={{ background: 'var(--secondary-white)' }}
                  animate={{
                    opacity: [0.2, 1, 0.2],
                    scale: [0.8, 1, 0.8],
                  }}
                  transition={{
                    duration: 1.4,
                    repeat: Infinity,
                    delay: i * 0.2,
                    ease: "easeInOut",
                  }}
                />
              ))}
            </div>
            <p className="text-sm" style={{ color: 'var(--muted)' }}>
              Generating report…
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
