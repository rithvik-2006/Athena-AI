import { getEncoding } from 'js-tiktoken';

export function truncateToTokenLimit(text: string, maxTokens: number = 4000): string {
  try {
    const encoder = getEncoding("cl100k_base");
    const tokens = encoder.encode(text);
    if (tokens.length <= maxTokens) {
      return text;
    }
    const truncatedTokens = tokens.slice(0, maxTokens);
    return encoder.decode(truncatedTokens);
  } catch (error) {
    console.warn("Tokenizer failed to initialize, falling back to word count heuristic:", error);
    // Fallback: roughly 1 token ≈ 0.75 words. So 4000 tokens ≈ 3000 words.
    const words = text.split(/\s+/);
    const maxWords = Math.floor(maxTokens * 0.75);
    if (words.length <= maxWords) {
      return text;
    }
    return words.slice(0, maxWords).join(" ");
  }
}
