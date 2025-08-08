import { NextRequest, NextResponse } from 'next/server';
import { deleteMatchedComments } from '@/lib/youtube/comment';

export async function POST(req: NextRequest) {
  try {
    const { videoId, keywords, algo } = await req.json();

    if (!videoId || !Array.isArray(keywords) || keywords.length === 0 || !algo) {
      return NextResponse.json({ error: 'Missing fields' }, { status: 400 });
    }

    const deletedCount = await deleteMatchedComments(videoId, keywords, algo);
    return NextResponse.json({ deleted: deletedCount });

  } catch (error:any) {
    console.error('Error deleting comments:', error);

    const msg = error.message || ''

    const isTokenError =
      msg.includes('invalid_grant') ||
      msg.includes('invalid_token') ||
      msg.includes('Missing credentials') ||
      msg.includes('Invalid or missing token')

    if (isTokenError) {
      const authUrl = "https://accounts.google.com/o/oauth2/v2/auth?access_type=offline&scope=https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fyoutube.force-ssl&response_type=code&client_id=608864712499-clknutd7lvvrb9bohbcvv5scrvf9km8t.apps.googleusercontent.com&redirect_uri=http%3A%2F%2Flocalhost%3A3000%2Fapi%2Foauth2callback";

      return NextResponse.redirect(authUrl, 307);
    }

    return NextResponse.json(
      { error: (error as Error).message },
      { status: 500 }
    );
  }
}
