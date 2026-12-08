import { NextResponse } from "next/server";
import { PublicKey, Transaction, TransactionInstruction, type TokenBalance } from "@solana/web3.js";
import {
  createAssociatedTokenAccountIdempotentInstruction,
  createMintToCheckedInstruction,
  createTransferCheckedInstruction,
  getAccount,
  getAssociatedTokenAddressSync,
} from "@solana/spl-token";
import { USDC_DECIMALS, connection, devnetConfig, escrowKeypair, parseOwner } from "@/lib/devnet-server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const FAUCET_USDC = 100;
const MEMO_PROGRAM = new PublicKey("MemoSq4gqABAXKb96qnH8TysNcWxMyWCqXgDLGmfcHr");
/** On-chain label so every escrow movement is readable in Explorer and in the event feed. */
const memo = (text: string) => new TransactionInstruction({ programId: MEMO_PROGRAM, keys: [], data: Buffer.from(text, "utf8") });
type EventKind = "buy" | "refund" | "settle" | "escrow";
const units = (usdc: number) => BigInt(Math.round(usdc * 10 ** USDC_DECIMALS));

async function balance(conn: ReturnType<typeof connection>, ata: PublicKey, program: PublicKey) {
  try {
    return (await getAccount(conn, ata, "confirmed", program)).amount;
  } catch {
    return BigInt(0);
  }
}

/** GET /api/devnet?owner=… — public config + the owner's dUSDC / Seat balances and Seats left in escrow. */
export async function GET(req: Request) {
  const cfg = devnetConfig();
  if (!cfg) return NextResponse.json({ enabled: false });
  const params = new URL(req.url).searchParams;
  if (params.get("feed")) {
    try {
      return NextResponse.json(await feed(cfg));
    } catch {
      return NextResponse.json({ error: "Devnet RPC is busy — try again in a moment" }, { status: 503 });
    }
  }
  const owner = parseOwner(params.get("owner"));
  const conn = connection();
  const program = new PublicKey(cfg.tokenProgram);
  const seatMint = new PublicKey(cfg.seat.mint);
  const usdcMint = new PublicKey(cfg.usdcMint);
  const escrow = new PublicKey(cfg.escrow);
  const seatsLeft = await balance(conn, getAssociatedTokenAddressSync(seatMint, escrow, false, program), program);
  const body: Record<string, unknown> = { enabled: true, config: cfg, seatsLeft: Number(seatsLeft) };
  if (owner) {
    body.usdc = Number(await balance(conn, getAssociatedTokenAddressSync(usdcMint, owner, false, program), program)) / 10 ** USDC_DECIMALS;
    body.seats = Number(await balance(conn, getAssociatedTokenAddressSync(seatMint, owner, false, program), program));
  }
  return NextResponse.json(body);
}

/**
 * GET /api/devnet?feed=1 — the last real escrow movements on devnet (newest first). Each one is classified by its
 * memo ("propchange:buy" …) or, for older transactions without a memo, by which way dUSDC moved in the escrow.
 */
let feedCache: { at: number; body: unknown } | null = null;

async function feed(cfg: NonNullable<ReturnType<typeof devnetConfig>>) {
  // The public devnet RPC rate-limits hard, so one result is shared by every visitor for 15 s.
  if (feedCache && Date.now() - feedCache.at < 15_000) return feedCache.body;
  const conn = connection();
  const escrowUsdc = new PublicKey(cfg.escrowUsdcAccount);
  const escrowKey = escrowUsdc.toBase58();
  const sigs = (await conn.getSignaturesForAddress(escrowUsdc, { limit: 10 }, "confirmed")).filter((x) => !x.err);
  const events = [];
  for (const x of sigs) {
    const m = /propchange:(buy|refund|settle)/.exec(x.memo ?? "");
    let kind: EventKind = (m?.[1] as EventKind | undefined) ?? "escrow";
    let amount = m ? cfg.seat.priceUsdc : 0;
    if (!m) {
      // Older transaction without a memo: read which way dUSDC moved in the escrow (one call each, best-effort).
      try {
        const tx = await conn.getParsedTransaction(x.signature, { maxSupportedTransactionVersion: 0, commitment: "confirmed" });
        const keys = tx?.transaction.message.accountKeys.map((k) => k.pubkey.toBase58()) ?? [];
        const amt = (list?: TokenBalance[] | null) => Number(list?.find((b) => keys[b.accountIndex] === escrowKey)?.uiTokenAmount.uiAmount ?? 0);
        const delta = amt(tx?.meta?.postTokenBalances) - amt(tx?.meta?.preTokenBalances);
        kind = delta > 0 ? "buy" : delta < 0 ? "refund" : "escrow";
        amount = Math.round(Math.abs(delta) * 100) / 100;
      } catch {
        /* rate-limited — keep it as a plain escrow transfer */
      }
    }
    events.push({ signature: x.signature, time: x.blockTime ?? null, kind, amount });
  }
  const inEscrow = Number((await conn.getTokenAccountBalance(escrowUsdc, "confirmed")).value.uiAmount ?? 0);
  feedCache = { at: Date.now(), body: { events, inEscrow } };
  return feedCache.body;
}

/**
 * POST /api/devnet { action, owner }
 *  • faucet — escrow mints 100 test USDC to the owner (sent and confirmed here; escrow pays the fee)
 *  • buy    — returns a transaction for the owner to sign: owner pays the Seat price in dUSDC into escrow and
 *             receives 1 Seat token from escrow, atomically; escrow pays the network fee and co-signs
 *  • refund — returns a transaction for the owner to sign on a breach: the owner hands the Seat back and the
 *             escrow returns the Seat price in dUSDC, atomically
 *  • settle — returns a transaction for the owner to sign when the Epoch ends with the rules kept: the Seat goes back
 *             to escrow (the Epoch is closed) and the escrowed fee is paid out 75% to the trader, 25% to the platform
 */
export async function POST(req: Request) {
  const cfg = devnetConfig();
  const escrow = escrowKeypair();
  if (!cfg || !escrow) return NextResponse.json({ error: "Devnet demo is not configured" }, { status: 503 });
  const { action, owner: rawOwner } = (await req.json().catch(() => ({}))) as { action?: string; owner?: string };
  const owner = parseOwner(rawOwner);
  if (!owner) return NextResponse.json({ error: "Invalid wallet address" }, { status: 400 });

  const conn = connection();
  const program = new PublicKey(cfg.tokenProgram);
  const usdcMint = new PublicKey(cfg.usdcMint);
  const seatMint = new PublicKey(cfg.seat.mint);
  const ownerUsdc = getAssociatedTokenAddressSync(usdcMint, owner, false, program);
  const ownerSeat = getAssociatedTokenAddressSync(seatMint, owner, false, program);
  const escrowUsdc = new PublicKey(cfg.escrowUsdcAccount);
  const escrowSeat = getAssociatedTokenAddressSync(seatMint, escrow.publicKey, false, program);
  const price = units(cfg.seat.priceUsdc);
  const { blockhash, lastValidBlockHeight } = await conn.getLatestBlockhash("confirmed");
  const tx = new Transaction({ feePayer: escrow.publicKey, blockhash, lastValidBlockHeight });

  if (action === "faucet") {
    const have = await balance(conn, ownerUsdc, program);
    if (have >= units(FAUCET_USDC * 3)) return NextResponse.json({ error: "You already have plenty of test USDC" }, { status: 429 });
    tx.add(
      createAssociatedTokenAccountIdempotentInstruction(escrow.publicKey, ownerUsdc, owner, usdcMint, program),
      createMintToCheckedInstruction(usdcMint, ownerUsdc, escrow.publicKey, units(FAUCET_USDC), USDC_DECIMALS, [], program),
    );
    tx.sign(escrow);
    const signature = await conn.sendRawTransaction(tx.serialize());
    await conn.confirmTransaction({ signature, blockhash, lastValidBlockHeight }, "confirmed");
    return NextResponse.json({ signature });
  }

  if (action === "buy") {
    if ((await balance(conn, escrowSeat, program)) < BigInt(1)) return NextResponse.json({ error: "Sold out — join the waitlist" }, { status: 409 });
    if ((await balance(conn, ownerUsdc, program)) < price) return NextResponse.json({ error: "Not enough test USDC — tap “Get test USDC” first" }, { status: 402 });
    tx.add(
      createAssociatedTokenAccountIdempotentInstruction(escrow.publicKey, ownerSeat, owner, seatMint, program),
      createTransferCheckedInstruction(ownerUsdc, usdcMint, escrowUsdc, owner, price, USDC_DECIMALS, [], program),
      createTransferCheckedInstruction(escrowSeat, seatMint, ownerSeat, escrow.publicKey, BigInt(1), 0, [], program),
      memo(`propchange:buy ${cfg.seat.symbol} ${cfg.seat.priceUsdc} USDC`),
    );
  } else if (action === "refund") {
    if ((await balance(conn, ownerSeat, program)) < BigInt(1)) return NextResponse.json({ error: "You don't hold a Seat to refund" }, { status: 409 });
    tx.add(
      createTransferCheckedInstruction(ownerSeat, seatMint, escrowSeat, owner, BigInt(1), 0, [], program),
      createTransferCheckedInstruction(escrowUsdc, usdcMint, ownerUsdc, escrow.publicKey, price, USDC_DECIMALS, [], program),
      memo(`propchange:refund ${cfg.seat.symbol} breach ${cfg.seat.priceUsdc} USDC`),
    );
  } else if (action === "settle") {
    if ((await balance(conn, ownerSeat, program)) < BigInt(1)) return NextResponse.json({ error: "You don't hold a Seat to settle" }, { status: 409 });
    const trader = new PublicKey(cfg.traderWallet);
    const platform = new PublicKey(cfg.platformWallet);
    const traderUsdc = getAssociatedTokenAddressSync(usdcMint, trader, false, program);
    const platformUsdc = getAssociatedTokenAddressSync(usdcMint, platform, false, program);
    const toTrader = (price * BigInt(Math.round(cfg.traderShare * 100))) / BigInt(100);
    const toPlatform = price - toTrader; // remainder, so the two parts always add up to the full fee
    tx.add(
      createAssociatedTokenAccountIdempotentInstruction(escrow.publicKey, traderUsdc, trader, usdcMint, program),
      createAssociatedTokenAccountIdempotentInstruction(escrow.publicKey, platformUsdc, platform, usdcMint, program),
      createTransferCheckedInstruction(ownerSeat, seatMint, escrowSeat, owner, BigInt(1), 0, [], program),
      createTransferCheckedInstruction(escrowUsdc, usdcMint, traderUsdc, escrow.publicKey, toTrader, USDC_DECIMALS, [], program),
      createTransferCheckedInstruction(escrowUsdc, usdcMint, platformUsdc, escrow.publicKey, toPlatform, USDC_DECIMALS, [], program),
      memo(`propchange:settle ${cfg.seat.symbol} kept 75/25`),
    );
  } else {
    return NextResponse.json({ error: "Unknown action" }, { status: 400 });
  }

  tx.partialSign(escrow);
  return NextResponse.json({ transaction: tx.serialize({ requireAllSignatures: false }).toString("base64") });
}
