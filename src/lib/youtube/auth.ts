import fs from 'fs';
import path from 'path';
import { google } from 'googleapis';
import { OAuth2Client } from 'google-auth-library';

const SCOPES = ['https://www.googleapis.com/auth/youtube.force-ssl'];
const TOKEN_PATH = path.join(process.cwd(), 'token.json');
const CREDENTIALS_PATH = path.join(process.cwd(), 'client_secret.json');

let oauth2Client: OAuth2Client | null = null;

export async function getAuthClient(): Promise<OAuth2Client> {
  if (oauth2Client) return oauth2Client;

  const content = fs.readFileSync(CREDENTIALS_PATH, 'utf-8');
  const credentials = JSON.parse(content);
  const { client_secret, client_id, redirect_uris } = credentials.web;

  const oAuth2Client = new google.auth.OAuth2(client_id, client_secret, redirect_uris[0]);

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
  const tokenPath = path.join(process.cwd(), 'token.json');
  fs.writeFileSync(tokenPath, JSON.stringify(tokens, null, 2));
}