"use client";
import { useEffect, useState } from "react";

type FeedEvent = { signature: string; time: number | null; kind: "buy" | "refund" | "settle" | "escrow"; amount: number };

export type LiveCopy = { buy: [string, string]; refund: [string, string]; settle: [string, string]; explorer: string };

const ICON: Record<"buy" | "refund" | "settle", React.ReactNode> = {
  buy: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M7 13V6.5A2.5 2.5 0 0 1 9.5 4h5A2.5 2.5 0 0 1 17 6.5V13z" fill="currentColor" fillOpacity=".22" stroke="none" />
      <path d="M7 13V6.5A2.5 2.5 0 0 1 9.5 4h5A2.5 2.5 0 0 1 17 6.5V13" />
      <path d="M4 12.5a1.75 1.75 0 0 1 3.5 0V14h9v-1.5a1.75 1.75 0 0 1 3.5 0V17a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 17z" />
      <path d="M7 18.5v2M17 18.5v2" />
      <path d="M20 2v5M17.5 4.5h5" />
    </svg>
  ),
  refund: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M3.5 4v5h5" />
      <path d="M4.2 9A8.5 8.5 0 1 1 3.5 13" />
      <path d="M14.2 9.6a2.2 1.7 0 0 0-2.2-1.1h-.3a1.75 1.75 0 0 0 0 3.5h.6a1.75 1.75 0 0 1 0 3.5h-.3a2.2 1.7 0 0 1-2.2-1.1M12 7v1.5M12 15.5V17" />
    </svg>
  ),
  settle: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z" fill="currentColor" fillOpacity=".22" stroke="none" />
      <path d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z" />
      <path d="M8 12.2l2.7 2.6L16 9.5" />
    </svg>
  ),
};

/**
 * Two floating cards with the latest REAL Solana devnet escrow events (a purchase + an outcome), as on
 * propchange.vercel.app. Each opens the transaction in Solana Explorer. No data → no cards (never invented).
 */
export function LiveCards({ t }: { t: LiveCopy }) {
  const [events, setEvents] = useState<FeedEvent[]>([]);
  useEffect(() => {
    let alive = true;
    fetch("/api/feed")
      .then((r) => (r.ok ? r.json() : null))
      .then((j) => {
        if (!alive) return;
        const evs: FeedEvent[] = j?.events ?? [];
        const buy = evs.find((e) => e.kind === "buy");
        const outcome = evs.find((e) => e.kind === "refund" || e.kind === "settle");
        setEvents([buy, outcome].filter(Boolean) as FeedEvent[]);
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, []);

  return (
    <>
      {events.map((e, i) => {
        const k = e.kind as "buy" | "refund" | "settle";
        const [title, line] = t[k];
        return (
          <a
            key={e.signature}
            href={`https://explorer.solana.com/tx/${e.signature}?cluster=devnet`}
            target="_blank"
            rel="noopener noreferrer"
            className={`live-card ${i === 0 ? "lc-a" : "lc-b"}`}
          >
            <span className="lc-ic">{ICON[k]}</span>
            <span className="lc-txt">
              <b>{title}</b>
              <br />
              {line}
            </span>
            <span className="lc-x">{t.explorer} ↗</span>
          </a>
        );
      })}
    </>
  );
}
