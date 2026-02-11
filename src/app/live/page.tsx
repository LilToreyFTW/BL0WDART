import { LivePlayer } from "./LivePlayer";

export default function LivePage() {
  return (
    <section className="py-12 px-4">
      <div className="max-w-5xl mx-auto">
        <h1 className="font-display font-bold text-2xl text-white mb-2">
          Live
        </h1>
        <p className="text-gray-400 mb-6">
          When the stream is live, the player will appear here.
        </p>
        <LivePlayer />
      </div>
    </section>
  );
}
