#!/usr/bin/env node
/**
 * carry-intel CLI — 22 paid routes ($0.002–$0.85) for Hyperliquid carry, Base Morpho/Aave, Solana Jupiter Lend & x402 v2 intelligence.
 *
 *   carry-intel tokenPrice            $0.002 — fast live crypto token USD price, spread, OI & funding
 *   carry-intel webMarkdown           $0.005 — SSRF-safe HTML -> LLM-ready Markdown converter
 *   carry-intel tokenRisk             $0.01  — multi-chain token rug-check & execution-safety verdict
 *   carry-intel hyperliquidScreener   $0.01  — Hyperliquid funding-rate, carry & dislocation screener
 *   carry-intel digest                $0.01  — latest daily settled-prints digest
 *   carry-intel pretradeGate          $0.01  — Hyperliquid basis/L2 + Base/Solana pre-trade safety gate
 *   carry-intel baseLendingRisk       $0.01  — Base Morpho Blue + Aave V3 utilization & LLTV cliffs
 *   carry-intel diagnose              $0.01  — live SSRF-safe x402 v2 compliance auditor
 *   carry-intel verdicts              $0.01  — live Hyperliquid carry verdicts + basis & L2 depth
 *   carry-intel jupiterLendHeat       $0.01  — Solana Jupiter Lend 89-vault liquidation heat summary
 *   carry-intel mcpAudit              $0.02  — live MCP server token-bloat, TDQS & security auditor
 *   carry-intel anomalies             $0.02  — 177-market extreme funding & mark-vs-oracle dislocations
 *   carry-intel baseLendingMarkets    $0.02  — granular per-pool Base Morpho/Aave borrow & supply table
 *   carry-intel jupiterLendVaults     $0.02  — full 89-vault Solana Jupiter Lend risk array
 *   carry-intel hubBrief              $0.02  — converged x402.help Agent Hub brief & routing matrix
 *   carry-intel providers             $0.02  — empirical Grade-A mainnet x402 provider directory
 *   carry-intel opportunities         $0.03  — full-universe spot-hedgeable carry scan + payback days
 *   carry-intel alphaBundle           $0.03  — unified verdicts + top vaults + top HL anomalies
 *   carry-intel stressAudit           $0.35  — cross-venue portfolio stress audit (-10%/-25%/-50% shocks)
 *   carry-intel fullStackAudit        $0.49  — multi-endpoint x402 v2 full-stack audit & patches
 *   carry-intel scaffold              $0.49  — generate Grade-A (100/100) x402 v2 server scaffold
 *   carry-intel institutionalDossier  $0.85  — full cross-venue correlation & Kelly sizing dossier
 *   carry-intel free                  $0.00  — previous published digest (no wallet needed)
 *   carry-intel balance                      — buyer float (USDC) via public Solana RPC
 *   carry-intel mcp-config                   — print canonical xyz.defi402/carry-intel MCP config
 *   carry-intel license                      — print current license terms (<$10M / >=$10M / Whitelabel)
 *
 * Wallet: JSON array of 32/64 bytes (Solana keypair). Path via CARRY_WALLET env or --wallet flag.
 * Default: ~/.carry-intel/wallet.json. No wallet? Pay via Apple Pay / Debit Card ($2–$7,500) at
 * https://carryintel.xyz/checkout/trial-7d or mint 15 free calls via POST https://api.defi402.xyz/signup/free-key
 */
import fs from 'fs';
import os from 'os';
import path from 'path';
import { x402Client, x402HTTPClient } from '@x402/core/client';
import { registerExactSvmScheme } from '@x402/svm/exact/client';
import { toClientSvmSigner } from '@x402/svm';
import { createKeyPairSignerFromPrivateKeyBytes } from '@solana/kit';
import { BASE, ROUTES, validatePaymentChallenge } from '../lib/payment-policy.mjs';

function walletPath(args) {
  const i = args.indexOf('--wallet');
  if (i >= 0 && args[i + 1]) return args[i + 1];
  return process.env.CARRY_WALLET || path.join(os.homedir(), '.carry-intel', 'wallet.json');
}

async function loadSigner(wp) {
  const raw = Uint8Array.from(JSON.parse(fs.readFileSync(wp, 'utf8')));
  const secret = raw.length === 64 ? raw.slice(0, 32) : raw;
  // kit v5: createKeyPairSignerFromPrivateKeyBytes returns a Promise
  return toClientSvmSigner(await createKeyPairSignerFromPrivateKeyBytes(secret));
}

async function paidFetch(route, wp) {
  let signer;
  try { signer = await loadSigner(wp); } catch (e) {
    console.error(`wallet load failed (${e.message}). Put a JSON array of 32/64 bytes at ${wp}`);
    process.exit(2);
  }
  const core = x402Client.fromConfig({ schemes: [] });
  registerExactSvmScheme(core, { signer });
  const http = new x402HTTPClient(core);
  const url = BASE + route.path;
  const baseInit = route.method === 'POST'
    ? { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{}', redirect: 'error' }
    : { method: 'GET', redirect: 'error' };
  let r = await fetch(url, baseInit);
  if (r.status === 402) {
    const pr = http.getPaymentRequiredResponse((n) => r.headers.get(n));
    validatePaymentChallenge(pr, url);
    const payload = await http.createPaymentPayload(pr);
    r = await fetch(url, {
      ...baseInit,
      headers: { ...(baseInit.headers || {}), ...http.encodePaymentSignatureHeader(payload) },
    });
  }
  if (r.status === 402) throw new Error('payment rejected — check wallet USDC balance (Solana)');
  if (!r.ok) throw new Error(`HTTP ${r.status}`);
  const res = await http.processResponse(r);
  if (res.paymentStatus !== 'settled') throw new Error(`unexpected payment status: ${res.paymentStatus ?? 'missing'}`);
  const prov = r.headers.get('x-carry-provenance');
  return { body: res.body, provenance: prov };
}

async function main() {
  const args = process.argv.slice(2);
  const cmd = args.find((a) => !a.startsWith('--'));
  const wp = walletPath(args);

  if (!cmd || cmd === 'help') {
    console.log(`carry-intel — 22 paid routes ($0.002–$0.85) via x402 v2 (Base + Solana USDC) or Apple Pay / Debit Card

  free                  $0.00   previous published settled-prints digest (zero auth)
  tokenPrice            $0.002  fast live crypto token USD price, spread, OI & funding
  webMarkdown           $0.005  SSRF-safe HTML -> LLM-ready Markdown converter
  tokenRisk             $0.01   multi-chain token rug-check & execution-safety verdict
  hyperliquidScreener   $0.01   Hyperliquid funding-rate, carry & dislocation screener
  digest                $0.01   latest daily settled-prints funding digest (markdown)
  pretradeGate          $0.01   Hyperliquid basis/L2 & Base/Solana pre-trade safety gate
  baseLendingRisk       $0.01   Base Morpho Blue + Aave V3 utilization & LLTV cliffs
  diagnose              $0.01   SSRF-safe x402 v2 compliance auditor (A-F)
  verdicts              $0.01   live Hyperliquid carry verdicts + basis & L2 depth
  jupiterLendHeat       $0.01   Solana Jupiter Lend 89-vault liquidation heat summary
  mcpAudit              $0.02   live MCP server token-bloat, TDQS & security auditor
  anomalies             $0.02   177-market extreme funding & mark-vs-oracle dislocations
  baseLendingMarkets    $0.02   per-pool Base Morpho Blue & Aave V3 borrow/supply table
  jupiterLendVaults     $0.02   full 89-vault Solana Jupiter Lend risk array
  hubBrief              $0.02   x402.help Agent Hub brief & routing matrix
  providers             $0.02   empirical Grade-A mainnet x402 provider directory
  opportunities         $0.03   full-universe spot-hedgeable carry scan + payback days
  alphaBundle           $0.03   unified verdicts + top vaults + top HL anomalies
  stressAudit           $0.35   cross-venue portfolio stress audit (-10%/-25%/-50% shocks)
  fullStackAudit        $0.49   multi-endpoint x402 v2 full-stack audit & patches
  scaffold              $0.49   generate Grade-A (100/100) x402 v2 server scaffold
  institutionalDossier  $0.85   full cross-venue correlation & Kelly sizing dossier
  balance                       buyer float (USDC) via public Solana RPC
  mcp-config                    JSON config for canonical xyz.defi402/carry-intel MCP
  license                       data license terms (<$10M Free / >=$10M Commercial / Whitelabel)

Env: CARRY_WALLET (keypair JSON path, default ~/.carry-intel/wallet.json)
No Wallet Needed: Apple Pay / Debit Card ($2–$7,500) at https://carryintel.xyz/checkout/trial-7d
15 Free Calls (No Wallet): POST ${BASE}/signup/free-key
Free Sample: ${BASE}/carry/digest/free — no payment needed.`);
    return;
  }

  if (cmd === 'mcp-config') {
    console.log(JSON.stringify({ mcpServers: { 'carry-intel': { url: `${BASE}/mcp` } } }, null, 2));
    return;
  }

  if (cmd === 'license') {
    const r = await fetch(`${BASE}/license`);
    console.log(await r.text());
    return;
  }

  if (cmd === 'free') {
    const r = await fetch(`${BASE}/carry/digest/free`);
    console.log(await r.text());
    return;
  }

  if (cmd === 'balance') {
    const { buyerAddress } = await import('../index.mjs');
    try {
      const addr = await buyerAddress(wp);
      const r = await fetch('https://api.mainnet-beta.solana.com', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'getTokenAccountsByOwner', params: [addr, { mint: 'EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v' }, { encoding: 'jsonParsed' }] }),
      });
      const j = await r.json();
      const v = (j.result?.value ?? []).reduce((s, a) => s + (a.account.data.parsed.info.tokenAmount.uiAmount || 0), 0);
      console.log(`buyer ${addr}: ${v.toFixed(6)} USDC`);
    } catch (e) { console.error('balance check failed:', e.message); process.exit(1); }
    return;
  }

  const route = ROUTES[cmd];
  if (!route) { console.error(`unknown command: ${cmd} (try 'help')`); process.exit(1); }
  const { body, provenance } = await paidFetch(route, wp);
  const text = typeof body === 'string' ? body : JSON.stringify(body, null, 2);
  console.log(text);
  if (provenance) console.error(`\n[operator-side HMAC watermark; not independently buyer-verifiable: ${provenance}]`);
}

main().catch((e) => { console.error('ERROR:', e.message); process.exit(1); });
