export async function getCommentsForVideo(videoId: string, maxTotal = 500): Promise<string[]> {
  const API_KEY = process.env.YOUTUBE_API_KEY;
  if (!API_KEY) throw new Error('YOUTUBE_API_KEY not set in env');

  const base = 'https://www.googleapis.com/youtube/v3/commentThreads';
  let comments: string[] = [];
  let pageToken: string | undefined = undefined;

  while (comments.length < maxTotal) {
    const url = new URL(base);
    url.searchParams.set('key', API_KEY);
    url.searchParams.set('videoId', videoId);
    url.searchParams.set('part', 'snippet');
    url.searchParams.set('maxResults', '500');
    if (pageToken) url.searchParams.set('pageToken', pageToken);

    const res = await fetch(url.toString());
    if (!res.ok) {
      const t = await res.text();
      throw new Error(`YouTube API error: ${res.status} ${t}`);
    }
    const data = await res.json();
    const items = data.items ?? [];
    for (const it of items) {
      const txt = it.snippet?.topLevelComment?.snippet?.textDisplay;
      if (typeof txt === 'string') comments.push(txt);
      if (comments.length >= maxTotal) break;
    }
    pageToken = data.nextPageToken;
    if (!pageToken) break;
  }

  return comments;
}
