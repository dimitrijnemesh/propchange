"use client";
import { getWallets } from "@wallet-standard/app";
import type { Wallet, WalletAccount } from "@wallet-standard/base";
import { Connection, Transaction, clusterApiUrl } from "@solana/web3.js";
import { ArrowUpRight, BadgeCheck, Check, Coins, Loader2, RotateCcw, Wallet as WalletIcon } from "@/components/common/icons";
import { useCallback, useEffect, useState } from "react";
import { useToast } from "@/components/ui/toast";
import { cn } from "@/lib/utils";

type State = { enabled: boolean; seatsLeft?: number; usdc?: number; seats?: number; config?: { seat: { symbol: string; mint: string; supply: number; priceUsdc: number }; usdcMint: string; escrow: string } };
type Busy = null | "connect" | "faucet" | "buy" | "refund" | "settle";
type FeedEvent = { signature: string; time: number | null; kind: "buy" | "refund" | "settle" | "escrow"; amount: number };
type Feed = { events: FeedEvent[]; inEscrow: number };

const explorer = (kind: "tx" | "address", id: string) => `https://explorer.solana.com/${kind}/${id}?cluster=devnet`;
const short = (a: string) => `${a.slice(0, 4)}…${a.slice(-4)}`;

/** Phantom via Wallet Standard — picked by name, so other extensions that pretend to be Phantom are ignored. */
function findPhantom(): Wallet | undefined {
  return getWallets()
    .get()
    .find((w) => w.name === "Phantom" && "solana:signTransaction" in w.features);
}

/**
 * Real Solana devnet flow for one Seat (ALTCMOME-E9): connect Phantom, get test USDC, buy a Seat (pay dUSDC into
 * escrow, receive the Seat token in one transaction) and simulate a breach (return the Seat, get the dUSDC back).
 * Escrow pays every network fee, so the user needs no SOL. Devnet only — nothing here has real value.
 */
export function DevnetPanel() {
  const toast = useToast();
  const [state, setState] = useState<State | null>(null);
  const [wallet, setWallet] = useState<Wallet | null>(null);
  const [account, setAccount] = useState<WalletAccount | null>(null);
  const [busy, setBusy] = useState<Busy>(null);
  const [lastTx, setLastTx] = useState<{ label: string; sig: string } | null>(null);
  const [hasPhantom, setHasPhantom] = useState(true);
  const [feed, setFeed] = useState<Feed | null>(null);

  const loadFeed = useCallback(async () => {
    try {
      const r = await fetch("/api/devnet?feed=1", { cache: "no-store" });
      if (r.ok) setFeed(await r.json());
    } catch {
      /* feed is best-effort — the panel works without it */
    }
  }, []);

  const refresh = useCallback(async (owner?: string) => {
    const r = await fetch(`/api/devnet${owner ? `?owner=${owner}` : ""}`, { cache: "no-store" });
    setState(await r.json());
  }, []);

  useEffect(() => {
    refresh();
    loadFeed();
    setHasPhantom(!!findPhantom());
    const t = setInterval(loadFeed, 30_000);
    return () => clearInterval(t);
  }, [refresh, loadFeed]);

  if (!state?.enabled || !state.config) return null;
  const cfg = state.config;
  const owner = account?.address;

  const connect = async () => {
    const w = findPhantom();
    if (!w) {
      setHasPhantom(false);
      return;
    }
    setBusy("connect");
    try {
      const res = await (w.features["standard:connect"] as { connect: () => Promise<{ accounts: readonly WalletAccount[] }> }).connect();
      const acc = res.accounts[0];
      setWallet(w);
      setAccount(acc);
      await refresh(acc.address);
    } catch {
      toast({ kind: "danger", title: "Wallet not connected" });
    } finally {
      setBusy(null);
    }
  };

  const disconnect = async () => {
    try {
      const f = wallet?.features["standard:disconnect"] as { disconnect?: () => Promise<void> } | undefined;
      await f?.disconnect?.();
    } catch {
      /* wallet may not support disconnect — we still forget it locally */
    }
    setWallet(null);
    setAccount(null);
    setLastTx(null);
    await refresh();
  };

  const signAndSend = async (b64: string) => {
    if (!wallet || !account) throw new Error("No wallet");
    const feature = wallet.features["solana:signTransaction"] as {
      signTransaction: (...i: { account: WalletAccount; transaction: Uint8Array; chain: string }[]) => Promise<{ signedTransaction: Uint8Array }[]>;
    };
    const [out] = await feature.signTransaction({ account, transaction: Uint8Array.from(atob(b64), (c) => c.charCodeAt(0)), chain: "solana:devnet" });
    const conn = new Connection(clusterApiUrl("devnet"), "confirmed");
    const tx = Transaction.from(out.signedTransaction);
    const sig = await conn.sendRawTransaction(tx.serialize());
    await conn.confirmTransaction(sig, "confirmed");
    return sig;
  };

  const run = async (action: "faucet" | "buy" | "refund" | "settle") => {
    if (!owner) return;
    setBusy(action);
    try {
      const r = await fetch("/api/devnet", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ action, owner }) });
      const j = await r.json();
      if (!r.ok) throw new Error(j.error || "Request failed");
      const sig: string = j.signature ?? (await signAndSend(j.transaction));
      const label =
        action === "faucet"
          ? "Got 100 test USDC"
          : action === "buy"
            ? `Bought 1 ${cfg.seat.symbol}`
            : action === "refund"
              ? `Refunded ${cfg.seat.priceUsdc} dUSDC`
              : `Epoch kept · ${split(cfg.seat.priceUsdc).trader} to trader, ${split(cfg.seat.priceUsdc).platform} to platform`;
      setLastTx({ label, sig });
      toast({ kind: "success", title: label, body: `Confirmed on Solana devnet · ${short(sig)}` });
      await Promise.all([refresh(owner), loadFeed()]);
    } catch (e) {
      toast({ kind: "danger", title: "Transaction failed", body: e instanceof Error ? e.message.slice(0, 140) : undefined });
    } finally {
      setBusy(null);
    }
  };

  const steps = [
    { n: 1, done: !!owner, label: owner ? `Phantom · ${short(owner)}` : "Connect Phantom (Devnet)" },
    { n: 2, done: (state.usdc ?? 0) >= cfg.seat.priceUsdc || (state.seats ?? 0) > 0, label: "Get test USDC" },
    { n: 3, done: (state.seats ?? 0) > 0, label: `Take a Seat · ${cfg.seat.priceUsdc} dUSDC` },
  ];

  return (
    <section className="rounded-[20px] border border-border bg-surface p-5 md:p-6">
      <div className="flex items-center justify-between gap-3">
        <h2 className="flex items-center gap-2 font-mono text-[12px] uppercase tracking-[0.08em] text-secondary">
          <span className="live-dot" /> Live on Solana devnet
        </h2>
        <a href={explorer("address", cfg.seat.mint)} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-[12.5px] font-medium text-primary-text hover:underline">
          {cfg.seat.symbol} <ArrowUpRight className="size-3.5" />
        </a>
      </div>
      <p className="mt-1 text-[13px] text-secondary">A real Seat token. Test money only — we pay the network fees.</p>

      <div className="mt-4 grid grid-cols-3 gap-2 text-center">
        <Stat label="Seats left" value={`${state.seatsLeft ?? "—"} / ${cfg.seat.supply}`} />
        <Stat label="Your Seats" value={owner ? String(state.seats ?? 0) : "—"} />
        <Stat label="Your dUSDC" value={owner ? (state.usdc ?? 0).toFixed(2) : "—"} />
      </div>

      <ol className="mt-4 space-y-1.5">
        {steps.map((s) => (
          <li key={s.n} className="flex items-center gap-2.5 text-[13.5px]">
            <span className={cn("inline-flex size-5 shrink-0 items-center justify-center rounded-full text-[12px] font-bold", s.done ? "bg-[var(--up)] text-bg" : "bg-bg-muted text-tertiary")}>
              {s.done ? <Check className="size-3" strokeWidth={3} /> : s.n}
            </span>
            <span className={s.done ? "text-text" : "text-secondary"}>{s.label}</span>
          </li>
        ))}
      </ol>

      <div className="mt-4 grid gap-2">
        {!owner ? (
          hasPhantom ? (
            <Action onClick={connect} busy={busy === "connect"} icon={<WalletIcon className="size-4" />} primary>
              Connect wallet
            </Action>
          ) : (
            <a href="https://phantom.com/download" target="_blank" rel="noreferrer" className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-primary text-[14px] font-semibold text-on-primary">
              Install Phantom <ArrowUpRight className="size-4" />
            </a>
          )
        ) : (
          <>
            <Action onClick={() => run("faucet")} busy={busy === "faucet"} disabled={!!busy} icon={<Coins className="size-4" />}>
              Get 100 test USDC
            </Action>
            <Action onClick={() => run("buy")} busy={busy === "buy"} disabled={!!busy || (state.usdc ?? 0) < cfg.seat.priceUsdc} icon={<WalletIcon className="size-4" />} primary>
              Take a Seat · {cfg.seat.priceUsdc} dUSDC
            </Action>
            <Action onClick={() => run("refund")} busy={busy === "refund"} disabled={!!busy || !(state.seats ?? 0)} icon={<RotateCcw className="size-4" />}>
              Simulate breach → refund
            </Action>
            <Action onClick={() => run("settle")} busy={busy === "settle"} disabled={!!busy || !(state.seats ?? 0)} icon={<BadgeCheck className="size-4" />}>
              Simulate Epoch kept → pay 75/25
            </Action>
          </>
        )}
      </div>

      {lastTx ? (
        <a href={explorer("tx", lastTx.sig)} target="_blank" rel="noreferrer" className="mt-3 flex items-center justify-between rounded-xl bg-[var(--up)]/10 px-3 py-2 text-[12.5px] font-medium text-up">
          <span>✓ {lastTx.label}</span>
          <span className="inline-flex items-center gap-1">
            View on Explorer <ArrowUpRight className="size-3.5" />
          </span>
        </a>
      ) : null}
      {owner ? (
        <div className="mt-3 flex items-start justify-between gap-3">
          <p className="text-[12px] text-tertiary">Phantom → Settings → Developer settings → Testnet mode → Solana Devnet, to see the Seat in your wallet.</p>
          <button type="button" onClick={disconnect} className="shrink-0 rounded-full border border-border px-3 py-1 text-[12px] font-semibold text-secondary transition-colors hover:border-border-strong hover:text-text">
            Disconnect
          </button>
        </div>
      ) : null}

      <EscrowFeed feed={feed} />
    </section>
  );
}

/** Fee split for a kept Epoch, computed like the server (trader 75%, platform gets the remainder). */
function split(price: number) {
  const cents = Math.round(price * 100);
  const trader = Math.floor((cents * 75) / 100);
  return { trader: (trader / 100).toFixed(2), platform: ((cents - trader) / 100).toFixed(2) };
}

const KIND: Record<FeedEvent["kind"], { label: string; sign: string; tone: string }> = {
  buy: { label: "Seat bought → escrow", sign: "+", tone: "text-text" },
  refund: { label: "Breach · refunded", sign: "−", tone: "text-down" },
  settle: { label: "Kept · paid 75/25", sign: "−", tone: "text-up" },
  escrow: { label: "Escrow transfer", sign: "", tone: "text-secondary" },
};

function ago(t: number | null) {
  if (!t) return "";
  const s = Math.max(0, Math.round(Date.now() / 1000 - t));
  if (s < 60) return `${s}s ago`;
  if (s < 3600) return `${Math.floor(s / 60)}m ago`;
  if (s < 86400) return `${Math.floor(s / 3600)}h ago`;
  return `${Math.floor(s / 86400)}d ago`;
}

/** The last real escrow movements on devnet — every row is a confirmed transaction with an Explorer link. */
function EscrowFeed({ feed }: { feed: Feed | null }) {
  return (
    <div className="mt-5 border-t border-border pt-4">
      <div className="flex items-baseline justify-between gap-3">
        <h3 className="flex items-center gap-2 font-mono text-[12px] uppercase tracking-[0.08em] text-secondary">
          <span className="live-dot" /> Escrow activity
        </h3>
        {feed ? <span className="text-[12px] text-secondary">In escrow <b className="tnum text-text">{feed.inEscrow.toFixed(2)}</b> dUSDC</span> : null}
      </div>
      {!feed ? (
        <p className="mt-2 text-[12.5px] text-tertiary">Loading devnet events…</p>
      ) : feed.events.length === 0 ? (
        <p className="mt-2 text-[12.5px] text-tertiary">No escrow events yet.</p>
      ) : (
        <ul className="mt-2 divide-y divide-border">
          {feed.events.slice(0, 6).map((e) => {
            const k = KIND[e.kind];
            return (
              <li key={e.signature}>
                <a href={explorer("tx", e.signature)} target="_blank" rel="noreferrer" className="flex items-center justify-between gap-3 py-2 text-[12.5px] hover:text-primary-text">
                  <span className="min-w-0 truncate">{k.label}</span>
                  <span className="flex shrink-0 items-center gap-2">
                    {e.amount ? <span className={cn("tnum font-mono", k.tone)}>{k.sign}{e.amount.toFixed(2)}</span> : null}
                    <span className="w-14 text-right text-tertiary">{ago(e.time)}</span>
                    <ArrowUpRight className="size-3.5 text-tertiary" />
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl bg-bg-subtle px-2 py-2.5">
      <div className="text-[12px] text-tertiary">{label}</div>
      <div className="tnum mt-0.5 font-mono text-[15px]">{value}</div>
    </div>
  );
}

function Action({ children, onClick, busy, disabled, icon, primary }: { children: React.ReactNode; onClick: () => void; busy?: boolean; disabled?: boolean; icon: React.ReactNode; primary?: boolean }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled || busy}
      className={cn(
        "inline-flex h-11 items-center justify-center gap-2 rounded-full text-[14px] font-semibold transition-colors disabled:opacity-50",
        primary ? "bg-primary text-on-primary hover:bg-primary-hover" : "border border-border-strong hover:bg-bg-muted",
      )}
    >
      {busy ? <Loader2 className="size-4 animate-spin" /> : icon}
      {children}
    </button>
  );
}
