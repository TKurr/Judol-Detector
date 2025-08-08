import { getOAuthClientFromSupabase } from "@/lib/youtube/auth_deployed";
import { google } from "googleapis";

export async function GET() {
  const auth = await getOAuthClientFromSupabase();
  const youtube = google.youtube({ version: "v3", auth });

  const res = await youtube.commentThreads.list({
    part: ["snippet"],
    videoId: "YOUR_VIDEO_ID"
  });

  return Response.json(res.data);
}
