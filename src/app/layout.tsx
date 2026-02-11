import type { Metadata } from "next";
import {
  ClerkProvider,
  SignInButton,
  SignUpButton,
  SignedIn,
  SignedOut,
  UserButton,
} from "@clerk/nextjs";
import { Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-clash",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: "BL0WDART – Stream VODs & Clips",
  description: "Watch gaming streams, VODs, and clips from BL0WDART.",
  openGraph: {
    title: "BL0WDART – Stream VODs & Clips",
    description: "Watch gaming streams, VODs, and clips from BL0WDART.",
  },
};

const hasClerkKeys =
  typeof process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY === "string" &&
  process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY.length > 0;

function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-brand-border/50 bg-brand-dark/80 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
        <a
          href="/"
          className="font-display font-bold text-xl tracking-tight"
        >
          <span className="text-brand-accent">BL0W</span>
          <span className="text-white">DART</span>
        </a>
        <nav className="flex items-center gap-6 text-sm">
          <a
            href="/live"
            className="text-gray-400 hover:text-brand-accent transition-colors"
          >
            Live
          </a>
          <a
            href="#videos"
            className="text-gray-400 hover:text-brand-accent transition-colors"
          >
            Videos
          </a>
          <a
            href="#featured"
            className="text-gray-400 hover:text-brand-accent transition-colors"
          >
            Featured
          </a>
          {hasClerkKeys ? (
            <>
              <SignedOut>
                <SignInButton mode="modal">
                  <button
                    type="button"
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    Sign In
                  </button>
                </SignInButton>
                <SignUpButton mode="modal">
                  <button
                    type="button"
                    className="rounded-full bg-brand-accent px-4 py-2 text-sm font-medium text-brand-dark hover:bg-brand-accentDim transition-colors"
                  >
                    Sign Up
                  </button>
                </SignUpButton>
              </SignedOut>
              <SignedIn>
                <a
                  href="/go-live"
                  className="text-gray-400 hover:text-brand-accent transition-colors"
                >
                  Go Live
                </a>
                <UserButton
                  afterSignOutUrl="/"
                  appearance={{
                    elements: {
                      avatarBox: "w-8 h-8",
                    },
                  }}
                />
              </SignedIn>
            </>
          ) : null}
        </nav>
      </div>
    </header>
  );
}

function LayoutContent({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
    >
      <body className="font-sans antialiased bg-brand-dark text-gray-200 min-h-screen bg-grid">
        <Header />
        <main className="pt-14 min-h-screen">{children}</main>
        <footer className="border-t border-brand-border/50 py-8 mt-16">
          <div className="max-w-6xl mx-auto px-4 text-center text-gray-500 text-sm">
            <p>
              All videos go here — stream VODs & clips from BL0WDART. Built for
              Vercel.
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  if (hasClerkKeys) {
    return (
      <ClerkProvider>
        <LayoutContent>{children}</LayoutContent>
      </ClerkProvider>
    );
  }
  return <LayoutContent>{children}</LayoutContent>;
}
