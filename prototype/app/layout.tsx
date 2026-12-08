import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { CurrencyProvider } from "@/components/layout/currency";
import { Providers } from "@/components/layout/providers";
import { cookies } from "next/headers";
import { CURRENCY_COOKIE, isCurrency } from "@/lib/currency";
import { I18nProvider } from "@/components/layout/i18n-provider";
import { MESSAGES } from "@/lib/i18n/messages";
import { getLocale } from "@/lib/i18n/server";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

// PropChange's own OFL fonts (design-research/fonts): PC Sans = Inter, PC Display = Space Grotesk + Cyrillic,
// PC Mono = JetBrains Mono — all with ₴ and ▲▼ built in.
const sans = localFont({
  variable: "--font-pc-sans",
  display: "swap",
  src: [
    { path: "./fonts/PCSans-Regular.woff2", weight: "400" },
    { path: "./fonts/PCSans-Medium.woff2", weight: "500" },
    { path: "./fonts/PCSans-SemiBold.woff2", weight: "600" },
    { path: "./fonts/PCSans-Bold.woff2", weight: "700" },
  ],
});
const display = localFont({
  variable: "--font-pc-display",
  display: "swap",
  src: [
    { path: "./fonts/PCDisplay-Medium.woff2", weight: "500" },
    { path: "./fonts/PCDisplay-SemiBold.woff2", weight: "600" },
  ],
});
const mono = localFont({
  variable: "--font-pc-mono",
  display: "swap",
  src: [
    { path: "./fonts/PCMono-Regular.woff2", weight: "400" },
    { path: "./fonts/PCMono-SemiBold.woff2", weight: "600" },
  ],
});
const monoCond = localFont({ variable: "--font-pc-mono-cond", display: "swap", src: "./fonts/PCMonoCond-Regular.woff2" });

const DESCRIPTION =
  "Copy professional trading strategies with a Seat Contract. If the trader breaks it, your fee comes back. Non-custodial strategy market.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "PropChange — Take a Seat. Copy. Earn.", template: "%s — PropChange" },
  description: DESCRIPTION,
  applicationName: "PropChange",
  keywords: ["copy trading", "trading strategies", "seat contract", "non-custodial", "seat market", "USDC"],
  openGraph: {
    type: "website",
    siteName: "PropChange",
    title: "PropChange — Take a Seat. Copy. Earn.",
    description: DESCRIPTION,
    url: "/",
  },
  twitter: { card: "summary_large_image", site: "@propchange_io", creator: "@propchange_io", title: "PropChange — Take a Seat. Copy. Earn.", description: DESCRIPTION },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F7F8FD" },
    { media: "(prefers-color-scheme: dark)", color: "#07081A" },
  ],
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const locale = await getLocale();
  const ccy = (await cookies()).get(CURRENCY_COOKIE)?.value;
  return (
    <html lang={locale} suppressHydrationWarning className={`intro-done ${sans.variable} ${display.variable} ${mono.variable} ${monoCond.variable}`}>
      <body className="min-h-dvh font-sans">
        <I18nProvider locale={locale} messages={MESSAGES[locale]}>
          <CurrencyProvider initial={isCurrency(ccy) ? ccy : "USD"}>
            <Providers>{children}</Providers>
          </CurrencyProvider>
        </I18nProvider>
      </body>
    </html>
  );
}
