# BL0WDART – Stream VODs & Clips

A Next.js site for your gaming stream: **live stream on your own URL**, VODs, sign-up with **Clerk**, and custom **stream URL + key** for OBS. Deploys on **Vercel**.

## Features

- **Live stream** – When you go live in OBS, the stream appears on the **Live** page.
- **Your own stream URL and key** – Generated for this site (via Mux). Use 60fps, 2560×1080 in OBS.
- **Sign up / Sign in** – Clerk (keyless in dev; add keys when you claim the app).
- **VODs & clips** – Edit `src/data/videos.ts` to add YouTube/Twitch links.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Sign in/Sign up works in **keyless mode** (no Clerk keys needed at first).

## Get your custom stream URL and key

1. **Mux** (provides the stream URL and key; Vercel does not generate these):
   - Sign up at [mux.com](https://mux.com).
   - In **Settings → Access tokens**, create a token with **Mux Video** read + write.
   - In Vercel (or `.env.local`), set:
     - `MUX_TOKEN_ID`
     - `MUX_TOKEN_SECRET`

2. **On your site:**
   - Sign in, open **Go Live**.
   - Click **Generate my website stream key**.
   - You get:
     - **Server (Stream URL)** – e.g. `rtmps://global-live.mux.com:443/app`
     - **Stream Key** – use only in OBS, keep private.
     - **Playback ID** – add in Vercel as `MUX_PLAYBACK_ID` and redeploy.

3. **In OBS:**
   - **Stream** tab: Service = **Custom**, Server = the URL above, Key = the stream key.
   - **Video**: 2560×1080, 60 FPS (or 4K if you prefer).
   - Start streaming; your **Live** page will show the stream.

## Deploy on Vercel

1. Push the repo to **GitHub** and import it in [Vercel](https://vercel.com).
2. In the project **Settings → Environment variables**, add:
   - `MUX_TOKEN_ID`, `MUX_TOKEN_SECRET` (from Mux).
   - After first “Generate my website stream key”: `MUX_PLAYBACK_ID`.
   - (Optional) Clerk keys when you claim the app: `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`, `CLERK_SECRET_KEY`.
3. Redeploy. Your custom stream URL and key from **Go Live** stay the same; only `MUX_PLAYBACK_ID` tells the site which stream to show on **Live**.

## Add your VODs

Edit **`src/data/videos.ts`**: add entries with `source: "youtube"` or `"twitch"`, `videoId`, and optional `featured: true`.

---

All your videos and live stream in one place — BL0WDART on Vercel.
