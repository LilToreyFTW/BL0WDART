import { getFeaturedVideos, getAllVideos } from "@/data/videos";
import { VideoCard } from "@/components/VideoCard";

export default function Home() {
  const featured = getFeaturedVideos();
  const all = getAllVideos();

  return (
    <>
      <section className="relative py-24 px-4 overflow-hidden">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="font-display font-bold text-4xl sm:text-5xl md:text-6xl tracking-tight text-white mb-4 animate-fade-in">
            Stream VODs &{" "}
            <span className="text-brand-accent">Clips</span>
          </h1>
          <p className="text-lg sm:text-xl text-gray-400 max-w-2xl mx-auto animate-fade-in [animation-delay:0.1s] opacity-0 [animation-fill-mode:forwards]">
            All my gaming streams and highlights in one place. Watch the latest
            VODs and clips from the channel.
          </p>
          <a
            href="/live"
            className="inline-flex items-center gap-2 mt-6 px-4 py-2 rounded-full border border-brand-accent/50 text-brand-accent text-sm font-medium hover:bg-brand-accent/10 transition-colors animate-fade-in [animation-delay:0.2s] opacity-0 [animation-fill-mode:forwards]"
          >
            <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
            Watch Live
          </a>
        </div>
      </section>

      {featured.length > 0 && (
        <section id="featured" className="py-12 px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="font-display font-bold text-2xl text-white mb-6 flex items-center gap-2">
              <span className="w-1 h-6 rounded-full bg-brand-accent" />
              Featured
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {featured.map((video) => (
                <VideoCard key={video.id} video={video} />
              ))}
            </div>
          </div>
        </section>
      )}

      <section id="videos" className="py-12 px-4 pb-24">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-display font-bold text-2xl text-white mb-6 flex items-center gap-2">
            <span className="w-1 h-6 rounded-full bg-brand-highlight" />
            All Videos
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {all.map((video) => (
              <VideoCard key={video.id} video={video} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
