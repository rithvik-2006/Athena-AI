import { generateObject } from 'ai';
import { z } from 'zod';
import { createOpenAI } from '@ai-sdk/openai';
import { NextResponse } from 'next/server';

const nvidia = createOpenAI({
  baseURL: 'https://integrate.api.nvidia.com/v1',
  apiKey: process.env.NVIDIA_API_KEY,
  compatibility: 'compatible',
});

export const ResearchPlanSchema = z.object({
  thesis: z.string().describe("The formulated core focus of the research"),
  queries: z.array(z.string()).describe("List of 3 to 5 optimized, distinct search queries"),
  expectedFocusAreas: z.array(z.string()).describe("Key concepts the agent must extract during scraping")
});

export type ResearchPlan = z.infer<typeof ResearchPlanSchema>;

export async function POST(req: Request) {
  try {
    const { prompt, depth = "Quick Answer" } = await req.json();

    const { object: researchPlan } = await generateObject({
      model: nvidia.chat('meta/llama-3.3-70b-instruct'),
      schema: ResearchPlanSchema,
      system: `You are an expert Research Planner Agent. Your goal is to evaluate the user's research prompt, determine missing contexts, and expand the single prompt into highly targeted search queries. 
      
      If the depth is "Quick Answer", generate exactly 3 queries. If the depth is "Deep Research", generate exactly 5 queries. Ensure the queries are optimized for a meta-search engine.`,
      prompt: `User Request: ${prompt}\nSelected Depth: ${depth}`,
    });

    return NextResponse.json({ success: true, plan: researchPlan });
  } catch (error) {
    console.error("Planner Agent Error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to generate research plan." }, 
      { status: 500 }
    );
  }
}
