import Link from "next/link";
import { ArrowUpRight } from "@/components/common/icons";
import { DEVNET_SEAT_MINT, DEVNET_SEAT_SYMBOL, devnetSeatHref } from "@/lib/devnet-public";

/** On the strategy page of the devnet Seat: tells visitors this one is real and sends them to try it. */
export function DevnetStrategyBanner() {
  return (
    <div className="mb-5 flex flex-wrap items-center justify-between gap-4 rounded-[20px] border border-up/30 bg-up/10 p-4 md:p-5">
      <div className="min-w-0">
        <p className="flex items-center gap-2 font-mono text-[12px] uppercase tracking-[0.08em] text-up">
          <i className="size-2 rounded-full bg-up shadow-[0_0_0_4px_rgba(61,220,151,0.18)]" /> Live on Solana devnet
        </p>
        <p className="mt-1.5 text-[15px] leading-[1.45]">
          This strategy’s Seat is a real token (<span className="font-mono">{DEVNET_SEAT_SYMBOL}</span>). Take a Seat with test USDC and settle it on-chain — kept (75/25) or breached (100% back).
        </p>
      </div>
      <div className="flex flex-wrap gap-2">
        <Link prefetch={false} href={devnetSeatHref()} className="inline-flex h-11 items-center gap-2 rounded-full bg-primary px-5 text-[15px] font-semibold text-on-primary hover:bg-primary-hover">
          Take a Seat on devnet →
        </Link>
        <a
          href={`https://explorer.solana.com/address/${DEVNET_SEAT_MINT}?cluster=devnet`}
          target="_blank"
          rel="noreferrer"
          className="inline-flex h-11 items-center gap-1.5 rounded-full border border-border-strong px-5 text-[15px] font-semibold hover:bg-bg-muted"
        >
          Explorer <ArrowUpRight className="size-4" />
        </a>
      </div>
    </div>
  );
}
