import { useState } from 'react';
import { useResearchStore } from '@/store/useResearchStore';

export function useResearchAgent() {
  const [isProcessing, setIsProcessing] = useState(false);
  const { setIsActive, addLog, setGeneratedDocument, reset } = useResearchStore();
  const [streamedContent, setStreamedContent] = useState('');

  const startResearch = async (prompt: string, depth: string = 'Quick Answer') => {
    try {
      setIsProcessing(true);
      reset();
      setIsActive(true);
      setStreamedContent('');

      // PHASE 1: Planning
      addLog({ step: 'planning', message: `Generating research plan for: "${prompt}"...` });
      const planRes = await fetch('/api/research/plan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt, depth })
      });
      
      if (!planRes.ok) throw new Error('Failed to generate research plan.');
      const { plan } = await planRes.json();
      
      if (!plan || !plan.queries) {
        throw new Error('Invalid research plan generated.');
      }
      
      addLog({ step: 'planning', message: `Generated ${plan.queries.length} search queries.` });

      // PHASE 2: Workers & Scraping
      addLog({ step: 'searching', message: 'Dispatching worker agents to scrape sources...' });
      
      const scrapePromises = plan.queries.map((query: string) => {
        addLog({ step: 'searching', message: `Searching and scraping for query: "${query}"` });
        return fetch('/api/research/worker', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ query, limit: 3 })
        }).then(res => res.json());
      });

      const workerResults = await Promise.allSettled(scrapePromises);
      
      let allScrapedContext: any[] = [];
      workerResults.forEach(result => {
        if (result.status === 'fulfilled' && result.value.success) {
          allScrapedContext = [...allScrapedContext, ...result.value.data];
        }
      });
      
      if (allScrapedContext.length === 0) {
        throw new Error('Failed to scrape any useful context.');
      }
      
      addLog({ step: 'scraping', message: `Successfully scraped ${allScrapedContext.length} contextual documents.` });

      // PHASE 3: Synthesis
      addLog({ step: 'synthesizing', message: 'Synthesizing final report with citations...' });
      
      const synthesizeRes = await fetch('/api/research/synthesize', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt, context: allScrapedContext })
      });

      if (!synthesizeRes.ok || !synthesizeRes.body) {
        throw new Error('Failed to start synthesis stream.');
      }

      // Consume the readable stream
      const reader = synthesizeRes.body.getReader();
      const decoder = new TextDecoder();
      let done = false;
      let finalContent = '';

      while (!done) {
        const { value, done: readerDone } = await reader.read();
        done = readerDone;
        if (value) {
          const chunk = decoder.decode(value, { stream: true });
          finalContent += chunk;
          setStreamedContent(finalContent);
        }
      }

      setGeneratedDocument(finalContent);
      addLog({ step: 'complete', message: 'Research complete!' });

    } catch (error: any) {
      console.error('Agent Orchestration Error:', error);
      addLog({ step: 'complete', message: `Error: ${error.message}` });
    } finally {
      setIsProcessing(false);
    }
  };

  return { startResearch, isProcessing, streamedContent };
}
