"use client";
import Link from "next/link";
import { useState } from "react";
import type { StrategyWithSpark } from "@/lib/domain";
import { StrategyCard } from "@/components/market/strategy-card";
import { cn } from "@/lib/utils";

/**
 * v2 "Discipline, not hype.": the hero number of a strategy card is Epochs kept, with one bar per settled Epoch
 * (kept = up colour, hard breach = down, soft breach = warning). Return is secondary.
 */
type Board = "all" | "hot" | "free" | "top";
const CHIPS: { v: Board; label: string }[] = [
  { v: "all", label: "All" },
  { v: "hot", label: "Hot" },
  { v: "free", label: "Free Seats" },
  { v: "top", label: "Top kept" },
];

export function DisciplineCards({ boards }: { boards: Record<Board, StrategyWithSpark[]> }) {
  const [board, setBoard] = useState<Board>("all");
  const items = boards[board];
  return (
    <section aria-label="Most wanted Seats" className="py-14 md:py-20">
      <div className="container-market">
        <div className="mx-auto max-w-[1140px]">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p data-reveal className="font-mono text-[12px] uppercase tracking-[0.08em] text-primary-text dark:text-accent">Most wanted Seats</p>
              <h2 data-reveal className="mt-3 font-display text-[36px] font-semibold leading-[1.05] md:text-[56px]">Discipline, not hype.</h2>
            </div>
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter Seats">
              {CHIPS.map((c) => (
                <button
                  key={c.v}
                  type="button"
                  role="tab"
                  aria-selected={board === c.v}
                  onClick={() => setBoard(c.v)}
                  className={cn(
                    "inline-flex h-9 items-center rounded-full border px-3.5 text-[14px] transition-colors",
                    board === c.v ? "border-text bg-text text-bg" : "border-border text-secondary hover:text-text",
                  )}
                >
                  {c.label}
                </button>
              ))}
            </div>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {items.map((s) => (
              <StrategyCard key={s.id} s={s} />
            ))}
          </div>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-[12.5px] text-tertiary">
            <span>Strategy cards use prototype demo data. Only the ALTCMOME-E9 Seat is live on Solana devnet.</span>
            <Link href="/strategies" className="font-semibold text-primary-text hover:underline dark:text-accent">
              Explore strategies →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
