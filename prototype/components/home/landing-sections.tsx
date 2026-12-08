import { ArrowRight, ArrowUpRight, LifeBuoy } from "@/components/common/icons";
import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

/** Small pill above a section title. */
export function Eyebrow({ children, live }: { children: React.ReactNode; live?: boolean }) {
  return (
    <div data-reveal className="flex justify-center">
      <span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/70 px-3.5 py-1.5 text-[12.5px] font-medium text-secondary backdrop-blur">
        {live ? <span className="live-dot" /> : <span className="size-1.5 rounded-full bg-primary" />}
        {children}
      </span>
    </div>
  );
}

/** Product facts, not traction numbers (we don't invent stats). */
export const FACTS = [
  { big: "30 days", label: "one Epoch" },
  { big: "75 / 25", label: "trader / PropChange if kept" },
  { big: "Fee back", label: "if the rules are broken" },
  { big: "Token-2022", label: "every Seat is a token on Solana" },
];

/** v2: four plain facts in one bordered row — no filled panel (accent is for the main button only). */
export function FactsStrip() {
  return (
    <section aria-label="PropChange in short" className="container-market pb-12 pt-2 md:pb-16 lg:hidden">
      <ul data-reveal className="mx-auto grid max-w-[1140px] grid-cols-2 border-y border-border md:grid-cols-4">
        {FACTS.map((f, i) => (
          <li key={f.big} className={cn("px-2 py-6 md:px-6 md:py-8", i % 2 === 1 && "border-l border-border", i >= 2 && "border-t border-border md:border-t-0", i === 2 && "md:border-l")}>
            <div className="font-display text-[30px] font-medium leading-none md:text-[40px]">{f.big}</div>
            <div className="mt-2 text-[13px] text-secondary">{f.label}</div>
          </li>
        ))}
      </ul>
    </section>
  );
}

const STEPS_V2 = [
  { n: "01 · Pick", title: "Choose a verified strategy", body: "Real history, and a Seat Contract built from it: drawdown, daily loss, leverage.", cls: "bg-[#9FB0F2] text-[#161C47]", sub: "text-[#161C47]/70", art: <img src="/brand/v2/chart-periwinkle.png" alt="" className="absolute bottom-4 right-4 w-[150px]" /> },
  { n: "02 · Take a Seat", title: "Pay the Seat fee in USDC", body: "Seats are limited. The fee waits in escrow for the 30-day Epoch.", cls: "border border-border bg-surface text-text", sub: "text-secondary", art: <img src="/brand/v2/seat-3d-periwinkle.png" alt="" className="absolute -bottom-6 left-5 w-[230px] drop-shadow-[0_24px_30px_rgba(30,45,170,0.45)]" /> },
  { n: "03 · Copy", title: "Trades copy into your account", body: "Trade-only keys. Keys with withdrawal rights are rejected.", cls: "bg-[#E4E9FB] text-[#161C47]", sub: "text-[#161C47]/70", art: (
      <>
        <img src="/brand/v2/binance.svg" alt="Binance" className="absolute bottom-[120px] left-6 h-[52px] -rotate-[7deg]" />
        <img src="/brand/v2/bybit.svg" alt="Bybit" className="absolute bottom-[68px] left-[104px] h-[52px] rotate-[6deg]" />
        <img src="/brand/v2/mt5.svg" alt="MT5" className="absolute bottom-[18px] left-12 h-[52px] -rotate-[3deg]" />
      </>
    ) },
  { n: "04 · Settle", title: "Kept → trader paid. Broken → fee back.", body: "75% to the trader, 25% to PropChange — or a full refund to you.", cls: "border border-border bg-[linear-gradient(160deg,#1b2470,#0f1020)] text-white", sub: "text-white/70", art: (
      <>
        <img src="/brand/v2/kept.svg" alt="Rules kept" className="absolute bottom-[90px] left-6 h-[52px] -rotate-[6deg]" />
        <img src="/brand/v2/refund.svg" alt="Fee back" className="absolute bottom-[30px] left-[64px] h-[52px] rotate-[5deg]" />
      </>
    ) },
];

/** v2 "How a Seat works": four colour-coded step cards (radius 28), left-aligned title. */
export function HowItWorksCards() {
  return (
    <section aria-label="How it works" className="py-16 md:py-24">
      <div className="container-market">
        <div className="mx-auto max-w-[1140px]">
          <p data-reveal className="font-mono text-[12px] uppercase tracking-[0.08em] text-primary-text dark:text-accent">How a Seat works</p>
          <h2 data-reveal className="mt-3 font-display text-[36px] font-semibold leading-[1.05] md:text-[56px]">Pay only for discipline.</h2>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS_V2.map((s, i) => (
              <div key={s.n} data-reveal={String(i + 1)} className={cn("lift relative flex h-[400px] flex-col overflow-hidden rounded-[28px] p-7 lg:h-[440px]", s.cls)}>
                <span className={cn("font-mono text-[12px] uppercase tracking-[0.08em]", s.sub)}>{s.n}</span>
                <h3 className="mt-3 font-display text-[28px] font-semibold leading-[1.08] lg:text-[30px]">{s.title}</h3>
                <p className={cn("mt-3 text-[15px] leading-[1.45]", s.sub)}>{s.body}</p>
                {s.art}
              </div>
            ))}
          </div>
          <div data-reveal className="mt-8">
            <Link href="/how-it-works" className="inline-flex h-11 items-center gap-2 rounded-full border border-border-strong px-6 text-[15px] font-semibold transition-colors hover:bg-bg-muted">
              See how it works <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

/** v2 pastel call-to-action banner with the 3D seat. */
export function CtaBanner({ loggedIn }: { loggedIn: boolean }) {
  return (
    <section aria-label="Get started" className="container-market py-10 md:py-16">
      {/* v2: the one pastel promo panel on the page — ink text on periwinkle in both themes */}
      <div data-reveal className="relative mx-auto max-w-[1140px] overflow-hidden rounded-[28px] bg-[#9FB0F2] bg-[url(/brand/v2/cta-panel.svg)] bg-cover bg-center px-7 py-10 text-[#161C47] md:px-14 md:py-14">
        <div className="relative grid items-center gap-6 md:grid-cols-[1fr_auto]">
          <div>
            <h2 className="font-display text-[44px] font-semibold leading-[0.98] md:text-[64px]">take your seat.</h2>
            <p className="mt-4 max-w-[420px] text-[16px] text-[#161C47]/75">Join the waitlist — Seats open in waves.</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href={loggedIn ? "/strategies" : "/signup"}
                className="inline-flex h-12 items-center gap-2 rounded-full bg-[#161C47] px-7 text-[15px] font-semibold text-white transition-colors hover:bg-[#242c63]"
              >
                {loggedIn ? "Explore strategies" : "Take a Seat"} <ArrowRight className="size-4" />
              </Link>
            </div>
          </div>
          <div aria-hidden className="relative mx-auto hidden aspect-square w-[300px] md:block">
            <Image src="/brand/v2/seat-3d-periwinkle.png" alt="" fill sizes="300px" className="hero-seat object-contain drop-shadow-[0_30px_40px_rgba(10,20,90,0.45)]" />
          </div>
        </div>
      </div>
    </section>
  );
}

/** FAQ in two columns: heading + support on the left, the questions on the right. */
export function FaqSection({ title, viewAll, children }: { title: string; viewAll: string; children: React.ReactNode }) {
  return (
    <section aria-label={title} className="relative isolate overflow-hidden pb-20 pt-10 md:pt-16">
      <div className="container-market">
        <div className="mx-auto grid max-w-[1140px] gap-8 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.4fr)] md:gap-14">
          <div data-reveal>
            <h2 className="text-[36px] leading-[1.02] font-semibold tracking-[-0.03em] md:text-[56px]">{title}</h2>
            <p className="mt-3 max-w-[320px] text-[15px] text-secondary">Short answers about Seats, escrow and refunds.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/faq" className="inline-flex h-11 items-center gap-1.5 rounded-full border border-border-strong px-5 text-[14px] font-semibold transition-colors hover:bg-bg-muted">
                {viewAll} <ArrowUpRight className="size-4" />
              </Link>
              <Link href="/support" className="inline-flex h-11 items-center gap-2 rounded-full px-4 text-[14px] font-semibold text-primary-text transition-colors hover:bg-primary-soft">
                <LifeBuoy className="size-4" /> Support
              </Link>
            </div>
          </div>
          <div data-reveal="2">{children}</div>
        </div>
      </div>
    </section>
  );
}

const WHY_SOLANA = [
  { k: "01", title: "Escrow you can check", body: "Seat fees sit in a dedicated USDC escrow account on Solana. Anyone can check the balance and every transfer in Explorer." },
  { k: "02", title: "A Seat you own", body: "Each Seat is one token in your wallet. Keep it for the Epoch or resell it to the next follower." },
  { k: "03", title: "Refunds without asking", body: "When a contract breaks, escrow pays the Seat fee back in one transaction. No support ticket, no waiting." },
  { k: "04", title: "Fast and cheap", body: "Buying, reselling or refunding a Seat costs a fraction of a cent and settles in seconds." },
];

/** "Why Solana" — four numbered columns on hairlines, square corners (BingX trust-row style). */
export function WhySolana() {
  return (
    <section aria-label="Why Solana" className="py-16 md:py-24">
      <div className="container-market">
        <div className="mx-auto max-w-[1140px]">
          <h2 data-reveal className="max-w-[720px] text-[36px] leading-[1.02] font-semibold tracking-[-0.03em] md:text-[56px]">
            Why this lives on <span className="sol-text-gradient">Solana</span>
          </h2>
          <p data-reveal="1" className="mt-4 max-w-[520px] text-[16px] text-secondary">
            The money part of a Seat — escrow, ownership, refund — is enforced by a program, not by our promise.
          </p>
          <div className="mt-12 grid border-t border-border sm:grid-cols-2 lg:grid-cols-4">
            {WHY_SOLANA.map((w, i) => (
              <div
                key={w.k}
                data-reveal={String(i + 1)}
                className={cn("group border-b border-border py-8 sm:pr-8 lg:border-b-0", i > 0 && "lg:border-l lg:pl-8", i % 2 === 1 && "sm:border-l sm:pl-8 lg:pl-8")}
              >
                <div className="transition-transform duration-300 group-hover:-translate-y-1.5">
                  <span className="tnum text-[13px] font-semibold text-primary-text">{w.k}</span>
                  <h3 className="mt-4 text-[22px] font-bold tracking-[-0.025em]">{w.title}</h3>
                  <p className="mt-2 text-[15.5px] leading-7 text-secondary">{w.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

const INVESTOR_POINTS = [
  { k: "Market", v: "$2.6B", sub: "spent on copy trading every year (Binance, Bybit, eToro)" },
  { k: "Model", v: "25% · 2%", sub: "of every kept Seat fee · of every Seat resale" },
  { k: "Stage", v: "Live MVP", sub: "web app live, Seat token + USDC escrow on Solana devnet" },
  { k: "Edge", v: "Refund", sub: "the only copy trading where breaking the rules costs the trader" },
];

/** NextVibe-style "For investors": headline + two links on the left, four points on hairlines on the right. */
export function InvestorsSection() {
  return (
    <section aria-label="For investors" className="py-16 md:py-24">
      <div className="container-market">
        <div className="mx-auto grid max-w-[1140px] gap-10 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.3fr)] md:gap-16">
          <div>
            <h2 data-reveal className="text-[36px] font-semibold leading-[1.02] tracking-[-0.03em] md:text-[56px]">For investors</h2>
            <p data-reveal="1" className="mt-5 max-w-[380px] text-[17px] leading-7 text-secondary">
              PropChange turns copy trading into a market of limited, refundable Seats. Happy to talk — the deck has the full story.
            </p>
            <div data-reveal="2" className="mt-8 flex flex-wrap gap-3">
              <a
                href="https://drive.google.com/file/d/12FNpEjeg7JDgtMtVkxle2bfCAMK8L31m/view?usp=sharing"
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-12 items-center gap-2 rounded-full bg-primary px-7 text-[15px] font-semibold text-on-primary transition-colors hover:bg-primary-hover"
              >
                View pitch deck <ArrowUpRight className="size-4" />
              </a>
              <Link href="/support" className="inline-flex h-12 items-center rounded-full border border-border-strong px-7 text-[15px] font-semibold transition-colors hover:bg-bg-muted">
                Contact us
              </Link>
            </div>
          </div>
          <div className="grid border-t border-border sm:grid-cols-2">
            {INVESTOR_POINTS.map((p, i) => (
              <div
                key={p.k}
                data-reveal={String(i + 1)}
                className={cn("group border-b border-border py-7", i % 2 === 1 ? "sm:border-l sm:pl-8" : "sm:pr-8")}
              >
                <div className="transition-transform duration-300 group-hover:-translate-y-1.5">
                  <div className="text-[13px] font-semibold uppercase tracking-[0.12em] text-tertiary">{p.k}</div>
                  <div className="mt-3 text-[34px] font-bold leading-[1.05] tracking-[-0.04em] md:text-[40px]">{p.v}</div>
                  <div className="mt-2 text-[14.5px] leading-6 text-secondary">{p.sub}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
