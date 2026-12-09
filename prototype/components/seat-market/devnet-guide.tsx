"use client";
import Image from "next/image";
import { useState } from "react";
import { ArrowDown, ArrowUpRight, ChevronRight } from "@/components/common/icons";
import { DuoWallet } from "@/components/common/duo-icons";
import { cn } from "@/lib/utils";
import { PhantomInstall } from "./phantom-install";

/**
 * "How to test it on Solana devnet?" — WhiteBIT-style stepper: numbers 1–4 on top, one big colour card per step
 * (visual left, one sentence + one button right). Shown only on the on-chain Seat (alt-momentum-x).
 */
const STEPS = [
  {
    label: "Install Phantom",
    text: "Add the Phantom wallet to your browser or phone.",
    bg: "#9FB0F2",
    cta: { href: "https://phantom.com/download", label: "Get Phantom", external: true },
    visual: "wallet",
  },
  {
    label: "Switch to Devnet",
    text: "In Phantom turn on Testnet Mode and pick Solana Devnet. Test money only.",
    bg: "#C9BDF6",
    cta: null,
    visual: "path",
  },
  {
    label: "Get test USDC",
    text: "Connect your wallet below and press Get 100 test USDC. No SOL needed — we pay the fees.",
    bg: "#A6E3C8",
    cta: { href: "#devnet", label: "Open the devnet panel", external: false },
    visual: "panel",
  },
  {
    label: "Take a Seat",
    text: "Take a Seat, then simulate Epoch kept (75/25) or a breach (100% back). Every step opens in Solana Explorer.",
    bg: "#E4E9FB",
    cta: { href: "#devnet", label: "Open the devnet panel", external: false },
    visual: "explorer",
  },
] as const;

const PATH = ["Settings", "Developer Settings", "Testnet Mode: on", "Solana Devnet"];

function Visual({ kind }: { kind: (typeof STEPS)[number]["visual"] }) {
  if (kind === "wallet")
    return (
      <div className="flex h-full flex-col items-center justify-center gap-6 p-8 text-[#161C47]">
        <span className="grid size-28 place-items-center rounded-[28px] bg-white/70">
          <DuoWallet className="size-14" />
        </span>
        <div className="flex flex-wrap justify-center gap-2">
          {["Chrome", "Brave", "Firefox", "iOS", "Android"].map((x) => (
            <span key={x} className="rounded-full bg-[#161C47] px-3 py-1 text-[13px] font-semibold text-white">
              {x}
            </span>
          ))}
        </div>
      </div>
    );
  if (kind === "path")
    return (
      <div className="flex h-full flex-col justify-center gap-2.5 p-8 text-[#161C47]">
        <span className="mb-1 font-mono text-[12px] uppercase tracking-[0.12em] opacity-70">Phantom</span>
        {PATH.map((p, i) => (
          <div key={p} className="flex items-center gap-2">
            <span className={cn("rounded-[12px] px-4 py-2.5 text-[15px] font-semibold", i === PATH.length - 1 ? "bg-[#161C47] text-white" : "bg-white/80")}>{p}</span>
            {i < PATH.length - 1 ? <ChevronRight className="size-4 opacity-60" /> : null}
          </div>
        ))}
      </div>
    );
  // Whole screenshot, never cropped: padded inside the colour card, rounded on all four corners.
  const img = kind === "panel" ? { src: "/brand/try/panel.jpg", w: 720, h: 1210 } : { src: "/brand/try/explorer-settle.jpg", w: 2560, h: 1800 };
  return (
    <div className="flex h-full items-center justify-center p-5 md:p-8">
      <Image
        src={img.src}
        alt={kind === "panel" ? "PropChange devnet panel" : "Settle transaction in Solana Explorer"}
        width={img.w}
        height={img.h}
        sizes="(min-width: 1024px) 520px, 90vw"
        className="h-auto max-h-[260px] w-auto max-w-full rounded-[14px] border border-[#161C47]/15 shadow-[0_12px_32px_-12px_rgba(22,28,71,0.45)] md:max-h-[340px]"
      />
    </div>
  );
}

export function DevnetGuide() {
  const [i, setI] = useState(0);
  const s = STEPS[i];
  return (
    <section id="devnet-guide" className="mt-4 scroll-mt-24 rounded-[28px] border border-border bg-surface p-4 md:p-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h2 className="font-display text-[24px] font-semibold leading-tight md:text-[30px]">How to test it on Solana devnet?</h2>
        <ol className="flex items-center" aria-label="Steps">
          {STEPS.map((x, k) => (
            <li key={x.label} className="flex items-center">
              <button
                type="button"
                onClick={() => setI(k)}
                aria-current={k === i ? "step" : undefined}
                aria-label={`Step ${k + 1}: ${x.label}`}
                className={cn(
                  "grid size-11 place-items-center rounded-full border-2 font-display text-[18px] font-semibold transition-colors md:size-12",
                  k === i ? "border-text bg-text text-bg" : "border-border-strong text-secondary hover:text-text",
                )}
              >
                {k + 1}
              </button>
              {k < STEPS.length - 1 ? <span aria-hidden className="mx-1.5 w-6 border-t-2 border-dashed border-border-strong md:w-10" /> : null}
            </li>
          ))}
        </ol>
      </div>

      <div className="mt-5 grid overflow-hidden rounded-[24px] text-[#161C47] md:grid-cols-2" style={{ background: s.bg }}>
        <div className="relative min-h-[220px] md:min-h-[300px]">
          <Visual kind={s.visual} />
        </div>
        <div className="flex flex-col justify-center gap-4 p-6 md:p-10">
          <span className="font-mono text-[12px] uppercase tracking-[0.18em] opacity-70">
            Step {i + 1} · {s.label}
          </span>
          <p className="font-display text-[22px] font-semibold leading-[1.2] md:text-[28px]">{s.text}</p>
          <div className="flex flex-wrap items-center gap-2">
            {s.visual === "wallet" ? (
              <PhantomInstall label="Get Phantom" className="h-12 bg-[#161C47] px-6 text-[15px] text-white hover:bg-[#161C47] hover:opacity-90" />
            ) : s.cta ? (
              <a
                href={s.cta.href}
                target={s.cta.external ? "_blank" : undefined}
                rel={s.cta.external ? "noreferrer" : undefined}
                className="inline-flex h-12 items-center gap-2 rounded-full bg-[#161C47] px-6 text-[15px] font-semibold text-white transition-opacity hover:opacity-90"
              >
                {s.cta.label} {s.cta.external ? <ArrowUpRight className="size-4" /> : <ArrowDown className="size-4" />}
              </a>
            ) : null}
            {i < STEPS.length - 1 ? (
              <button type="button" onClick={() => setI(i + 1)} className="inline-flex h-12 items-center gap-1 rounded-full border border-[#161C47]/30 px-5 text-[15px] font-semibold hover:bg-[#161C47]/10">
                Next step <ChevronRight className="size-4" />
              </button>
            ) : null}
          </div>
        </div>
      </div>

      <p className="mt-3 text-[13px] text-secondary">
        No wallet? Every step is on-chain:{" "}
        <a href="https://explorer.solana.com/address/FMpGes9KgWbSn1oisHyXawiiGcMvZddx6JbcqNDa4HRL?cluster=devnet" target="_blank" rel="noreferrer" className="font-semibold text-primary-text hover:underline dark:text-accent">
          escrow on Explorer ↗
        </a>
        . Problems? Phantom must be on Solana Devnet; get test USDC before taking a Seat; if the feed says “RPC busy”, wait 15 s.
      </p>
    </section>
  );
}
