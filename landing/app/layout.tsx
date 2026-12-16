import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

// v2: PropChange's own open-source fonts (same files as propchange.vercel.app). The CSS variable names are kept from v1
// (--font-inter = body, --font-grotesk = display, --font-mono = mono) so every existing rule picks the new fonts up.
const inter = localFont({
  variable: "--font-inter",
  display: "swap",
  src: [
    { path: "./fonts/PCSans-Regular.woff2", weight: "400" },
    { path: "./fonts/PCSans-Medium.woff2", weight: "500" },
    { path: "./fonts/PCSans-SemiBold.woff2", weight: "600" },
    { path: "./fonts/PCSans-Bold.woff2", weight: "700" },
  ],
});
const grotesk = localFont({
  variable: "--font-grotesk",
  display: "swap",
  src: [
    { path: "./fonts/PCDisplay-Medium.woff2", weight: "500" },
    { path: "./fonts/PCDisplay-SemiBold.woff2", weight: "600" },
  ],
});
const mono = localFont({
  variable: "--font-mono",
  display: "swap",
  src: [
    { path: "./fonts/PCMono-Regular.woff2", weight: "400" },
    { path: "./fonts/PCMono-SemiBold.woff2", weight: "600" },
  ],
});

// The landing's own address (used for the social preview image links). On Vercel it is detected automatically;
// set NEXT_PUBLIC_SITE_URL when you add a custom domain.
const SITE =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3300");

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: "PropChange — Take a Seat. Copy. Earn.",
  description:
    "The first Seat Market. Verified traders sell a limited number of Seats in their strategies; you copy in your own account and get refunded if they break the rules. Join the waitlist.",
  openGraph: {
    title: "PropChange — the first Seat Market",
    description: "Take a Seat in a verified trader's strategy. Copy with protection. Join the waitlist.",
    type: "website",
  },
  twitter: { card: "summary_large_image", site: "@propchange_io" },
};

export const viewport: Viewport = { themeColor: "#07081A", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${mono.variable} ${grotesk.variable}`} suppressHydrationWarning>
      <head>
        {/* Skip the intro for reduced motion before first paint. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(matchMedia("(prefers-reduced-motion: reduce)").matches)document.documentElement.classList.add("intro-done")}catch(e){}`,
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
