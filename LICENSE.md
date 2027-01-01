# Carry-Intel / DeFi402 Data & API License 2.0

**Effective: 2027-01-01 · Licensor: DeFi402 / TheArkofTech · Product: carry-intel CLI, API & MCP (`https://api.defi402.xyz`, `https://carryintel.xyz`, `https://defi402.xyz`)**

## 1. License Tiers (<$10M Community · >=$10M Commercial · Whitelabel Reseller)

- **Community Builder License (<$10M Annual Revenue & AUM):** Individuals, open-source builders, agents, and desks with **under $10,000,000** in annual revenue and assets under management (AUM) receive a non-exclusive, non-transferable, revocable license to use purchased or free-tier data internally for their own research, risk monitoring, and trading decisions via per-call x402 (`$0.01–$0.03`, `$0.35`, `$0.85`), closed-loop `ck_` credits, or self-serve plans (`$6.99` 7d Pass, `$19/mo` Hub, `$29/mo` Watch, `$149/mo` Pro).
- **Commercial Enterprise License (>=$10M Annual Revenue or AUM):** Organizations, funds, prop shops, or fintechs with **$10,000,000 or more** in annual revenue or AUM require an active **Commercial Enterprise Desk** subscription (`$399/mo` or `$3,990/yr`, `300 req/min`, all paid routes + Starter Kit ZIP + HMAC Webhook Push Alerts) or an executed enterprise agreement.
- **Whitelabel Reseller License (Commercial Redistribution):** Redistributing, re-serving, or proxying purchased telemetry inside another API, MCP server, bot, or data product is permitted **only** under an active **Whitelabel Reseller License** (`$299/mo` or `$2,990/yr`, `50,000` weighted wholesale units/mo or `600,000/yr`; overage packs `$250` per `+50,000` units at `$0.005/unit`; route weights: `1–3` units on `$0.01–$0.03` micro routes, `25` units on `$0.35` Stress Audit, `35` units on `$0.49` Full-Stack Audit / Scaffold, `60` units on `$0.85` Institutional Dossier). Resellers keep 100% of retail markup, receive unbranded JSON and `sk_wl_` sub-keys, and must preserve impersonal-data disclaimers.

## 2. Permitted (Community & Commercial)
- Reading, storing, and acting on purchased data for your own trading, research, risk monitoring, or internal decision-making.
- Re-deriving internal analytics from purchased data for accounts you own or manage within your licensed tier.

## 3. Prohibited (Without an Active Whitelabel Reseller License)
- **Redistribution or resale** of any purchased response, in whole or in substantial part.
- Serving purchased data through another API, MCP server, bot, or commercial data product.
- Training or fine-tuning models on purchased data for redistribution.
- Systematic scraping of free routes (`/carry/digest/free`, `/defi/pulse/free`, `/llms.txt`, `/mcp` `tools/list`) to reconstruct a competing product.

## 4. Provenance & Verified On-Chain Settlement Rails
Every paid response may carry a server-generated HMAC receipt (`x-carry-provenance` header / `_x402_provenance` field) linked to settlement for internal attribution (the verification secret is not public). Verified mainnet USDC settlement treasuries:
- **Solana Mainnet (SPL USDC `EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v`):** `GFJi5pZX5TDsSh8bZM2wo4WaCYabzZw16G17VqiSNGnh`
- **Base Mainnet (`eip155:8453`, USDC `0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`):** `0x66999517c519eDE00e6092ec066D1D8194023f22`

## 5. Facts Are Not Licensable
Raw exchange rates, pool states, and public blockchain facts originate from public protocols (Hyperliquid, Base Morpho/Aave, Solana Jupiter Lend) and remain freely re-derivable by anyone. This license protects the **compiled work**: verdict taxonomy, liquidity/basis screening labels, stress-audit computations, digests, and organized telemetry.

## 6. Impersonal Market Data · Zero Custody · No Warranty
All feeds are strictly **impersonal quantitative market data** provided "as-is" for research only — not investment, financial, legal, or tax advice. Zero custody; legacy `/fund` capital intake is paused. To the maximum extent permitted by law, licensor is not liable for trading losses.

## 7. Termination
Violation of §1 or §3 terminates the license immediately; continued use or redistribution after termination is infringement of the compiled work. Canonical live license: https://api.defi402.xyz/license · Contact: support@defi402.xyz
