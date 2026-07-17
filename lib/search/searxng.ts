export interface SearchResult {
  title: string;
  url: string;
  content: string;
}

export async function fetchFromSearxNGInstance(
  baseUrl: string,
  query: string,
  limit: number = 5
): Promise<SearchResult[]> {
  const url = new URL(`${baseUrl.replace(/\/$/, '')}/search`);
  url.searchParams.append('q', query);
  url.searchParams.append('format', 'json');
  url.searchParams.append('language', 'en');

  const response = await fetch(url.toString(), {
    method: 'GET',
    headers: { 'Accept': 'application/json' },
    // Short timeout to prevent worker execution hangs
    signal: AbortSignal.timeout(6000), 
  });

  if (!response.ok) {
    throw new Error(`Instance ${baseUrl} returned status code: ${response.status}`);
  }

  const data = await response.json();
  return (data.results || []).slice(0, limit).map((res: any) => ({
    title: res.title || 'Untitled Source',
    url: res.url,
    content: res.content || res.snippet || '',
  }));
}
