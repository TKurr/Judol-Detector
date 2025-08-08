import fs from 'fs';
import path from 'path';
import { google } from 'googleapis';
import { OAuth2Client } from 'google-auth-library';

const SCOPES = ['https://www.googleapis.com/auth/youtube.force-ssl'];
const TOKEN_PATH = path.join(process.cwd(), 'token.json');

let oauth2Client: OAuth2Client | null = null;

export async function getAuthClient(): Promise<OAuth2Client> {
  if (oauth2Client) return oauth2Client;

  const client_id = process.env.GOOGLE_CLIENT_ID!;
  const client_secret = process.env.GOOGLE_CLIENT_SECRET!;
  const redirect_uri = process.env.GOOGLE_REDIRECT_URI!;

  const oAuth2Client = new google.auth.OAuth2(client_id, client_secret, redirect_uri);

  if (fs.existsSync(TOKEN_PATH)) {
    const token = fs.readFileSync(TOKEN_PATH, 'utf-8');
    oAuth2Client.setCredentials(JSON.parse(token));
    oAuth2Client.on('tokens', (tokens) => {
      if (tokens.refresh_token) {
        saveToken({ ...oAuth2Client.credentials });
      } else if (tokens.access_token) {
        const current = JSON.parse(fs.readFileSync(TOKEN_PATH, 'utf-8'));
        const updated = { ...current, access_token: tokens.access_token, expiry_date: tokens.expiry_date };
        saveToken(updated);
      }
    });
  } else {
    const authUrl = oAuth2Client.generateAuthUrl({ access_type: 'offline', scope: SCOPES, prompt: 'consent' });
    console.log('Authorize this app by visiting this url:', authUrl);
    throw new Error('No token found. Complete OAuth2 process first.');
  }

  oauth2Client = oAuth2Client;
  return oAuth2Client;
}

export async function saveToken(tokens: any): Promise<void> {
  fs.writeFileSync(TOKEN_PATH, JSON.stringify(tokens, null, 2));
}