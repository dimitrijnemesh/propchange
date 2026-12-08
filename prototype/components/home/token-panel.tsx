import { ArrowUpRight } from "@/components/common/icons";
import Link from "next/link";
import config from "@/lib/devnet-config.json";

const short = (a: string) => `${a.slice(0, 4)}…${a.slice(-4)}`;
const explorer = (a: string) => `https://explorer.solana.com/address/${a}?cluster=devnet`;

/** v2 "Every Seat is a token": the real devnet addresses behind the live Seat, each linked to Solana Explorer. */
export function TokenPanel({ bare }: { bare?: boolean } = {}) {
  const rows = [
    { k: `Seat token · ${config.seat.symbol}`, v: config.seat.mint },
    { k: "Test USDC (dUSDC)", v: config.usdcMint },
    { k: "Escrow", v: config.escrow },
  ];
  const card = (
        <div data-reveal className={bare ? "relative flex h-full flex-col gap-6 overflow-hidden rounded-[28px] border border-border bg-[#0f1020] bg-[url(/brand/v2/solana-wave.svg)] bg-cover bg-right-bottom p-6 text-[#EAEDFF] md:p-8" : "relative mx-auto grid max-w-[1140px] items-center gap-8 overflow-hidden rounded-[28px] border border-border bg-gradient-to-br from-surface to-bg p-7 md:grid-cols-[1fr_1.1fr] md:p-10"}>
          <div>
            {/* badge with the Solana gradient border (mock: .solb) */}
            <span className="inline-flex rounded-full bg-[linear-gradient(90deg,#9FB0F2,#9945FF,#14F195)] p-px">
              <span className="inline-flex h-8 items-center gap-2 rounded-full bg-[#0f1020] px-3.5 text-[13px] font-semibold text-[#EAEDFF]">
                <span className="live-dot" /> Live on Solana devnet
              </span>
            </span>
            <h2 className="mt-3 font-display text-[36px] font-semibold leading-[1.05] md:text-[48px]">Every Seat is a token.</h2>
            <p className="mt-3 max-w-[420px] text-[15px] leading-[1.5] text-secondary">
              Buy, refund and settle are real Solana transactions — check every step in Explorer.
            </p>
            <Link href={`/seats/${config.seat.slug}`} className="mt-6 inline-flex h-11 items-center gap-2 rounded-full bg-primary px-6 text-[15px] font-semibold text-on-primary transition-colors hover:bg-primary-hover">
              Try it on devnet <ArrowUpRight className="size-4" />
            </Link>
          </div>
          <ul className="divide-y divide-border rounded-[20px] border border-border bg-bg/60">
            {rows.map((r) => (
              <li key={r.k}>
                <a href={explorer(r.v)} target="_blank" rel="noreferrer" className="flex items-center justify-between gap-3 px-5 py-4 text-[14px] transition-colors hover:bg-bg-muted">
                  <span className="min-w-0 text-secondary">{r.k}</span>
                  <span className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap font-mono text-[13.5px] text-text">
                    {short(r.v)} <ArrowUpRight className="size-3.5 text-tertiary" />
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
  );
  if (bare) return card;
  return (
    <section aria-label="Every Seat is a token" className="pb-14 md:pb-20">
      <div className="container-market">
        {card}
      </div>
    </section>
  );
}
