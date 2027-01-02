![Carry Intel — Cross-Chain DeFi Carry & Lending Risk Intelligence](./assets/carryintel-banner.svg)

# carry-intel CLI — Cross-Chain DeFi Carry, Lending Risk & x402 v2 Intelligence

Retrieve read-only **Hyperliquid funding-carry**, **Base Morpho Blue + Aave V3 lending risk ($3.4B+ TVL)**, **89-vault Solana Jupiter Lend**, and **x402 v2 / MCP compliance** intelligence across **22 paid routes (`$0.002–$0.85`)** via **Apple Pay / Debit Card (No Wallet Needed, $2–$7,500 via Coinbase Onramp)**, **dual-chain Base + Solana x402 v2 USDC**, OAuth 2.1, or a **15-free-call starter key (no wallet or card needed)**.

- **Apple Pay / Debit Card (No Wallet Needed, $2–$7,500 via Coinbase Onramp):** Unlock 7-Day Pro Pass (`$6.99`), Carry Watch (`$29/mo`), Agent Hub (`$19/mo`), Pro (`$149/mo`), Enterprise Desk (`$399/mo`), or Whitelabel Reseller (`$299/mo`) in seconds with Apple Pay or Debit Card — zero crypto wallet required — or settle 1-click via Base/Solana USDC at [carryintel.xyz/checkout/trial-7d](https://carryintel.xyz/checkout/trial-7d?utm_source=github&utm_medium=readme&utm_campaign=carry-intel-cli).
- **Dual-Chain x402 v2 Settlement:** Base Mainnet (`eip155:8453`, USDC `0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913` -> `0x66999517c519eDE00e6092ec066D1D8194023f22`, gasless EIP-3009) and Solana Mainnet (`solana:5eykt4UsFv8P8NJdTREpY1vzqKqZKvdp`, SPL USDC `EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v` -> `GFJi5pZX5TDsSh8bZM2wo4WaCYabzZw16G17VqiSNGnh`, facilitator feePayer).
- **Zero-Wallet Fast Path (15 Free Full-Payload Calls + `?free=1` Trials):** Mint a free closed-loop `ck_...` API key in 5 seconds via `POST https://api.defi402.xyz/signup/free-key` or [carryintel.xyz/dashboard](https://carryintel.xyz/dashboard?utm_source=github&utm_medium=readme&utm_campaign=carry-intel-cli) — no wallet or credit card required — or append `?free=1` for metered daily trials on 9 micro-routes.
- **Canonical MCP Connector (`xyz.defi402/carry-intel`):** Connect Claude Desktop, ChatGPT, Cursor, or any Streamable HTTP MCP client via **OAuth 2.1**, `Authorization: Bearer sk_sub_...` / `ck_...`, or native x402 v2 at `https://api.defi402.xyz/mcp` (12 zero-overlap tools + embedded interactive Carry Console UI).

```bash
npx carry-intel help
# or directly from GitHub:
npx github:TheArkofTech/carry-intel-cli <command>
```

## Commands & Live Pricing (22 Paid Routes, `$0.002–$0.85`)

| Command | Route | Method | Price (USDC) | What you get |
|---|---|---|---:|---|
| `free` | `/carry/digest/free` | `GET` | **$0.00** | Previous published settled-prints digest (names sample & latest dates) |
| `tokenPrice` | `/v1/price/token` | `GET` | **$0.002** | Fast `<50ms` live crypto token USD price, spread, volume, OI & funding |
| `webMarkdown` | `/v1/web/markdown` | `GET` | **$0.005** | SSRF-pinned clean HTML -> LLM-ready Markdown converter |
| `tokenRisk` | `/v1/token/risk` | `GET` | **$0.01** | Unified multi-chain token rug-check & execution-safety verdict |
| `hyperliquidScreener` | `/v1/crypto/hyperliquid/screener` | `GET` | **$0.01** | Live Hyperliquid funding-rate, carry & extreme dislocation screener |
| `digest` | `/carry/digest/latest` | `GET` | **$0.01** | Latest daily settled-prints funding digest (markdown) |
| `pretradeGate` | `/defi/pretrade-gate` | `GET` | **$0.01** | Deterministic Hyperliquid spot-hedge/L2 slippage, Base ERC-20 & Solana SPL safety gate |
| `baseLendingRisk` | `/defi/base-lending/risk` | `GET` | **$0.01** | Base Mainnet Morpho Blue + Aave V3 utilization, LLTV cliffs & net spreads ($3.4B+ TVL) |
| `diagnose` | `/x402/diagnose` | `GET` | **$0.01** | Live SSRF-safe x402 v2 endpoint & `PAYMENT-REQUIRED` compliance auditor (A–F) |
| `verdicts` | `/carry/verdicts` | `GET` | **$0.01** | Live `EDGE/BASELINE/NEG` Hyperliquid carry verdicts + Unit spot basis & L2 depth |
| `jupiterLendHeat` | `/defi/jupiter-lend/heat` | `GET` | **$0.01** | Solana Jupiter Lend 89-vault liquidation heat summary |
| `mcpAudit` | `/v1/mcp/audit` | `GET` | **$0.02** | Live SSRF-pinned MCP server token-bloat, TDQS & security auditor |
| `anomalies` | `/carry/anomalies` | `GET` | **$0.02** | Hyperliquid 177-market extreme funding & mark-vs-oracle dislocation scanner |
| `baseLendingMarkets` | `/defi/base-lending/markets` | `GET` | **$0.02** | Granular per-pool Base Morpho Blue & Aave V3 borrow/supply APY, TVL & LLTV table |
| `jupiterLendVaults` | `/defi/jupiter-lend/vaults` | `GET` | **$0.02** | Full 89-vault Solana Jupiter Lend tick-distance & headroom risk table |
| `hubBrief` | `/x402/hub/brief` | `GET` | **$0.02** | Converged `x402.help` Agent Hub brief & deterministic routing matrix |
| `providers` | `/x402/providers` | `GET` | **$0.02** | Empirical Grade-A mainnet x402 provider directory filterable by category & rail |
| `opportunities` | `/carry/opportunities` | `GET` | **$0.03** | Full-universe spot-hedgeable Hyperliquid carry scan with Maker 11 vs Taker 23 bps payback |
| `alphaBundle` | `/intel/alpha-bundle` | `GET` | **$0.03** | Unified verdicts + top-5 Jupiter Lend vaults + top-10 Hyperliquid squeeze anomalies |
| `stressAudit` | `/defi/portfolio-stress-audit` | `POST` | **$0.35** | Cross-venue DeFi portfolio stress audit (`-10%/-25%/-50%` shocks across HL, Base & Solana) |
| `fullStackAudit` | `/x402/full-stack-audit` | `POST` | **$0.49** | Multi-endpoint x402 v2 full-stack compliance audit & remediation patches |
| `scaffold` | `/x402/scaffold` | `POST` | **$0.49** | Generate Grade-A (100/100) x402 v2 server scaffold (Cloudflare Worker, Express, Hono, Next.js) |
| `institutionalDossier` | `/defi/institutional-dossier` | `POST` | **$0.85** | Full cross-venue institutional dossier with correlation regime & fractional-Kelly sizing blueprint |
| `balance` | — | — | **free** | Your buyer wallet's Solana USDC balance |
| `mcp-config` | — | — | **free** | JSON config for canonical `xyz.defi402/carry-intel` MCP (`https://api.defi402.xyz/mcp`) |
| `license` | `/license` | `GET` | **free** | Live `<$10M` Community / `>=$10M` Commercial Enterprise / Whitelabel Reseller license |

## 15 Free Calls (No Wallet Needed)

```bash
curl -sS -X POST https://api.defi402.xyz/signup/free-key \
  -H "Content-Type: application/json" \
  -d '{"email":"you@yourorg.xyz","org_revenue_band":"under_10m"}'
```

Use your minted `ck_...` key on any REST route or `POST https://api.defi402.xyz/mcp` via `Authorization: Bearer ck_...`. First `$1.00` credit top-up (`POST https://api.defi402.xyz/credits/x402-topup`) grants **$1.25 (+25% bonus)**.

## Wallet Setup (Autonomous On-Chain x402 CLI)

```bash
mkdir -p ~/.carry-intel
# write a JSON array of 32 or 64 bytes (your Solana keypair) to:
#   ~/.carry-intel/wallet.json               (Linux/macOS)
#   %USERPROFILE%\.carry-intel\wallet.json   (Windows)
# fund with SPL USDC on Solana mainnet ($0.10 funds ten $0.01 calls)
```

Keep this wallet dedicated and low-balance, never paste keys into chat, and replenish deliberately. Before signing, `lib/payment-policy.mjs` strictly validates the x402 v2 challenge's HTTPS origin, exact route price across all 22 paid routes (`$0.002–$0.85`), Base & Solana USDC assets, canonical `payTo` recipients, `resource.url`, and `maxTimeoutSeconds <= 300`; any mismatch aborts.

Override wallet path with `CARRY_WALLET=/path/to/wallet.json` or `--wallet /path/to/wallet.json`.

## Same Product, Other Surfaces

- **Canonical Remote MCP (`xyz.defi402/carry-intel`):**
  ```json
  {
    "mcpServers": {
      "carry-intel": {
        "url": "https://api.defi402.xyz/mcp"
      }
    }
  }
  ```
  Supports **OAuth 2.1** (RFC 9728 / DCR / PKCE for Claude & ChatGPT Connectors), `Authorization: Bearer sk_sub_...` / `ck_...`, and native x402 v2 `_meta["x402/payment"]`. Includes **12 zero-overlap tools + embedded interactive Carry Console MCP App UI** (`ui://carry-intel/opportunities`). *(Legacy `/mcp/carry-console` remains live as a deprecated compatibility alias.)*
- **Web Portals & Instant Checkout — Apple Pay / Debit Card (No Wallet Needed, $2–$7,500 via Coinbase Onramp) + Base/Solana USDC (promo `LAUNCH25` -25%):**
  - [carryintel.xyz](https://carryintel.xyz/?utm_source=github&utm_medium=readme&utm_campaign=carry-intel-cli) — Institutional Carry & Lending Risk Desk ([`$6.99` 7d Pro Pass](https://carryintel.xyz/checkout/trial-7d?utm_source=github&utm_medium=readme&utm_campaign=carry-intel-cli), [`$29/mo` Carry Watch](https://carryintel.xyz/checkout/watch?utm_source=github&utm_medium=readme&utm_campaign=carry-intel-cli), [`$149/mo` Pro](https://carryintel.xyz/checkout/pro?utm_source=github&utm_medium=readme&utm_campaign=carry-intel-cli), [`$399/mo` Enterprise Desk `>=$10M`](https://carryintel.xyz/checkout/desk?utm_source=github&utm_medium=readme&utm_campaign=carry-intel-cli), plus `$1.00` 24h USDC Day Pass)
  - [defi402.xyz](https://defi402.xyz/?utm_source=github&utm_medium=readme&utm_campaign=carry-intel-cli) — Programmable DeFi402 API Spine (22 paid routes) & [Whitelabel Reseller Platform](https://defi402.xyz/whitelabel?utm_source=github&utm_medium=readme&utm_campaign=carry-intel-cli) (`$299/mo`)
  - [x402.help](https://x402.help/?utm_source=github&utm_medium=readme&utm_campaign=carry-intel-cli) — Free x402 v2 Compliance Grader, [MCP Auditor](https://x402.help/mcp-audit?utm_source=github&utm_medium=readme&utm_campaign=carry-intel-cli), [Leaderboard](https://x402.help/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=carry-intel-cli), [Experts & Bounties](https://x402.help/experts?utm_source=github&utm_medium=readme&utm_campaign=carry-intel-cli), MIT CLI (`npx x402-help audit`), and 6-tool MCP flywheel (`https://x402.help/mcp`)
- **Raw HTTP / Discovery:** `https://api.defi402.xyz/pricing`, `/openapi.json`, `/llms-full.txt`, `/.well-known/x402`
- **Public Settled-Print Track Record:** [github.com/TheArkofTech/hl-carry-public](https://github.com/TheArkofTech/hl-carry-public) and [`/verify`](https://api.defi402.xyz/verify)

## Methodology & Evidence Boundary

Annualization uses hourly funding rates (`× 24 × 365`) and is gross, not realized or guaranteed. The Hyperliquid screen filters illiquid perpetuals lacking native or Unit spot order books and reports L2 depth and round-trip Maker (`11 bps`) vs Taker (`23 bps`) payback estimates. All outputs are strictly impersonal quantitative market data — not financial advice, portfolio statements, or proof of open positions. Zero custody.

## License

Self-serve Community usage is free of commercial licensing fees for organizations and funds with **<$10M** annual revenue and AUM. Organizations **>=$10M** require a Commercial Enterprise License (`$399/mo` or `$3,990/yr`); commercial redistribution or proxying requires a Whitelabel Reseller License (`$299/mo` or `$2,990/yr`). See [LICENSE.md](./LICENSE.md) or https://api.defi402.xyz/license.
