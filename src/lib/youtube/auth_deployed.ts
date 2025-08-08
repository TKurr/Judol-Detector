import { google } from "googleapis";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export async function getOAuthClientFromSupabase() {
  const res = await supabase.storage
    .from("token")
    .download("token.json");

  if (!res.data) throw new Error("token.json not found in Supabase");

  const tokenBuffer = await res.data.arrayBuffer();
  const token = JSON.parse(Buffer.from(tokenBuffer).toString("utf-8"));

  const credentials = JSON.parse(process.env.GOOGLE_CLIENT_SECRET_JSON!);
  const { client_id, client_secret, redirect_uris } = credentials.web;

  const oAuth2Client = new google.auth.OAuth2(
    client_id,
    client_secret,
    redirect_uris[0]
  );

  oAuth2Client.setCredentials(token);

  return oAuth2Client;
}
