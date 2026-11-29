# Built during Dev3pack Global Hackathon (27–29 Nov 2026)

Everything below was built after the git tag
[`pre-dev3pack`](https://github.com/dimitrijnemesh/propchange/tree/pre-dev3pack) (state before the hackathon,
recorded 25 Nov 2026). Code diff: [`pre-dev3pack...main`](https://github.com/dimitrijnemesh/propchange/compare/pre-dev3pack...main).
Screenshots: [before](docs/before-hackathon) · [after](docs/after-hackathon).

## 1. Solana devnet — a real Seat token

| What | Address |
|---|---|
| Seat token **ALTCMOME-E9** (Token-2022, 13 Seats, on-chain name/symbol/URI) | [`9ae4gCdmfLqPGYDgGU7p5jryV1zJyBWXPBwFB3TbPeUa`](https://explorer.solana.com/address/9ae4gCdmfLqPGYDgGU7p5jryV1zJyBWXPBwFB3TbPeUa?cluster=devnet) |
| Test USDC **dUSDC** (Token-2022, 6 decimals) | [`2E8nRAkBfsoHeomhMHKhkbHnPEE4UVxecdq1t2GP2gbu`](https://explorer.solana.com/address/2E8nRAkBfsoHeomhMHKhkbHnPEE4UVxecdq1t2GP2gbu?cluster=devnet) |
| Escrow | [`FMpGes9KgWbSn1oisHyXawiiGcMvZddx6JbcqNDa4HRL`](https://explorer.solana.com/address/FMpGes9KgWbSn1oisHyXawiiGcMvZddx6JbcqNDa4HRL?cluster=devnet) |

- `prototype/scripts/devnet-setup.mjs` — creates the escrow keypair (kept **outside** the repo), the test USDC and the
  Seat token with Token-2022 metadata, mints 13 Seats into escrow.
- `prototype/app/api/devnet/route.ts` — **faucet** (100 test USDC), **buy** (one atomic transaction: buyer's USDC →
  escrow and escrow's Seat → buyer; escrow co-signs and pays the fee) and **refund** on breach (Seat → escrow, USDC →
  buyer), plus live balances.
- `prototype/components/seat-market/devnet-panel.tsx` — **Live on Solana devnet** panel: Phantom via Wallet
  Standard (extensions that only pose as Phantom are ignored), step tracker, Explorer links, Disconnect.
- `prototype/scripts/devnet-e2e.mjs` — end-to-end check with a throwaway wallet. Run against the live site:

| Step | Transaction |
|---|---|
| Faucet (0 → 100 dUSDC) | [`2ntSZN…pGj1C`](https://explorer.solana.com/tx/2ntSZNdmtL6bPRQ11njBkQjKUrSqkcjG8YVzumt9aSzUscVCEVBsWGHaNSdvGAWuLx6mHi3wgpJAPbztwmpPGj1C?cluster=devnet) |
| Buy 1 Seat (Seats left 13 → 12) | [`2LMvEy…FVue`](https://explorer.solana.com/tx/2LMvEyG9ST9zJU6T8Tm3q7kckpvpoF8kH9F5r2wrC7FTGoKeavCUzWknTKhaDnVqtUJr82QA6YDsVjPycxLFFVue?cluster=devnet) |
| Refund on breach (Seat back, USDC back) | [`2mTkhv…y6he`](https://explorer.solana.com/tx/2mTkhvAzhHJKYJqNwd4S9ii2vQetkeEz5sCGzG2XuGV829tb6BNo3Sh4gAjfVmD8ktoH8BzrbtDLUWTEzgLMy6he?cluster=devnet) |

## 2. Product features

- **Simulate breach** on every active Seat in the dashboard: detection → copying stopped → refund from escrow.
- **Where does your fee go?** — fee/refund calculator (kept: 75% trader / 25% PropChange; broken: 100% back).
- **Find your Seat in 3 questions** — risk, market, Seat price → three matches compared side by side.
- **Live-ticking prices** on the landing and the Seat market (irregular, small moves).
- **Auth**: signed-out users can't trade or watch; account area redirects to login and back; landing email prefills
  sign-up; redesigned sign-in / sign-up pages.

## 3. Design

- Landing rebuilt in an exchange style (BingX / NextVibe references): *Most wanted Seats* chart cards + Popular
  list, blue facts panel, *How a Seat works*, *Explore PropChange* rows with blue hover band and loading underline,
  real **iPhone 17 Pro** frames (Apple Product Bezels) around the app screens, *Why Solana*, *For investors*,
  CTA banner, two-column FAQ, scroll-reveal animations, cards lifting on hover.
- Platform-wide: rounded cards, pill buttons, bigger page titles, strategy cards with return + chart, change pills,
  sun/moon theme button, currency symbol and globe-only language switcher, round hovers, minimal footer,
  Telegram in socials, line height that scales with font size.

## 4. Not done yet (next)

- An on-chain **Anchor escrow program** (bonding-curve mint, 75/25 settlement, 2% resale royalty) replacing the
  server-operated devnet escrow.
- Real exchange connections and live trading data (the app still runs on a deterministic mock data layer).
