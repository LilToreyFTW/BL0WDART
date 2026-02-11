import { NextResponse } from "next/server";

export async function GET() {
  const playbackId = process.env.MUX_PLAYBACK_ID;
  if (!playbackId) {
    return NextResponse.json(
      { playbackId: null, error: "No stream configured" },
      { status: 200 }
    );
  }
  return NextResponse.json({ playbackId });
}
