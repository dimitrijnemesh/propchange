# Long Tail — a CoinGecko API hackathon on Solana (Dec 1–15, 2026)

**Track:** Trading & Financial Markets · **Live:** https://propchange.vercel.app ·
**Try it on devnet:** https://propchange.vercel.app/seats/alt-momentum-x#devnet-guide

**One line:** the **Seat Market** for copy trading on Solana: your fee waits in USDC escrow for a 30-day Epoch.
If the trader keeps their risk rules, they get paid 75/25; if they break them, you get 100% back on-chain.

## The problem → the tool

Perps copy trading pays traders no matter how they trade, so followers carry all the risk. PropChange is a tool for
followers to **size and manage that risk before they copy anyone**:

- **Seat Contract:** every strategy publishes hard risk rules (max drawdown, daily loss, max leverage). The risk is
  visible before you pay.
- **Limited Seats:** a fixed number per 30-day Epoch, set by the strategy's real capacity.
- **Escrow + binary settlement:** rules kept → 75% trader / 25% platform; rules broken → 100% refund.
- **Ranked by discipline:** traders are ordered by *Epochs kept*, not by their best month.

## How Solana is used

All of this runs on **Solana devnet**, on the Altcoin Momentum X Seat:

| What | How |
|---|---|
| Seat = token | SPL **Token-2022** mint `9ae4gCdmfLqPGYDgGU7p5jryV1zJyBWXPBwFB3TbPeUa` (1 token = 1 Seat, supply = capacity) |
| Buy a Seat | one atomic transaction: dUSDC → escrow, Seat token → wallet. PropChange is the fee payer, so the user needs no SOL |
| Breach → refund | the Seat returns to escrow and 100% of the fee goes back to the follower |
| Kept → payout | the Seat returns to escrow and the fee is split 75/25 (verified: 81.48 → 61.11 trader + 20.37 platform) |
| Proof | every escrow movement carries a **Memo program** tag (`propchange:buy` / `refund` / `settle`), visible in Solana Explorer |
| Live feed | the Seat page reads the latest escrow transactions straight from the chain |
| Wallet | Phantom via Wallet Standard, on desktop or inside the Phantom mobile app (deep link / QR) |

Escrow `FMpGes9KgWbSn1oisHyXawiiGcMvZddx6JbcqNDa4HRL` · dUSDC `2E8nRAkBfsoHeomhMHKhkbHnPEE4UVxecdq1t2GP2gbu`

## How CoinGecko API is used

**Not integrated yet.** This build doesn't call the CoinGecko API; we don't claim an integration that isn't in the code.
The planned role is **market benchmarking and risk checks**:
1. Benchmark every Epoch against the market with CoinGecko OHLCV ("did this Seat beat simply holding SOL?").
2. Stress-test a Seat Contract's drawdown limit against real Solana pool history before a follower buys a Seat.
CoinGecko data will be attributed wherever it is shown, following the attribution guide.

## Built from 1 Dec

PropChange existed before (marketplace UI + devnet buy/refund, tag
[`pre-perps`](https://github.com/dimitrijnemesh/propchange/tree/pre-perps), last commit 29 Nov 2026). Built from 1 Dec:

- **On-chain Epoch settlement:** the full Seat lifecycle (buy → kept 75/25 / breached 100% refund) now runs on
  Solana, with memos on every escrow movement and a live escrow feed. Details: [`HACKATHON-PERPS.md`](HACKATHON-PERPS.md).
- **"How to test it on Solana devnet":** a 4-step guide on the Seat page.
- **Phantom install chooser:** browser extension, a QR that opens the page inside the Phantom phone app, or a deep link on
  phones.
- **Devnet entry from the strategy side:** "Live on devnet" badge and banner; *Take a Seat* goes to the real devnet flow.
- **Full v2 redesign**, one unified icon set, header menus, and a new mobile menu.
- **End-to-end devnet test** (`prototype/scripts/devnet-e2e.mjs`): faucet → buy → refund → buy → settle → feed,
  run against production after every deploy.

Code diff: [`pre-perps...main`](https://github.com/dimitrijnemesh/propchange/compare/pre-perps...main).

## Screens

<p align="center">
  <img src="docs/longtail/01-strategy-live-on-devnet.jpg" alt="Strategy page with the Live on Solana devnet banner" width="420" />
  <img src="docs/longtail/02-devnet-guide.jpg" alt="How to test it on Solana devnet, 4 steps" width="420" />
</p>
<p align="center">
  <img src="docs/longtail/03-phantom-chooser.jpg" alt="Get Phantom: browser extension or QR to the phone app" width="420" />
  <img src="docs/longtail/04-devnet-panel-escrow-feed.jpg" alt="Devnet panel and live escrow activity" width="420" />
</p>

## Run it

- **No install:** open the [devnet guide](https://propchange.vercel.app/seats/alt-momentum-x#devnet-guide), switch Phantom
  to Solana Devnet, then Connect → Get 100 test USDC → Take a Seat → Simulate kept / breach.
- **Locally:** `cd prototype && npm install && npm run dev` (http://localhost:3100). Env vars: see
  [`prototype/.env.example`](prototype/.env.example); no real keys are committed. The devnet escrow key lives outside
  the repo (`~/.config/propchange/`, or `DEVNET_ESCROW_SECRET` on Vercel).
- **Test:** `node prototype/scripts/devnet-e2e.mjs https://propchange.vercel.app`

## Honest status

- One Seat (alt-momentum-x) is fully on-chain. The escrow is a server-held keypair today; next is an Anchor program
  (`buy_seat`, `settle_epoch`, `refund`) so settlement is trustless.
- Other strategies and performance data are a deterministic mock layer; breach is triggered manually in the demo.
- CoinGecko API: not integrated yet (see above).
