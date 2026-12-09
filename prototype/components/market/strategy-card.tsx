import Link from "next/link";
import { avatarGradient, avatarInitials as initials, Delta } from "@/components/common";
import { Price } from "@/components/layout/currency";
import { PERIODS, priceFrom, type Period, type StrategyWithSpark } from "@/lib/domain";
import { fmtPct } from "@/lib/format";
import { cn } from "@/lib/utils";
import { WatchStar } from "./watch-star";
import { SeatIcon } from "@/components/common/seat-icon";
import { DevnetBadge } from "@/components/seat-market/devnet-badge";
import { devnetSeatHref, isDevnetSeat } from "@/lib/devnet-public";

export { avatarGradient, avatarInitials as initials } from "@/components/common";

/**
 * v2 Seat card (mock home.html `.sc`): the headline is Epochs kept, one tile per settled Epoch (breaches in red /
 * amber), return and drawdown as a caption, then Seat price and capacity, then Take a Seat / Details.
 */
export function StrategyCard({ s, className, muted, period }: { s: StrategyWithSpark; className?: string; muted?: boolean; period?: Period }) {
  const short12 = s.metrics.historyDays < 365;
  const pLabel = period ? PERIODS.find((p) => p.value === period)?.label : null;
  const ret = period ? s.perf[period] : short12 ? s.metrics.returnAll : s.metrics.return12m;
  const retLabel = pLabel ?? (short12 ? "all" : "12m");
  const full = s.seatsTaken >= s.seatsTotal;
  const paused = s.state === "paused";
  const outcomes = s.outcomes ?? s.epochs.filter((e) => e.outcome !== "running" && e.outcome !== "upcoming").map((e) => e.outcome);
  return (
    <article className={cn("lift relative flex flex-col rounded-[20px] border border-border bg-surface p-[22px]", muted && "opacity-75", className)}>
      <div className="flex items-center gap-3">
        <span className="grid size-11 shrink-0 place-items-center rounded-full text-[14px] font-semibold text-[#0b0d22]" style={{ background: avatarGradient(s.traderHandle) }}>
          {initials(s.traderHandle)}
        </span>
        <div className="min-w-0 flex-1">
          <h3 className="truncate text-[18px] font-semibold leading-6">
            <Link prefetch={false} href={`/strategies/${s.slug}`} className="after:absolute after:inset-0 hover:text-primary-text">
              {s.name}
            </Link>
          </h3>
          <p className="flex items-center gap-2 truncate text-[13px] text-secondary">
            {s.traderHandle} · {s.venue}
            {isDevnetSeat(s.slug) ? <DevnetBadge /> : null}
          </p>
        </div>
        <WatchStar id={s.id} name={s.name} size={20} className="relative z-10 size-8 shrink-0" />
      </div>

      <div className="mb-1 mt-[22px] font-display text-[56px] font-medium leading-none tracking-[-2px] lg:text-[64px]">
        {s.compliance.kept}/{s.compliance.settled}
      </div>
      <div className="flex flex-wrap items-center gap-x-1 text-[14px] text-secondary">
        Epochs kept · <Delta value={ret} className="font-normal" /> {retLabel} · DD {fmtPct(s.metrics.maxDrawdown)}
      </div>

      <div className="my-4 flex gap-1" aria-label={`${s.compliance.kept} of ${s.compliance.settled} Epochs kept`}>
        {outcomes.map((o, i) => (
          <span
            key={i}
            title={`Epoch ${i + 1}: ${o === "kept" ? "kept" : "breached"}`}
            className={cn("h-[18px] flex-1 rounded-[5px] opacity-85", o === "breach_hard" ? "bg-down" : o === "breach_soft" ? "bg-warning" : "bg-up")}
          />
        ))}
      </div>

      <div className="flex justify-between border-t border-border py-3 text-[14px] text-secondary">
        <span>Seat · 30 days</span>
        <Price value={priceFrom(s)} className="tnum font-semibold text-text" />
      </div>
      <div className="flex justify-between pb-3 text-[14px] text-secondary">
        <span>Seats taken</span>
        <b className="tnum font-semibold text-text">
          {s.seatsTaken} / {s.seatsTotal}
        </b>
      </div>

      <div className="relative z-10 mt-auto flex gap-2">
        <Link
          prefetch={false}
          href={isDevnetSeat(s.slug) ? devnetSeatHref() : paused || full ? `/strategies/${s.slug}` : `/seats/${s.slug}`}
          aria-label={full ? `Join the waitlist for ${s.name}` : `Take a Seat in ${s.name}`}
          className={cn(
            "inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-full text-[15px] font-semibold transition-colors",
            paused
              ? "pointer-events-none bg-bg-muted text-tertiary"
              : full
                ? "border border-border-strong bg-surface/60 text-text hover:bg-bg-muted dark:bg-[rgba(234,237,255,0.06)]"
                : "bg-primary text-on-primary hover:bg-primary-hover",
          )}
        >
          {paused ? "Paused" : full ? "Join waitlist" : (
            <>
              <SeatIcon className="size-[18px]" strokeWidth={1.75} aria-hidden /> Take a Seat
            </>
          )}
        </Link>
        <Link
          prefetch={false}
          href={`/strategies/${s.slug}`}
          className="inline-flex h-11 items-center rounded-full border border-border-strong bg-surface/60 px-5 text-[15px] font-semibold text-text transition-colors hover:bg-bg-muted dark:bg-[rgba(234,237,255,0.06)]"
        >
          Details
        </Link>
      </div>
    </article>
  );
}
