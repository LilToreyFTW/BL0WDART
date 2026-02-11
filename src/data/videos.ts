/**
 * Add your stream VODs and clips here.
 * Supports: YouTube, Twitch, or any embed URL.
 */

export type VideoSource = "youtube" | "twitch" | "embed";

export interface Video {
  id: string;
  title: string;
  description?: string;
  thumbnail?: string;
  source: VideoSource;
  /** YouTube: video ID (e.g. dQw4w9WgXcQ). Twitch: video ID. Embed: full URL */
  videoId: string;
  /** Optional: full URL for external links */
  url?: string;
  duration?: string;
  date: string;
  game?: string;
  featured?: boolean;
}

export const videos: Video[] = [
  {
    id: "1",
    title: "Welcome stream – setup & first games",
    description: "First stream on the new setup.",
    source: "youtube",
    videoId: "dQw4w9WgXcQ",
    url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    date: "2025-02-10",
    game: "Variety",
    featured: true,
  },
  {
    id: "2",
    title: "Clutch moments compilation",
    description: "Best clutches from the last few weeks.",
    source: "youtube",
    videoId: "dQw4w9WgXcQ",
    date: "2025-02-08",
    game: "FPS",
  },
  {
    id: "3",
    title: "Late night grind",
    description: "Chill late night session.",
    source: "twitch",
    videoId: "123456789",
    date: "2025-02-07",
    game: "Variety",
    featured: true,
  },
  {
    id: "4",
    title: "Ranked push",
    description: "Solo queue ranked.",
    source: "youtube",
    videoId: "dQw4w9WgXcQ",
    date: "2025-02-05",
    game: "Competitive",
  },
  {
    id: "5",
    title: "Fun with viewers",
    description: "Custom games with chat.",
    source: "youtube",
    videoId: "dQw4w9WgXcQ",
    date: "2025-02-03",
    game: "Variety",
  },
  {
    id: "6",
    title: "New game first impressions",
    description: "Trying out a new release.",
    source: "youtube",
    videoId: "dQw4w9WgXcQ",
    date: "2025-02-01",
    game: "New Release",
    featured: true,
  },
];

export function getFeaturedVideos(): Video[] {
  return videos.filter((v) => v.featured);
}

export function getAllVideos(): Video[] {
  return [...videos].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );
}
