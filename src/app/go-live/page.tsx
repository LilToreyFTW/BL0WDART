import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { GoLiveClient } from "./GoLiveClient";

export default async function GoLivePage() {
  if (!process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY) redirect("/");
  const { userId } = await auth();
  if (!userId) redirect("/");

  return (
    <section className="py-12 px-4">
      <div className="max-w-2xl mx-auto">
        <h1 className="font-display font-bold text-2xl text-white mb-2">
          Go Live
        </h1>
        <p className="text-gray-400 mb-8">
          Get your custom stream URL and stream key for this website. Use them
          in OBS to start streaming — your live feed will appear on the Live
          page.
        </p>
        <GoLiveClient />
        <div className="mt-8 rounded-xl border border-brand-border bg-brand-panel p-6 text-sm text-gray-400">
          <h2 className="font-semibold text-white mb-3">
            OBS settings (60fps, 2560×1080)
          </h2>
          <ul className="list-disc list-inside space-y-1">
            <li>
              <strong>Settings → Stream:</strong> Service “Custom”, paste the
              Server (URL) and Stream Key above.
            </li>
            <li>
              <strong>Settings → Video:</strong> Output 2560×1080, FPS 60.
            </li>
            <li>
              <strong>Output (Advanced):</strong> Encoder x264 or NVENC, keyframe 2, CBR.
            </li>
          </ul>
          <p className="mt-3">
            After you add <code className="bg-brand-border px-1 rounded">MUX_PLAYBACK_ID</code> to Vercel and redeploy, the Live page will show your stream when you start in OBS.
          </p>
        </div>
      </div>
    </section>
  );
}
