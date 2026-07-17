"use client";

import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Download, FileText, Printer } from 'lucide-react';
import { useResearchStore } from '@/store/useResearchStore';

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
    <div className="flex flex-col bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 h-full max-h-[800px] shadow-xl overflow-hidden print:border-none print:shadow-none print:max-h-none">
      
      <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 p-4 bg-slate-50 dark:bg-slate-950 print:hidden">
        <div className="flex items-center gap-2 text-slate-700 dark:text-slate-300 font-medium">
          <FileText className="w-5 h-5 text-blue-500" />
          Research Report
        </div>
        
        <div className="flex gap-2">
          <button 
            onClick={handleDownload}
            disabled={!contentToRender}
            className="flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-slate-700 dark:text-slate-300 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors disabled:opacity-50"
          >
            <Download className="w-4 h-4" />
            Markdown
          </button>
          <button 
            onClick={handlePrint}
            disabled={!contentToRender}
            className="flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors disabled:opacity-50"
          >
            <Printer className="w-4 h-4" />
            Export PDF
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-6 md:p-8 print:p-0 print:overflow-visible relative">
        {contentToRender ? (
          <article className="prose prose-slate dark:prose-invert prose-blue max-w-none prose-a:text-blue-500 hover:prose-a:text-blue-600 prose-headings:font-bold">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>
              {contentToRender}
            </ReactMarkdown>
          </article>
        ) : (
          <div className="h-full flex flex-col items-center justify-center text-slate-400 space-y-4">
            <div className="w-12 h-12 rounded-full border-4 border-slate-200 dark:border-slate-800 border-t-blue-500 animate-spin" />
            <p className="animate-pulse">Synthesizer is generating report...</p>
          </div>
        )}
      </div>
    </div>
  );
}
