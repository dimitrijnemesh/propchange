# Built during the Solana Perps & Prediction Markets Hackathon (Dec 1–8, 2026)

PropChange existed before (marketplace UI + devnet buy / refund from the Dev3pack hackathon, see
[`HACKATHON.md`](HACKATHON.md)). The state before this hackathon is the git tag
[`pre-perps`](https://github.com/dimitrijnemesh/propchange/tree/pre-perps) (last commit 29 Nov 2026).
Code diff: [`pre-perps...main`](https://github.com/dimitrijnemesh/propchange/compare/pre-perps...main).

**The idea in one line:** the **Seat Market** — limited, refundable, tokenized Seats behind perps traders; every
30-day Epoch settles on-chain as *kept* (trader paid) or *breached* (follower refunded). A Seat is a position on
*"will this trader stay disciplined?"* — between perps and prediction markets.

## 1. On-chain Epoch settlement — the full Seat lifecycle now runs on Solana

**buy → Epoch ends → kept (75/25 payout) or breached (100% refund)**

- `prototype/app/api/devnet/route.ts` — new **`settle`** action: one transaction returns the Seat to escrow (Epoch
  closed) and splits the escrowed fee **75% to the trader, 25% to the platform** (the platform gets the remainder, so
  the parts always add up to the full fee). Verified: 81.48 dUSDC → 61.11 + 20.37.
- **On-chain memos** on every escrow movement — `propchange:buy`, `propchange:refund`, `propchange:settle` — so each
  outcome is readable in Solana Explorer.
- **Escrow activity feed** (`GET /api/devnet?feed=1`): the latest real escrow events (bought / breach refunded / kept and
  paid) with Explorer links and the escrow balance; classified by memo, older transactions by the escrow balance delta;
  15 s server cache for the public devnet RPC.
- `prototype/scripts/devnet-e2e.mjs`: faucet → buy → refund → buy → **settle** → feed — passed locally and against
  production.

| Step | Transaction (devnet) |
|---|---|
| Take a Seat | [`52dZHq…kEz`](https://explorer.solana.com/tx/52dZHq6123PiJEYXxLADbpAzi3djZBx82KLwQpP4LtRK6brbkMZsE9QYztGFdBGhysqzhkeXFH7akKzQaAc8kdEz?cluster=devnet) |
| Epoch kept → 75/25 | [`4X8kjz…ng1a`](https://explorer.solana.com/tx/4X8kjzChFw6CsZi7hQKr96hE3gKkM1yei9VBswEqMNSG797dDgJZhhVrGGTvyy7WM2NxmfNG2YfRpUZ3mR5ngg1a?cluster=devnet) |
| Breach → refund | [`5FS9Aq…3aDrv`](https://explorer.solana.com/tx/5FS9AqpsAHzSW32zuR7agMdU9Sz4KSoZMLrerCaKSHcgT7TMDVJAdKQ7D2Xfscca5D9mpsPu1jqjvR9k9Pb3aDrv?cluster=devnet) |
| Epoch kept → 75/25 (production run) | [`co73i2…N64V`](https://explorer.solana.com/tx/co73i2H82ToxxbCi3feGbVDxWbf4d6KywbpRFt9GLFn6g3MZhXH5X8p79nArrrqZoHwvFFc7v8vJo9TNNyRN64V?cluster=devnet) |

Payout wallets: trader [`F4C2Yq…zio8u`](https://explorer.solana.com/address/F4C2YqPPs9XRCYt2eiojkxeoWVEyW2wzGNrZ16Vzio8u?cluster=devnet) ·
platform [`6vh9yN…TrATRXZi`](https://explorer.solana.com/address/6vh9yNkuGr59WQCst1zAbvWJe4TfA7uSBDvFrATRXZi?cluster=devnet).

## 2. Redesign v2 "Periwinkle Night" — the whole app

<p align="center">
  <img src="docs/v2/desktop-01-home.jpg" alt="Home" width="420" />
  <img src="docs/v2/desktop-05-seat-devnet.jpg" alt="Seat page with devnet panel and escrow feed" width="420" />
</p>

- **Design system:** Periwinkle Night palette (light + dark), WCAG AA on all 20 text/background pairs, colour-blind
  mode (Settings), radii 12 / 20 / 28 / pill, 12 px minimum text, no v1 colours left.
- **Own open-source fonts:** PC Display / PC Sans / PC Mono / PC Mono Cond (local, no Google Fonts).
- **Home** pixel-checked against the design mock (average luminance 38.75 vs 38.79): lowercase hero, **live devnet
  event cards** around the Seat, *Discipline, not hype* Seat cards with All / Hot / Free Seats / Top kept, step cards
  with stickers, fee calculator + "Every Seat is a token" panel with the real devnet addresses, FAQ, CTA.
- **New `/traders`** page ranked by *Epochs kept*; Traders in the header.
- **One Seat card** for /strategies, home and trader pages — *Epochs kept* is the headline, one tile per Epoch.
- **Strategy page** leads with an Epochs kept tile.
- **Seat Market:** ▲▼ price changes (no filled pills), mono prices, order book in PC Mono Cond.
- **Components:** buttons = 5 types × 3 sizes (36 / 44 / 52), duo icon set site-wide, gradient avatars, visible v2
  fields, compact one-row footer, pill navigation, unread count on the avatar.
- **Checked:** 38 routes × 3 modes (desktop dark, desktop light, mobile) — all 200, no console errors, no horizontal
  scroll.

## 3. Not done yet (next)
- An on-chain **Anchor escrow program** (`buy_seat` / `settle_epoch` / `refund`) replacing the server-operated devnet
  escrow, so settlement is trustless.
- Read-only exchange API to verify trader rules automatically each Epoch (breach is triggered manually in the demo).
- Seat resale on the Seat Market; mainnet beta with a few verified traders.
