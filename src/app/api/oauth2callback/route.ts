import { NextRequest, NextResponse } from 'next/server';
import { google } from 'googleapis';
import { saveToken } from '@/lib/youtube/auth';

export async function GET(req: NextRequest) {
  const code = req.nextUrl.searchParams.get('code');
  if (!code) {
    return NextResponse.json({ error: 'No code found' }, { status: 400 });
  }

  const client_id = process.env.GOOGLE_CLIENT_ID!;
  const client_secret = process.env.GOOGLE_CLIENT_SECRET!;
  const redirect_uri = process.env.GOOGLE_REDIRECT_URI!;

  const oAuth2Client = new google.auth.OAuth2(client_id, client_secret, redirect_uri);

  const { tokens } = await oAuth2Client.getToken(code);
  await saveToken(tokens);

  return NextResponse.json({ success: true });
}
