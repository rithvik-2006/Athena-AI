import { NextResponse } from 'next/server';
import { fetchFromSearxNGInstance } from '@/lib/search/searxng';
import { scrapeUrl } from '@/lib/scraper/cheerio';
import { truncateToTokenLimit } from '@/lib/utils/tokenizer';

const FALLBACK_PUBLIC_ENGINES = [
  'https://searx.be',
  'https://searx.tiekoetter.com',
  'https://searxng.site'
];

export async function POST(req: Request) {
  try {
    const { query, limit = 3 } = await req.json();

    if (!query) {
      return NextResponse.json({ error: 'Search query parameter is missing' }, { status: 400 });
    }

    const primaryUrl = process.env.SEARXNG_URL;
    const targetsToTry = primaryUrl ? [primaryUrl, ...FALLBACK_PUBLIC_ENGINES] : FALLBACK_PUBLIC_ENGINES;

    let searchResults: any[] = [];
    let isSuccessful = false;

    // Step 2: Fetch URLs via our existing search logic
    for (const targetInstance of targetsToTry) {
      try {
        searchResults = await fetchFromSearxNGInstance(targetInstance, query, limit);
        if (searchResults && searchResults.length > 0) {
          isSuccessful = true;
          break;
        }
      } catch (err: any) {
        console.warn(`[Worker Search Warning] Failed instance ${targetInstance}: ${err.message || err}`);
      }
    }

    if (!isSuccessful) {
      return NextResponse.json({
        success: false,
        error: 'Failed to retrieve search results for scraping.'
      }, { status: 500 });
    }

    // Step 3: Map over URLs and execute scrapeUrl in parallel
    const urlsToScrape = searchResults.map(result => result.url);
    const scrapePromises = urlsToScrape.map(url => scrapeUrl(url));
    const scrapeResultsSettled = await Promise.allSettled(scrapePromises);

    // Step 4 & 5: Process successful scrapes, enforce token limits, format response
    const finalizedDocuments: Array<{ url: string; title: string; content: string }> = [];

    scrapeResultsSettled.forEach(result => {
      if (result.status === 'fulfilled') {
        const { url, title, rawText } = result.value;
        const chunkedText = truncateToTokenLimit(rawText, 3000);
        
        finalizedDocuments.push({
          url,
          title,
          content: chunkedText,
        });
      }
    });

    // Step 6: Return final context chunks
    return NextResponse.json({
      success: true,
      data: finalizedDocuments,
    });

  } catch (error: any) {
    console.error('[Worker API Critical Failure]:', error);
    return NextResponse.json({
      success: false,
      error: 'Internal server error during agent orchestration.'
    }, { status: 500 });
  }
}
