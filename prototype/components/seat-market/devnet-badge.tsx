import { cn } from "@/lib/utils";

/** Small "Live on devnet" marker for the strategy whose Seat is a real Solana devnet token. */
export function DevnetBadge({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-1.5 rounded-full border border-up/40 bg-up/10 px-2 py-0.5 font-mono text-[11px] uppercase tracking-[0.06em] text-up", className)}>
      <i className="size-1.5 rounded-full bg-up" /> Live on devnet
    </span>
  );
}
