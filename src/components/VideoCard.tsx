"use client";

import type { Video } from "@/data/videos";

function thumbnailUrl(v: Video): string {
  if (v.thumbnail) return v.thumbnail;
  if (v.source === "youtube")
    return `https://img.youtube.com/vi/${v.videoId}/maxresdefault.jpg`;
  if (v.source === "twitch")
    return `https://static-cdn.jtvnw.net/ttv-boxart/509658-272x380.jpg`;
  return "/placeholder.svg";
}

function watchUrl(v: Video): string {
  if (v.url) return v.url;
  if (v.source === "youtube")
    return `https://www.youtube.com/watch?v=${v.videoId}`;
  if (v.source === "twitch")
    return `https://www.twitch.tv/videos/${v.videoId}`;
  return "#";
}

interface VideoCardProps {
  video: Video;
}

export function VideoCard({ video }: VideoCardProps) {
  const link = watchUrl(video);
  const thumb = thumbnailUrl(video);

  return (
    <a
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      className="video-card block rounded-xl border border-brand-border bg-brand-panel overflow-hidden transition-all duration-300 hover:border-brand-accent/50 hover:-translate-y-1"
    >
      <div className="aspect-video relative bg-brand-border overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={thumb}
          alt=""
          className="w-full h-full object-cover"
          loading="lazy"
        />
        {video.duration && (
          <span className="absolute bottom-2 right-2 px-2 py-0.5 rounded bg-black/80 text-xs font-mono text-gray-300">
            {video.duration}
          </span>
        )}
        {video.featured && (
          <span className="absolute top-2 left-2 px-2 py-0.5 rounded bg-brand-highlight/90 text-xs font-medium">
            Featured
          </span>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 hover:opacity-100 transition-opacity" />
        <div className="absolute inset-0 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
          <span className="w-14 h-14 rounded-full bg-brand-accent/90 flex items-center justify-center text-brand-dark">
            <PlayIcon />
          </span>
        </div>
      </div>
      <div className="p-4">
        <h3 className="font-semibold text-white line-clamp-2">{video.title}</h3>
        <div className="mt-2 flex items-center gap-2 text-sm text-gray-500">
          {video.game && (
            <span className="px-2 py-0.5 rounded bg-brand-border text-gray-400">
              {video.game}
            </span>
          )}
          <time dateTime={video.date} className="font-mono text-xs">
            {new Date(video.date).toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
              year: "numeric",
            })}
          </time>
        </div>
      </div>
    </a>
  );
}

function PlayIcon() {
  return (
    <svg
      className="w-6 h-6 ml-1"
      fill="currentColor"
      viewBox="0 0 24 24"
      aria-hidden
    >
      <path d="M8 5v14l11-7L8 5z" />
    </svg>
  );
}
