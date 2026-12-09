"use client";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useApp } from "@/components/layout/providers";
import { buttonVariants } from "@/components/ui/button";
import { DuoKept, DuoRefund, DuoSeatPlus } from "@/components/common/duo-icons";
import { cn } from "@/lib/utils";
import { FACTS } from "./landing-sections";

const Google = () => (
  <svg viewBox="0 0 24 24" className="size-5" aria-hidden>
    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" />
    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
  </svg>
);
const Apple = () => (
  <svg viewBox="0 0 24 24" className="size-5 fill-current" aria-hidden>
    <path d="M16.4 12.6c0-2.5 2-3.6 2.1-3.7-1.2-1.7-3-1.9-3.6-2-1.5-.2-3 .9-3.8.9-.8 0-2-.9-3.3-.8-1.7 0-3.3 1-4.1 2.5-1.8 3.1-.5 7.6 1.3 10.1.8 1.2 1.8 2.6 3.1 2.5 1.2 0 1.7-.8 3.2-.8s1.9.8 3.2.8c1.3 0 2.2-1.2 3-2.4.9-1.4 1.3-2.7 1.3-2.8 0 0-2.4-.9-2.4-3.3zM14 5.1c.7-.8 1.1-1.9 1-3.1-1 0-2.2.7-2.9 1.5-.6.7-1.2 1.9-1 3 1.1.1 2.2-.6 2.9-1.4z" />
  </svg>
);

/**
 * Landing header, exchange-style: headline + one short line on the left, artwork in its own
 * column on the right. Logged out → email sign-up (plus Google / Apple); logged in → go trade.
 * Fills the first screen down to the status-bar ticker.
 */
export function HomeHero({ initialLoggedIn }: { initialLoggedIn: boolean }) {
  const app = useApp();
  const router = useRouter();
  const ref = useRef<HTMLElement>(null);
  const [email, setEmail] = useState("");
  const loggedIn = app.loggedIn || initialLoggedIn;

  // height = viewport minus everything above the hero and the fixed ticker below it
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const fit = () => {
      // header + topic bar are pinned, so their heights give both the hero's natural top and where it sticks
      // while the next sections slide over it
      const header = document.querySelector<HTMLElement>("header");
      const above = el.previousElementSibling as HTMLElement | null;
      const top = (header?.offsetHeight ?? 0) + (above?.offsetHeight ?? 0);
      const bar = document.querySelector<HTMLElement>(".status-bar");
      const barH = bar && getComputedStyle(bar).display !== "none" ? bar.offsetHeight : 0;
      el.style.setProperty("--home-hero-offset", `${top + barH}px`);
      el.style.setProperty("--home-hero-top", `${top}px`);
    };
    fit();
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, []);

  return (
    <section ref={ref} className="home-hero flex items-center overflow-x-clip lg:pb-[120px]">
      {/* phones/tablets: flat faded grid; desktop keeps only the perspective grid at the bottom of the stage */}
      <div aria-hidden className="hero-bg-grid pointer-events-none absolute inset-0 lg:hidden" />
      {/* v2: perspective floor grid from the mock (icons/backgrounds/floor-grid.svg) */}
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[url(/brand/v2/floor-grid-lines.svg)] bg-cover bg-bottom opacity-70 dark:hidden" />
      {/* dark = the mock exactly: floor-grid.svg (with its own blue glow) at .55, screen-blended, over the full 760px incl. the header */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 top-0 hidden bg-[url(/brand/v2/floor-grid.svg)] bg-cover bg-bottom opacity-55 mix-blend-screen dark:block" />
      <HeroStage />
      {/* desktop: the four facts sit on the first screen, along the bottom of the hero (as in the mock) */}
      <div className="absolute inset-x-0 bottom-0 z-10 hidden h-[118px] border-t border-border bg-bg/60 lg:block dark:bg-[rgba(7,8,26,0.6)]">
        <ul className="mx-auto grid h-full max-w-[1440px] grid-cols-4">
          {FACTS.map((f, i) => (
            <li key={f.big} className={cn("border-r border-border pt-6", i === 0 ? "pl-20 pr-9" : "px-9", i === 3 && "border-r-0")}>
              <div className="font-display text-[34px] font-medium leading-none tracking-[-1px]">{f.big}</div>
              <div className="mt-2 text-[14px] text-secondary">{f.label}</div>
            </li>
          ))}
        </ul>
      </div>
      <div className="relative mx-auto flex w-full max-w-[1440px] flex-col items-start gap-2 px-6 py-10 sm:flex-row sm:items-center sm:gap-4 md:gap-6 md:px-12 lg:items-start lg:px-20 lg:pb-0 lg:pt-[110px]">
          {/* phone: the seat sits above the headline; tablet: right next to it (the big side stage is desktop-only) */}
          <div aria-hidden className="relative hidden aspect-square shrink-0 sm:order-last sm:block sm:w-[min(340px,40vw)] lg:hidden">
            <div className="hero-glow absolute inset-[-15%]" />
            <Image src="/brand/v2/seat-3d-periwinkle.png" alt="" fill priority sizes="300px" className="hero-seat seat-shadow object-contain" />
            <Image src="/brand/v2/coin-periwinkle.png" alt="" width={160} height={160} className="hero-item absolute left-[0%] top-[12%] h-auto w-[22%]" style={{ animationDuration: "5.2s" }} />
            <Image src="/brand/v2/shield-periwinkle.png" alt="" width={160} height={160} className="hero-item absolute right-[0%] top-[30%] h-auto w-[24%]" style={{ animationDelay: "-3s", animationDuration: "6.4s" }} />
          </div>
        <div className="relative z-10 w-full max-w-[540px] sm:min-w-0 sm:flex-1 lg:max-w-[640px]">
          {/* phone: space on top for a big seat on the right; the headline tucks in beside its lower half */}
          <div aria-hidden className="pointer-events-none relative -mb-12 -mr-8 -mt-8 ml-auto aspect-square w-[min(250px,66vw)] sm:hidden">
            <div className="hero-glow absolute inset-[-20%]" />
            <Image src="/brand/v2/seat-3d-periwinkle.png" alt="" fill priority sizes="250px" className="hero-seat seat-shadow object-contain" />
            {/* small 3D items fill the empty space left of the seat and by its legs */}
            <Image src="/brand/v2/card-periwinkle.png" alt="" width={120} height={120} className="hero-item absolute left-[-46%] top-[2%] h-auto w-[22%]" style={{ animationDelay: "-4.2s", animationDuration: "7s" }} />
            <Image src="/brand/v2/coin-periwinkle.png" alt="" width={120} height={120} className="hero-item absolute left-[-26%] top-[38%] h-auto w-[20%]" style={{ animationDelay: "-1.2s", animationDuration: "5.2s" }} />
            <Image src="/brand/v2/shield-periwinkle.png" alt="" width={120} height={120} className="hero-item absolute right-[10%] top-[72%] h-auto w-[20%]" style={{ animationDelay: "-3s", animationDuration: "6.4s" }} />
          </div>
          <p className="relative mb-3 flex items-center gap-2.5 font-mono text-[12px] uppercase tracking-[0.08em] text-primary-text md:mb-5 lg:mb-[22px] dark:text-accent">
            <i className="size-2 rounded-full bg-up shadow-[0_0_0_4px_rgba(61,220,151,0.18)]" /> Live on Solana devnet
          </p>
          {/* v2 hero D: lowercase display, second line in the accent */}
          <h1 className="relative font-display text-[44px] font-semibold leading-[0.98] min-[400px]:text-[48px] md:text-[80px] lg:text-[100px] lg:leading-[0.95] lg:tracking-[-3px]">
            take a seat.
            <br />
            <span className="text-primary-text dark:text-accent">copy. earn.</span>
          </h1>
          <p className="relative mt-4 max-w-[440px] text-[17px] leading-[1.5] text-secondary md:mt-6 md:text-[18px] lg:mt-[26px] lg:max-w-[540px] lg:text-[21px] lg:leading-[1.45]">Copy verified traders in your own exchange account. Rules broken? Your Seat fee comes back.</p>

          <form
            className="mt-6 flex max-w-[480px] flex-col gap-2 rounded-[28px] border border-border-strong bg-surface/60 p-1.5 backdrop-blur transition-[border-color,box-shadow] focus-within:border-primary-text/60 focus-within:shadow-[0_0_0_3px_var(--focus-ring)] sm:flex-row sm:rounded-full md:mt-8 lg:mt-9 lg:h-[76px] lg:w-[620px] lg:max-w-none lg:items-center lg:bg-[rgba(234,237,255,0.07)] lg:p-2 lg:pl-[30px]"
            onSubmit={(e) => {
              e.preventDefault();
              router.push(loggedIn ? "/strategies" : `/signup${email ? `?email=${encodeURIComponent(email)}` : ""}`);
            }}
          >
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your@email.com"
              aria-label="Email"
              className="h-11 w-full min-w-0 shrink-0 rounded-full bg-transparent px-4 text-[15px] text-text outline-none placeholder:text-tertiary focus-visible:shadow-none sm:w-auto sm:flex-1 lg:px-0 lg:text-[20px]"
            />
            <button type="submit" className={cn(buttonVariants({ size: "lg" }), "h-11 gap-2 rounded-full px-6 text-[15px] font-semibold lg:h-[60px] lg:px-7 lg:text-[17px]")}>
              <span aria-hidden className="font-sans">{"\uE000"}</span> Take a Seat
            </button>
          </form>
          {loggedIn ? (
            <Link href="/app" className="mt-4 inline-block text-[14px] font-semibold text-primary-text hover:underline lg:hidden dark:text-accent">
              My portfolio →
            </Link>
          ) : (
            <div className="lg:hidden">
              <div className="mt-4 flex items-center gap-3 md:mt-5">
                <span className="text-caption text-tertiary">Or continue with</span>
                {[
                  { label: "Google", I: Google },
                  { label: "Apple", I: Apple },
                ].map(({ label, I }) => (
                  <Link
                    key={label}
                    href="/signup"
                    aria-label={`Continue with ${label}`}
                    className="inline-flex size-11 items-center justify-center rounded-full border border-border-strong text-text transition-colors hover:bg-bg-muted"
                  >
                    <I />
                  </Link>
                ))}
              </div>
              <p className="mt-4 text-[14px] text-secondary md:mt-6">
                Already have an account?{" "}
                <Link href="/login" className="font-semibold text-primary-text hover:underline">
                  Log in
                </Link>
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

type FeedEvent = { signature: string; time: number | null; kind: "buy" | "refund" | "settle" | "escrow"; amount: number };
const EVENT_TEXT: Record<FeedEvent["kind"], { title: string; sub: string; tone: string }> = {
  buy: { title: "Seat bought", sub: "dUSDC into escrow", tone: "text-text" },
  refund: { title: "Refund paid", sub: "breach · fee back to follower", tone: "text-up" },
  settle: { title: "Epoch kept", sub: "75% trader · 25% platform", tone: "text-up" },
  escrow: { title: "Escrow transfer", sub: "Solana devnet", tone: "text-text" },
};

const EVENT_CARD: Record<FeedEvent["kind"], { title: string; detail: string; line2: string }> = {
  buy: { title: "Seat bought", detail: "ALTCMOME-E9", line2: "devnet transaction" },
  refund: { title: "Refund paid", detail: "breach simulated", line2: "dUSDC back to holder" },
  settle: { title: "Epoch kept", detail: "75 / 25", line2: "paid to trader and platform" },
  escrow: { title: "Escrow transfer", detail: "ALTCMOME-E9", line2: "devnet transaction" },
};

/** Two floating cards with the latest REAL devnet escrow events (no invented activity), placed as in the mock. */
function LiveCards() {
  const [events, setEvents] = useState<FeedEvent[]>([]);
  useEffect(() => {
    fetch("/api/devnet?feed=1", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .then((j) => {
        const evs: FeedEvent[] = (j?.events ?? []).filter((e: FeedEvent) => e.kind !== "escrow");
        // mock: a purchase on the left, an outcome (refund / kept) on the right
        const buy = evs.find((e) => e.kind === "buy");
        const outcome = evs.find((e) => e.kind !== "buy");
        setEvents([buy, outcome].filter(Boolean) as FeedEvent[]);
      })
      .catch(() => {});
  }, []);
  const slot = (e: FeedEvent) => (e.kind === "buy" ? { left: 690, top: 470 } : { right: 60, top: 410 });
  return (
    <>
      {events.map((e, i) => {
        const c = EVENT_CARD[e.kind];
        return (
          <a
            key={e.signature}
            href={`https://explorer.solana.com/tx/${e.signature}?cluster=devnet`}
            target="_blank"
            rel="noreferrer"
            className="hero-float hero-live-card pointer-events-auto absolute z-20 flex w-[350px] items-center gap-3 rounded-[18px] border border-border-strong bg-surface/90 px-4 py-3.5 backdrop-blur-[8px]"
            style={{ ...slot(e), animationDelay: `${-i * 2.6}s` }}
          >
            <span className="grid size-10 shrink-0 place-items-center rounded-[12px] bg-[rgba(159,176,242,0.14)] text-primary-text dark:text-accent">
              {e.kind === "buy" ? <DuoSeatPlus className="size-[22px]" /> : e.kind === "refund" ? <DuoRefund className="size-[22px]" /> : <DuoKept className="size-[22px]" />}
            </span>
            <span className="whitespace-nowrap text-[14px] leading-[1.35] text-secondary">
              <b className="font-semibold text-text">{c.title}</b> · {c.detail}
              <br />
              {c.line2}
            </span>
            <span className="ml-auto whitespace-nowrap font-mono text-[12px] text-primary-text dark:text-accent">Explorer ↗</span>
          </a>
        );
      })}
    </>
  );
}

/** Right-hand stage: soft glow + perspective grid, the 3D seat, and live devnet event cards around it. */
function HeroStage() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-y-0 left-1/2 hidden w-[1440px] -translate-x-1/2 lg:block">
      <div className="absolute right-[120px] top-[157px] aspect-square w-[500px]">
        <Image src="/brand/v2/seat-3d-periwinkle.png" alt="" fill priority sizes="500px" className="hero-seat seat-shadow object-contain" />
      </div>
      <LiveCards />
    </div>
  );
}
