import { auth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

const MUX_INGEST_RTMPS = "rtmps://global-live.mux.com:443/app";

export async function POST() {
  const { userId } = await auth();
  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const tokenId = process.env.MUX_TOKEN_ID;
  const tokenSecret = process.env.MUX_TOKEN_SECRET;
  if (!tokenId || !tokenSecret) {
    return NextResponse.json(
      {
        error:
          "Server not configured for live streaming. Add MUX_TOKEN_ID and MUX_TOKEN_SECRET in Vercel (from mux.com).",
      },
      { status: 503 }
    );
  }

  const credentials = Buffer.from(`${tokenId}:${tokenSecret}`).toString(
    "base64"
  );

  const res = await fetch("https://api.mux.com/video/v1/live-streams", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Basic ${credentials}`,
    },
    body: JSON.stringify({
      playback_policies: ["public"],
      new_asset_settings: { playback_policies: ["public"] },
      latency_mode: "reduced",
    }),
  });

  if (!res.ok) {
    const err = await res.text();
    return NextResponse.json(
      { error: "Mux API error", details: err },
      { status: res.status }
    );
  }

  const data = (await res.json()) as {
    data: {
      id: string;
      stream_key: string;
      playback_ids?: Array<{ id: string; policy: string }>;
    };
  };
  const streamKey = data.data.stream_key;
  const playbackId =
    data.data.playback_ids?.[0]?.id ?? "";

  return NextResponse.json({
    streamKey,
    ingestUrl: MUX_INGEST_RTMPS,
    playbackId,
    liveStreamId: data.data.id,
    message:
      "Add MUX_PLAYBACK_ID to your Vercel env (and redeploy) so /live shows your stream. Use the URL and key below in OBS.",
  });
}
