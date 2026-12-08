import type { Metadata } from "next";
import Link from "next/link";
import { Delta } from "@/components/common";
import { getTradersOverview } from "@/lib/mock-api";
import { avatarGradient } from "@/components/market/strategy-card";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Traders",
  description: "Verified traders on PropChange, ranked by Epochs kept — how often they kept their own Seat Contract.",
};

const AVATAR = ["linear-gradient(135deg,#3ddc97,#1a8f9e)", "linear-gradient(135deg,#ffb36b,#ff5f8a)", "linear-gradient(135deg,#c79bff,#6b4bf0)", "linear-gradient(135deg,#9FB0F2,#5B7CFF)"];
const VERIFIED = { connected: "Connected", verified: "Verified", verified_plus: "Verified+" } as const;
const initials = (h: string) => h.replace(/[^a-z]/gi, "").slice(0, 2).toUpperCase();

export default async function TradersPage() {
  const rows = await getTradersOverview();
  const kept = rows.reduce((a, r) => a + r.kept, 0);
  const settled = rows.reduce((a, r) => a + r.settled, 0);
  return (
    <div className="container-market py-10 md:py-14">
      <p className="font-mono text-[12px] uppercase tracking-[0.08em] text-primary-text dark:text-accent">Verified traders</p>
      <h1 className="mt-3 font-display text-[40px] font-semibold leading-[1.02] md:text-[56px]">Traders</h1>
      <p className="mt-3 max-w-[560px] text-[16px] leading-[1.5] text-secondary">
        Ranked by Epochs kept — how often each trader kept their own Seat Contract. Demo data in this prototype.
      </p>
      <dl className="mt-8 grid max-w-[640px] grid-cols-3 border-y border-border">
        {[
          { k: "Traders", v: String(rows.length) },
          { k: "Epochs kept", v: `${kept}/${settled}` },
          { k: "Kept rate", v: `${((kept / Math.max(1, settled)) * 100).toFixed(1)}%` },
        ].map((s, i) => (
          <div key={s.k} className={cn("py-5", i > 0 && "border-l border-border pl-5")}>
            <dt className="text-[13px] text-secondary">{s.k}</dt>
            <dd className="mt-1 font-display text-[28px] font-medium leading-none md:text-[34px]">{s.v}</dd>
          </div>
        ))}
      </dl>

      <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {rows.map((r, i) => (
          <li key={r.handle}>
            <Link href={`/traders/${r.handle}`} className="lift flex h-full flex-col rounded-[20px] border border-border bg-surface p-5 transition-colors hover:border-border-strong">
              <div className="flex items-center gap-3">
                <span className="grid size-11 shrink-0 place-items-center rounded-full text-[14px] font-semibold text-[#0b0d22]" style={{ background: avatarGradient(r.handle) }}>
                  {initials(r.handle)}
                </span>
                <div className="min-w-0">
                  <div className="truncate text-[16px] font-semibold">{r.name}</div>
                  <div className="truncate text-[13px] text-secondary">
                    {r.handle} · {VERIFIED[r.verification]}
                  </div>
                </div>
              </div>
              <div className="mt-5 flex items-end justify-between gap-3">
                <div>
                  <div className="font-display text-[48px] font-medium leading-none tracking-[-0.03em]">
                    {r.kept}/{r.settled}
                  </div>
                  <div className="mt-1.5 text-[13px] text-secondary">Epochs kept</div>
                </div>
                <div className="text-right text-[13px]">
                  <Delta value={r.bestReturn} className="text-[15px] font-semibold" />
                  <div className="mt-1 text-tertiary">best strategy</div>
                </div>
              </div>
              <div className="mt-auto flex flex-wrap items-center gap-2 border-t border-border pt-4 text-[12.5px]">
                <span className="text-secondary">
                  {r.strategies} {r.strategies === 1 ? "strategy" : "strategies"} · <span className="tnum font-mono text-text">{r.seatsTaken}</span> Seats
                </span>
                <span className="ml-auto flex gap-1.5">
                  {r.venues.map((v) => (
                    <span key={v} className="rounded-full border border-border px-2.5 py-0.5 text-secondary">
                      {v}
                    </span>
                  ))}
                </span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
