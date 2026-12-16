import { NextResponse } from "next/server";
import { PROTOTYPE_URL } from "@/lib/copy";

/**
 * Latest REAL Solana devnet escrow events of the live Seat (ALTCMOME-E9), read from the main app's feed.
 * Proxied here so the browser makes a same-origin request; cached 15 s (the main app caches the chain read too).
 * On any error the landing simply shows no live cards — it never invents activity.
 */
export const revalidate = 15;

type FeedEvent = { signature: string; time: number | null; kind: "buy" | "refund" | "settle" | "escrow"; amount: number };

export async function GET() {
  try {
    const r = await fetch(`${PROTOTYPE_URL}/api/devnet?feed=1`, { next: { revalidate: 15 } });
    if (!r.ok) return NextResponse.json({ events: [] }, { status: 200 });
    const j = (await r.json()) as { events?: FeedEvent[]; inEscrow?: number };
    const events = (j.events ?? [])
      .filter((e) => e && typeof e.signature === "string" && /^[1-9A-HJ-NP-Za-km-z]{43,90}$/.test(e.signature) && e.kind !== "escrow")
      .slice(0, 6)
      .map(({ signature, time, kind, amount }) => ({ signature, time, kind, amount }));
    return NextResponse.json({ events }, { headers: { "Cache-Control": "public, s-maxage=15, stale-while-revalidate=60" } });
  } catch {
    return NextResponse.json({ events: [] });
  }
}
