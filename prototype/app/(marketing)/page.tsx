import { DisciplineCards } from "@/components/home/discipline-cards";
import { TokenPanel } from "@/components/home/token-panel";
import { CtaBanner, FactsStrip, FaqSection, HowItWorksCards, InvestorsSection } from "@/components/home/landing-sections";
import { RefundCalculator } from "@/components/home/refund-calculator";
import { HomeHero } from "@/components/home/home-hero";
import { ScrollReveal } from "@/components/home/scroll-reveal";
import { cookies } from "next/headers";
import { Accordion } from "@/components/ui/accordion";
import { getT } from "@/lib/i18n/server";
import { getHomeData } from "@/lib/mock-api";

const faq = [
  { q: "Is my money held by PropChange?", a: "No. Your trading capital stays in your own Binance, Bybit or MT5 account. PropChange only receives a trade-only key — keys with withdrawal permission are rejected. The only thing held in escrow is your Seat Fee in USDC." },
  { q: "What is a Seat?", a: "A Seat is the right to copy one strategy up to a fixed Seat Allocation (e.g. $3,000 of your own capital) for as long as the Seat Fee is paid. Seats are limited by the strategy's Capacity so late followers don't become exit liquidity." },
  { q: "What happens if the trader breaks the rules?", a: "Copying stops immediately for all Seats. For a hard breach (drawdown, daily loss, leverage, position size, prohibited instrument) your full Epoch fee is refunded. Soft breaches are refunded pro-rata." },
  { q: "Can I resell my Seat?", a: "A Seat is a token in your wallet, so it can change hands. The Seat market (resale with a 5% trader and 2% platform royalty) is in development; today a Seat can be bought and refunded on Solana devnet." },
  { q: "Which exchanges are supported?", a: "Binance, Bybit and MT5. You connect a trade-only API key — keys with withdrawal permission are rejected, so your capital never leaves your account." },
];

export default async function Home() {
  const [data, t, jar] = await Promise.all([getHomeData(), getT(), cookies()]);
  const authed = jar.get("pc_auth")?.value === "1";

  return (
    <>
      <HomeHero initialLoggedIn={authed} />
      <ScrollReveal />
      {/* everything below slides over the pinned hero */}
      <div className="home-overlay">
      {/* v2 order (design-research/README-v2.md §4): facts → Seats → how it works → fee → Solana → FAQ → CTA */}
      <FactsStrip />
      <DisciplineCards boards={data.seatBoards} />
      <HowItWorksCards />
      {/* fee calculator + the live token, side by side (mock: design-research/v2-preview/home-v2.jpg) */}
      <section aria-label="Fees and token" className="py-14 md:py-20">
        <div className="container-market">
          <div className="mx-auto grid max-w-[1140px] gap-4 md:grid-cols-2">
            <RefundCalculator bare />
            <TokenPanel bare />
          </div>
        </div>
      </section>
      <InvestorsSection />
      <FaqSection title="Questions, answered." viewAll={t("home.viewAll")}>
        <Accordion items={faq} plain />
      </FaqSection>
      <CtaBanner loggedIn={authed} />
      </div>
    </>
  );
}
