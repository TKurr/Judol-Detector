import { google, youtube_v3 } from 'googleapis';
import { getAuthClient } from './auth';
import { match } from '@/lib/algorithm/index';
import type { AlgoName } from '@/lib/algorithm';
import { normalizeUnicodeFonts } from '../normalizer';

export async function insertComments(videoId: string, comments: string[]) {
  const auth = await getAuthClient();
  const youtube = google.youtube({ version: 'v3', auth });

  for (const comment of comments) {
    await youtube.commentThreads.insert({
      part: ['snippet'],
      requestBody: {
        snippet: {
          videoId,
          topLevelComment: {
            snippet: {
              textOriginal: comment,
            },
          },
        },
      },
    });
  }
}

export async function deleteMatchedComments(
  videoId: string,
  keywords: string[],
  algo: AlgoName
): Promise<number> {
  const auth = await getAuthClient();
  const youtube = google.youtube({ version: 'v3', auth });

  const res = await youtube.commentThreads.list({
    part: ['snippet'],
    videoId,
    maxResults: 100,
  });

  const threads = res.data.items || [];
  let deletedCount = 0;

  for (const thread of threads) {
    const commentTextRaw = thread.snippet?.topLevelComment?.snippet?.textDisplay;

    if (typeof commentTextRaw !== 'string') continue;

    const commentText = normalizeUnicodeFonts(commentTextRaw);

    const shouldDelete = keywords.some((kw) => {
      const keywordNorm = normalizeUnicodeFonts(kw);
      return match(commentText, keywordNorm, algo);
    });

    if (shouldDelete) {
      const commentId = thread.snippet?.topLevelComment?.id;

      if (commentId) {
        await youtube.comments.delete({ id: commentId });
        deletedCount++;
      }
    }
  }

  return deletedCount;
}