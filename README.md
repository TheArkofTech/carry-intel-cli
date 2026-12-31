# carry-intel CLI — Hyperliquid funding-carry intelligence, per call via x402

Retrieve read-only Hyperliquid funding-screen data and settle paid routes with on-chain micropayments. No API key. No account. No signup.
Paid calls settle USDC on Solana mainnet through the x402 facilitator; the free digest and wallet-balance commands do not charge.

```
npx github:TheArkofTech/carry-intel-cli <command>
```

## Commands

| Command | Price | What you get |
|---|---|---|
| `free` | **$0.00** | Previous published digest; response names the sample and latest-report dates |
| `digest` | $0.01 | Latest daily settled-prints funding digest (markdown) |
| `pretradeGate` | $0.01 | Deterministic Hyperliquid pre-trade hedge/L2 slippage & Solana mint safety gate |
| `diagnose` | $0.01 | Live SSRF-safe x402 v2 endpoint & PAYMENT-REQUIRED compliance auditor |
| `hubBrief` | $0.02 | Converged `x402.help` Agent Hub brief & deterministic routing matrix |
| `verdicts` | $0.02 | Current EDGE/BASELINE/NEG funding classifications per tracked leg + basis & L2 depth |
| `anomalies` | $0.02 | Hyperliquid 177-market extreme funding & mark-vs-oracle dislocation feed |
| `jupiterLendHeat` | $0.02 | Solana Jupiter Lend 89-vault liquidation heat summary |
| `jupiterLendVaults` | $0.03 | Full 89-vault Solana Jupiter Lend sorted risk table |
| `opportunities` | $0.05 | Full-universe spot-hedgeable carry scan with L2 depth & Maker/Taker payback days |
| `alphaBundle` | $0.05 | Unified verdicts + top-5 Jupiter Lend vaults + top-10 HL anomalies |
| `balance` | free | Your buyer wallet's USDC balance |
| `mcp-config` | free | JSON config to add this server to any MCP client |
| `license` | free | Proprietary Data License (no-resale; operator-verifiable HMAC watermark) |

## Wallet setup

```bash
mkdir -p ~/.carry-intel
# write a JSON array of 32 or 64 bytes (your Solana keypair) to:
#   ~/.carry-intel/wallet.json        (Linux/macOS)
#   %USERPROFILE%\.carry-intel\wallet.json   (Windows)
# fund it with USDC (Solana) — $0.10 funds five digest calls, or $0.02 buys one
```

This is a real on-chain payment wallet. Keep it dedicated and low-balance, never paste its key into chat, and do not replenish without an explicit decision. The CLI validates the 402 challenge's origin, exact route price, USDC mint, Solana mainnet, recipient, resource URL, and timeout before signing; mismatches abort.

Or set a different local wallet file: `CARRY_WALLET=/path/to/wallet.json`.

## Same product, other surfaces

- **Web Portals & Agent Hub:** [x402.help](https://x402.help) (troubleshooting, interactive 402 decoder, `$19/mo` Converged Agent Hub & `$29` Starter Kit), [defi402.xyz](https://defi402.xyz), and [carryintel.xyz](https://carryintel.xyz)
- **Remote MCP:** `{"mcpServers":{"carry-intel":{"url":"https://api.defi402.xyz/mcp"}}}` — listed in the official MCP registry as `io.github.TheArkofTech/carry-intel`
- **Read-only MCP Console App:** optional UI endpoint at `https://api.defi402.xyz/mcp/carry-console`, separate from the standard server and not included in `mcp-config`. Configure MCP Apps-capable clients:
  ```json
  {"mcpServers":{"carry-console":{"url":"https://api.defi402.xyz/mcp/carry-console"}}}
  ```
  `carry_opportunities_ui` renders the same `$0.05` scan. The current tool schema accepts only `ui_refresh`; payment authorization uses the HTTP `PAYMENT-SIGNATURE` header (or `Authorization: Bearer ck_...`), never tool arguments. The app does not sign payments or execute trades.
- **Raw HTTP/x402:** `https://api.defi402.xyz` (see `/llms.txt` and `/pricing`)
- **Track record:** https://github.com/TheArkofTech/hl-carry-public — daily settled prints and evidence boundaries ([`/verify`](https://api.defi402.xyz/verify)).

## Why pay for data that comes from a public API?

Annualization uses the current hourly funding rate × 24 × 365 and is gross, not realized or forecast. The scan requires a USDC spot pair and at least $10,000 in 24-hour pair volume. This is only a spot-liquidity screen: order-book depth, fees, slippage, basis, and execution are not checked. The legacy `hedgeable` field and `UNHEDGEABLE` label indicate only whether that screen passed; they do not guarantee or rule out executable hedges. The CLI returns market-data screens, not a portfolio statement or evidence of open positions.

## License

Purchased data is licensed for the buyer's own use — no resale, no re-serving. Responses carry a server-generated HMAC watermark linked to settlement; its verification secret is not public, so buyers cannot independently validate it. See `license` command or https://api.defi402.xyz/license.
