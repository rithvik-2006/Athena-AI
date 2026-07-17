import * as cheerio from 'cheerio';

export async function scrapeUrl(url: string): Promise<{ url: string; title: string; rawText: string }> {
  try {
    const response = await fetch(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36 AthenaAI/1.0',
        'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8',
        'Accept-Language': 'en-US,en;q=0.5',
      },
      signal: AbortSignal.timeout(10000), // 10 second timeout
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch ${url}: ${response.status} ${response.statusText}`);
    }

    const html = await response.text();
    const $ = cheerio.load(html);

    // Sanitization: Aggressively remove noise
    $('script, style, noscript, iframe, nav, footer, header').remove();

    const title = $('title').text().trim() || 'Untitled Document';

    // Extract core text from headings and paragraphs
    const textChunks: string[] = [];
    $('h1, h2, h3, h4, h5, h6, p').each((_, element) => {
      const text = $(element).text().trim();
      if (text) {
        textChunks.push(text);
      }
    });

    const rawText = textChunks.join('\n\n');

    return {
      url,
      title,
      rawText,
    };
  } catch (error: any) {
    console.error(`Scraping failed for URL: ${url}`, error.message || error);
    throw new Error(`Scraping failed for ${url}: ${error.message || error}`);
  }
}
