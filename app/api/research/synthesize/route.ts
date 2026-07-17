import { streamText } from 'ai';
import { createOpenAI } from '@ai-sdk/openai';
import { NextResponse } from 'next/server';

const nvidia = createOpenAI({
  baseURL: 'https://integrate.api.nvidia.com/v1',
  apiKey: process.env.NVIDIA_API_KEY,
  compatibility: 'compatible',
});

export async function POST(req: Request) {
  try {
    const { prompt, context } = await req.json();

    if (!prompt || !context || !Array.isArray(context)) {
      return NextResponse.json({ error: 'Invalid payload. Prompt and context array required.' }, { status: 400 });
    }

    // Format the scraped documents into a readable string for the LLM context
    const formattedContext = context.map((doc, index) =>
      `Source [${index + 1}]:\nTitle: ${doc.title}\nURL: ${doc.url}\nContent: ${doc.content}\n---`
    ).join('\n');

    const systemInstruction = `You are the Synthesizer Agent for an advanced research engine.
Your task is to write a cohesive, comprehensive, and well-structured Markdown report based strictly on the provided sources.

Rules:
1. Base your answer ONLY on the provided context.
2. Use Markdown formatting (headers, bullet points, bold text) to create a highly readable document.
3. You MUST use inline citations for every factual claim. Format citations as [1], [2], etc., corresponding to the Source index.
4. At the absolute end of the report, you MUST include a '## Sources' section.
5. In the Sources section, list each referenced source in this exact format: [Index]: [URL].
6. Never invent, guess, or hallucinate facts or links.`;

    const result = await streamText({
      model: nvidia.chat('meta/llama-3.1-70b-instruct'),
      system: systemInstruction,
      prompt: `User Request: ${prompt}\n\nResearch Context:\n${formattedContext}`,
    });

    return result.toTextStreamResponse();

  } catch (error) {
    console.error('Synthesizer Agent Error:', error);
    return NextResponse.json(
      { error: 'Failed to synthesize research document.' },
      { status: 500 }
    );
  }
}
