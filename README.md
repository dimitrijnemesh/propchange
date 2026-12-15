<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/brand/logo-white.svg" />
    <img src="docs/brand/logo.svg" alt="PropChange" width="120" />
  </picture>
</p>

<h1 align="center">PropChange</h1>

<p align="center"><strong>take a seat. copy. earn.</strong><br/>The <strong>Seat Market</strong> — a new market primitive for perps copy trading on Solana.</p>

<p align="center">
  <a href="https://propchange.vercel.app"><img alt="Live app" src="https://img.shields.io/badge/live-propchange.vercel.app-9FB0F2?style=flat-square&labelColor=161C47" /></a>
  <a href="https://explorer.solana.com/address/9ae4gCdmfLqPGYDgGU7p5jryV1zJyBWXPBwFB3TbPeUa?cluster=devnet"><img alt="Solana devnet" src="https://img.shields.io/badge/Solana-devnet%20live-3DDC97?style=flat-square&logo=solana&logoColor=white&labelColor=161C47" /></a>
  <img alt="Next.js" src="https://img.shields.io/badge/Next.js-16-EAEDFF?style=flat-square&logo=nextdotjs&logoColor=161C47&labelColor=161C47" />
  <img alt="Token-2022" src="https://img.shields.io/badge/SPL-Token--2022-9FB0F2?style=flat-square&labelColor=161C47" />
  <a href="HACKATHON-LONGTAIL.md"><img alt="Long Tail — CoinGecko API hackathon" src="https://img.shields.io/badge/Long%20Tail-Trading%20%26%20Financial%20Markets-8BC34A?style=flat-square&labelColor=161C47" /></a>
  <a href="HACKATHON-PERPS.md"><img alt="Solana Perps & Prediction Markets Hackathon" src="https://img.shields.io/badge/Solana-Perps%20%26%20Prediction%20Markets%20Hackathon-E58FD0?style=flat-square&labelColor=161C47" /></a>
</p>

<p align="center">
  <img src="docs/v2/desktop-01-home.jpg" alt="PropChange home — live devnet events around the Seat" width="860" />
</p>

## A totally new concept: the Seat Market

Copy trading today is a subscription to someone's PnL. **PropChange turns it into a market of limited,
refundable Seats** — a primitive that doesn't exist on any exchange or copy-trading platform:

| | |
|---|---|
| **Scarce** | every strategy has a fixed number of Seats per 30-day Epoch, set by its real capacity — late followers don't become exit liquidity |
| **Refundable by default** | your fee only reaches the trader if they keep their own rules |
| **Tokenized** | a Seat is a Token-2022 token in your wallet (1 token = 1 Seat, supply = capacity) |
| **Settled on-chain** | every Epoch ends in one verifiable outcome — *kept* or *breached* — paid out by escrow, not a support ticket |
| **Discipline is the leaderboard** | traders are ranked by *Epochs kept*, not by their best month |

A Seat sits between **perps** and **prediction markets**: it's a position on *"will this trader stay disciplined for
30 days?"* with a binary, on-chain settlement — **kept → 75% trader / 25% platform, breached → 100% back to you**.

## Links

| | |
|---|---|
| Live app | https://propchange.vercel.app |
| Try it on Solana devnet | https://propchange.vercel.app/seats/alt-momentum-x#devnet-guide (4-step guide) |
| Traders ranked by discipline | https://propchange.vercel.app/traders |
| How it works | https://propchange.vercel.app/how-it-works |
| Landing & waitlist | https://join-propchange.vercel.app |
| Pitch deck | [Google Drive](https://drive.google.com/file/d/12FNpEjeg7JDgtMtVkxle2bfCAMK8L31m/view?usp=sharing) |
| Telegram · X | [@propchange_io](https://t.me/propchange_io) · [@propchange_io](https://x.com/propchange_io) |

## Screens

<p align="center">
  <img src="docs/v2/desktop-04-strategy.jpg" alt="Strategy page — Epochs kept leads" width="420" />
  <img src="docs/v2/desktop-05-seat-devnet.jpg" alt="Seat page — live on Solana devnet and escrow activity" width="420" />
</p>
<p align="center">
  <img src="docs/v2/desktop-03-strategies.jpg" alt="Strategies — Seat cards" width="420" />
  <img src="docs/v2/desktop-06-traders.jpg" alt="Traders ranked by Epochs kept" width="420" />
</p>
<p align="center">
  <img src="docs/v2/mobile-01-home.jpg" alt="Home on mobile" width="200" />
  <img src="docs/v2/mobile-02-strategies.jpg" alt="Strategies on mobile" width="200" />
  <img src="docs/v2/mobile-03-seat.jpg" alt="Seat on mobile" width="200" />
  <img src="docs/v2/desktop-02-home-light.jpg" alt="Light theme" width="300" />
</p>

## How a Seat works

```mermaid
flowchart LR
  F["Follower"] -- "takes a Seat · USDC" --> E[("Epoch escrow<br/>on Solana")]
  F -. "Seat = Token-2022 token" .-> M["Seat Market"]
  E -- "rules kept" --> T["Trader 75% · PropChange 25%"]
  E -- "rules broken" --> R["100% refund to the Seat holder"]
  X["Follower's exchange account"] <-- "trade-only key" --> K["Copy engine + Risk Engine"]
```

- **Seat Contract** — before every Epoch, limits come from the strategy's own history: max drawdown, daily loss,
  leverage, position size, allowed instruments, minimum activity.
- **Your money stays with you** — trades are copied into your own Binance, Bybit or MT5 account through a
  trade-only key; keys with withdrawal permission are rejected. Only the Seat fee sits in escrow.
- **Analytics a trader can't fake** — time-weighted returns, equity, drawdown, daily P&L, risk flags and the full
  Epoch history (kept / breached) per strategy.

## Live on Solana devnet

The **ALTCMOME-E9** Seat is real. On [/seats/alt-momentum-x](https://propchange.vercel.app/seats/alt-momentum-x)
(Phantom set to Devnet): **Connect → Get 100 test USDC → Take a Seat → Simulate Epoch kept (75/25)** or
**Simulate breach (refund)**. Every step is one transaction with an Explorer link, every escrow movement carries an
on-chain memo (`propchange:buy` / `refund` / `settle`), and the **Escrow activity** feed shows the latest real events.
The escrow pays network fees, so you don't need devnet SOL.

| What | Address |
|---|---|
| Seat token **ALTCMOME-E9** (Token-2022, 13 Seats) | [`9ae4gCdmfLqPGYDgGU7p5jryV1zJyBWXPBwFB3TbPeUa`](https://explorer.solana.com/address/9ae4gCdmfLqPGYDgGU7p5jryV1zJyBWXPBwFB3TbPeUa?cluster=devnet) |
| Test USDC **dUSDC** | [`2E8nRAkBfsoHeomhMHKhkbHnPEE4UVxecdq1t2GP2gbu`](https://explorer.solana.com/address/2E8nRAkBfsoHeomhMHKhkbHnPEE4UVxecdq1t2GP2gbu?cluster=devnet) |
| Escrow | [`FMpGes9KgWbSn1oisHyXawiiGcMvZddx6JbcqNDa4HRL`](https://explorer.solana.com/address/FMpGes9KgWbSn1oisHyXawiiGcMvZddx6JbcqNDa4HRL?cluster=devnet) |
| Trader payout (75%) | [`F4C2YqPPs9XRCYt2eiojkxeoWVEyW2wzGNrZ16Vzio8u`](https://explorer.solana.com/address/F4C2YqPPs9XRCYt2eiojkxeoWVEyW2wzGNrZ16Vzio8u?cluster=devnet) |
| Platform (25%) | [`6vh9yNkuGr59WQCst1zAbvWJe4TfA7uSBDvFrATRXZi`](https://explorer.solana.com/address/6vh9yNkuGr59WQCst1zAbvWJe4TfA7uSBDvFrATRXZi?cluster=devnet) |

```mermaid
sequenceDiagram
  participant U as Phantom (user)
  participant A as /api/devnet
  participant S as Solana devnet
  U->>A: buy
  A-->>U: tx: dUSDC → escrow, Seat → user, memo propchange:buy (escrow co-signs, pays fee)
  U->>S: sign & send
  alt Epoch kept
    U->>A: settle
    A-->>U: tx: Seat → escrow, escrow → trader 75% + platform 25%, memo propchange:settle
  else rules broken
    U->>A: refund
    A-->>U: tx: Seat → escrow, escrow → user 100%, memo propchange:refund
  end
  U->>S: sign & send
```

## Status (honest)

| Part | State |
|---|---|
| Web app — home, market, Seat pages, traders, follower & trader dashboards, 13 languages | ✅ live at [propchange.vercel.app](https://propchange.vercel.app) |
| Solana devnet — Seat token, buy, refund on breach, 75/25 settlement, memos, escrow feed | ✅ real transactions |
| Escrow | a devnet escrow wallet operated by the app server (`/api/devnet`) — **next: an Anchor program** (`buy_seat` / `settle_epoch` / `refund`) so settlement is trustless |
| Strategies, traders, performance | demo data from a deterministic mock layer (`prototype/lib/mock-api.ts`) — no real money; breach is triggered manually in the demo |

## Design — redesign v2 "Periwinkle Night"

Own design system, documented in the repo history of `design-research`:
Periwinkle Night palette (light + dark, WCAG AA on every text pair) · own open-source fonts **PC Display / PC Sans /
PC Mono / PC Mono Cond** · duo icon set · colour-blind mode for gains / losses · radii 12 / 20 / 28 / pill ·
numbers `$1.00K`, ▲▼ on every change · one Seat card everywhere with *Epochs kept* as the headline.

## Repository map

| Folder | What it is | Stack |
|---|---|---|
| [`prototype`](prototype) | **Main web app** → propchange.vercel.app ([README](prototype/README.md)) | Next.js 16, React 19, TypeScript, Tailwind 4, Radix, @solana/web3.js, SPL Token-2022 |
| [`landing`](landing) | Waitlist landing with feedback forms | Next.js, Google Apps Script |
| [`redesign`](redesign) | Early Seats exploration, kept for reference | Next.js |
| [`docs`](docs) | Screenshots ([v2](docs/v2), [before](docs/before-hackathon) / [after](docs/after-hackathon) Dev3pack), brand assets | — |

## Run it

**Just try it:** https://propchange.vercel.app — browsing needs no account.

**Locally** (Node.js ≥ 20.9):

```bash
cd prototype
npm install
npm run dev          # http://localhost:3100
npm run typecheck
npm run build
```

Devnet (optional): `node scripts/devnet-setup.mjs` creates the escrow keypair in `~/.config/propchange/` (never
committed), test USDC and the Seat token, and writes public addresses to `lib/devnet-config.json`. On Vercel the key
comes from `DEVNET_ESCROW_SECRET`. `node scripts/devnet-e2e.mjs [url]` runs faucet → buy → refund → buy → settle → feed.

## Hackathons

- **Long Tail — CoinGecko API hackathon on Solana (Dec 1–15, 2026), Trading & Financial Markets:**
  [`HACKATHON-LONGTAIL.md`](HACKATHON-LONGTAIL.md) covers how Solana is used, how the CoinGecko API is used (honestly: not
  integrated yet, planned), what was built from 1 Dec, and screens.
- **Solana Perps & Prediction Markets Hackathon (Dec 1–8, 2026)** — what was built: [`HACKATHON-PERPS.md`](HACKATHON-PERPS.md)
  (on-chain 75/25 settlement, memos, escrow feed, full redesign v2, `/traders`).
- **Dev3pack Global Hackathon (Nov 27–29, 2026)** — [`HACKATHON.md`](HACKATHON.md), tag
  [`pre-dev3pack`](https://github.com/dimitrijnemesh/propchange/tree/pre-dev3pack).

## Team

**Dimitrii Nemesh** — founder. Lost money copy trading, then built the product that would have prevented it.
