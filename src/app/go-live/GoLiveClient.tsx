"use client";

import { useState } from "react";

export function GoLiveClient() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{
    ingestUrl: string;
    streamKey: string;
    playbackId: string;
    message?: string;
  } | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function createStream() {
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const res = await fetch("/api/live/create", { method: "POST" });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Failed to create stream");
        return;
      }
      setResult({
        ingestUrl: data.ingestUrl,
        streamKey: data.streamKey,
        playbackId: data.playbackId,
        message: data.message,
      });
    } catch {
      setError("Request failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-6">
      <button
        type="button"
        onClick={createStream}
        disabled={loading}
        className="rounded-xl bg-brand-accent px-6 py-3 font-medium text-brand-dark hover:bg-brand-accentDim disabled:opacity-50 transition-colors"
      >
        {loading ? "Creating…" : "Generate my website stream key"}
      </button>

      {error && (
        <div className="rounded-xl border border-red-500/50 bg-red-500/10 p-4 text-red-200 text-sm">
          {error}
        </div>
      )}

      {result && (
        <div className="rounded-xl border border-brand-border bg-brand-panel p-6 space-y-4">
          <p className="text-gray-300 text-sm">{result.message}</p>
          <div>
            <label className="block text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">
              Server (Stream URL) — use in OBS
            </label>
            <div className="flex gap-2">
              <code className="flex-1 rounded-lg bg-brand-dark border border-brand-border px-3 py-2 text-sm text-brand-accent break-all">
                {result.ingestUrl}
              </code>
              <button
                type="button"
                onClick={() => navigator.clipboard.writeText(result!.ingestUrl)}
                className="rounded-lg border border-brand-border px-3 py-2 text-sm text-gray-400 hover:text-white shrink-0"
              >
                Copy
              </button>
            </div>
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">
              Stream Key — use in OBS (keep private)
            </label>
            <div className="flex gap-2">
              <code className="flex-1 rounded-lg bg-brand-dark border border-brand-border px-3 py-2 text-sm text-brand-accent break-all font-mono">
                {result.streamKey}
              </code>
              <button
                type="button"
                onClick={() => navigator.clipboard.writeText(result!.streamKey)}
                className="rounded-lg border border-brand-border px-3 py-2 text-sm text-gray-400 hover:text-white shrink-0"
              >
                Copy
              </button>
            </div>
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">
              Playback ID — add to Vercel env as MUX_PLAYBACK_ID
            </label>
            <div className="flex gap-2">
              <code className="flex-1 rounded-lg bg-brand-dark border border-brand-border px-3 py-2 text-sm text-gray-300 break-all font-mono">
                {result.playbackId}
              </code>
              <button
                type="button"
                onClick={() => navigator.clipboard.writeText(result!.playbackId)}
                className="rounded-lg border border-brand-border px-3 py-2 text-sm text-gray-400 hover:text-white shrink-0"
              >
                Copy
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
