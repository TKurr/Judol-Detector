import { NextResponse } from 'next/server';
import { getCommentsForVideo } from '../../../lib/youtube';
import { normalizeUnicodeFonts } from '../../../lib/normalizer';
import { match } from '../../../lib/algorithm/index';

export async function POST(req: Request) {
  try {
    const { videoId, algo, keywords } = await req.json();

    if (!videoId) return NextResponse.json({ error: 'Missing videoId' }, { status: 400 });

    const comments = await getCommentsForVideo(videoId, 500); 

    const results = comments.map(raw => {
      const normalized = normalizeUnicodeFonts(raw);
      let matched = false;
      let matchedPattern: string | undefined = undefined;

      if (algo === 'regex') {
        const pattern = keywords && keywords.length > 0 ? keywords.join('|') : '\\b\\w+\\d{2,3}\\b';
        if (match(normalized, pattern, 'regex')) {
          matched = true;
          matchedPattern = pattern;
        }
      } else {
        if (!Array.isArray(keywords) || keywords.length === 0) {
        } else {
          for (const kw of keywords) {
            if (match(normalized.toLowerCase(), kw.toLowerCase(), algo)) {
              matched = true;
              matchedPattern = kw;
              break;
            }
          }
        }
      }

      return { comment: raw, normalized, matched, matchedPattern };
    });

    return NextResponse.json({ results });
  } catch (err: any) {
    console.error(err);
    return NextResponse.json({ error: err.message || String(err) }, { status: 500 });
  }
}
