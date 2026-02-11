"use client";

import { useEffect, useRef, useState } from "react";
import Hls from "hls.js";

export function LivePlayer() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const hlsRef = useRef<Hls | null>(null);
  const [playbackId, setPlaybackId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/live/playback")
      .then((r) => r.json())
      .then((data) => {
        if (data.playbackId) setPlaybackId(data.playbackId);
        if (data.error) setError(data.error);
      })
      .catch(() => setError("Could not load stream"));
  }, []);

  useEffect(() => {
    if (!playbackId || !videoRef.current) return;
    const src = `https://stream.mux.com/${playbackId}.m3u8`;

    if (Hls.isSupported()) {
      const hls = new Hls();
      hlsRef.current = hls;
      hls.loadSource(src);
      hls.attachMedia(videoRef.current);
      hls.on(Hls.Events.ERROR, (_, ev) => {
        if (ev.fatal) setError("Stream error");
      });
      return () => {
        hls.destroy();
        hlsRef.current = null;
      };
    }
    if (videoRef.current.canPlayType("application/vnd.apple.mpegurl")) {
      videoRef.current.src = src;
    }
  }, [playbackId]);

  if (error) {
    return (
      <div className="rounded-xl border border-brand-border bg-brand-panel p-8 text-center text-gray-400">
        <p>{error}</p>
        <p className="mt-2 text-sm">
          Configure MUX_PLAYBACK_ID in Vercel after creating a stream in Go Live.
        </p>
      </div>
    );
  }

  if (!playbackId) {
    return (
      <div className="rounded-xl border border-brand-border bg-brand-panel aspect-video flex items-center justify-center text-gray-500">
        Loading…
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-brand-border overflow-hidden bg-black">
      <video
        ref={videoRef}
        className="w-full aspect-video"
        controls
        playsInline
        muted={false}
      />
    </div>
  );
}
