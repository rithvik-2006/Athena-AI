import { NextResponse } from 'next/server';
import { fetchFromSearxNGInstance, SearchResult } from '@/lib/search/searxng';

const FALLBACK_PUBLIC_ENGINES = [
  'https://searx.be',
  'https://searx.tiekoetter.com',
  'https://searxng.site'
];

export async function POST(req: Request) {
  try {
    const { query, limit = 5 } = await req.json();

    if (!query) {
      return NextResponse.json({ error: 'Search query parameter is missing' }, { status: 400 });
    }

    const primaryUrl = process.env.SEARXNG_URL;
    const targetsToTry = primaryUrl ? [primaryUrl, ...FALLBACK_PUBLIC_ENGINES] : FALLBACK_PUBLIC_ENGINES;

    let searchResults: SearchResult[] = [];
    let isSuccessful = false;
    let errorsCollected: string[] = [];

    for (const targetInstance of targetsToTry) {
      try {
        searchResults = await fetchFromSearxNGInstance(targetInstance, query, limit);
        if (searchResults && searchResults.length > 0) {
          isSuccessful = true;
          console.log(`[Search Integration] Success using instance: ${targetInstance}`);
          break; 
        }
      } catch (err: any) {
        const errMsg = `Failed instance ${targetInstance}: ${err.message || err}`;
        console.warn(`[Search Warning] ${errMsg}`);
        errorsCollected.push(errMsg);
      }
    }

    if (!isSuccessful) {
      return NextResponse.json({
        success: false,
        error: 'All configured and public fallback SearxNG engines failed to return data.',
        details: errorsCollected
      }, { status: 500 });
    }

    return NextResponse.json({ success: true, results: searchResults });

  } catch (globalError: any) {
    console.error('[Search Route Critical Failure]:', globalError);
    return NextResponse.json({
      success: false,
      error: 'Internal routing runtime error while handling search cluster optimization.'
    }, { status: 500 });
  }
}
