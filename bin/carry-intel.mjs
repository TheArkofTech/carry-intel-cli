#!/usr/bin/env node
/**
 * carry-intel CLI — cross-chain Hyperliquid carry, Base Morpho/Aave & Solana Jupiter Lend intelligence via x402 v2.
 *
 *   carry-intel digest                $0.01 — latest daily settled-prints digest
 *   carry-intel pretradeGate          $0.01 — Hyperliquid basis/L2 + Base/Solana pre-trade safety gate
 *   carry-intel baseLendingRisk       $0.01 — Base Morpho Blue + Aave V3 utilization & LLTV cliffs
 *   carry-intel diagnose              $0.01 — live SSRF-safe x402 v2 compliance auditor
 *   carry-intel verdicts              $0.02 — live Hyperliquid carry verdicts + basis & L2 depth
 *   carry-intel anomalies             $0.02 — 177-market extreme funding & mark-vs-oracle dislocations
 *   carry-intel baseLendingMarkets    $0.02 — granular per-pool Base Morpho/Aave borrow & supply table
 *   carry-intel jupiterLendHeat       $0.02 — Solana Jupiter Lend 89-vault liquidation heat summary
 *   carry-intel jupiterLendVaults     $0.02 — full 89-vault Solana Jupiter Lend risk array
 *   carry-intel opportunities         $0.03 — full-universe spot-hedgeable carry scan + payback days
 *   carry-intel alphaBundle           $0.03 — unified verdicts + top vaults + top HL anomalies
 *   carry-intel stressAudit           $0.35 — cross-venue portfolio stress audit (-10%/-25%/-50% shocks)
 *   carry-intel institutionalDossier  $0.85 — full cross-venue correlation & Kelly sizing dossier
 *   carry-intel free                  $0.00 — previous published digest (no wallet needed)
 *   carry-intel balance                     — buyer float (USDC) via public Solana RPC
 *   carry-intel mcp-config                  — print canonical xyz.defi402/carry-intel MCP config
 *   carry-intel license                     — print current license terms (<$10M / >=$10M / Whitelabel)
 *
 * Wallet: JSON array of 32/64 bytes (Solana keypair). Path via CARRY_WALLET env or --wallet flag.
 * Default: ~/.carry-intel/wallet.json. Want 15 free calls with no wallet? POST https://api.defi402.xyz/signup/free-key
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
    console.log(`carry-intel — Hyperliquid carry, Base Morpho/Aave & Solana Jupiter Lend intelligence via x402 v2

  free                  $0.00  previous published settled-prints digest (zero auth)
  digest                $0.01  latest daily settled-prints funding digest (markdown)
  pretradeGate          $0.01  Hyperliquid basis/L2 & Base/Solana pre-trade safety gate
  baseLendingRisk       $0.01  Base Morpho Blue + Aave V3 utilization & LLTV cliffs
  diagnose              $0.01  SSRF-safe x402 v2 compliance auditor (A-F)
  verdicts              $0.02  live Hyperliquid carry verdicts + basis & L2 depth
  anomalies             $0.02  177-market extreme funding & mark-vs-oracle dislocations
  baseLendingMarkets    $0.02  per-pool Base Morpho Blue & Aave V3 borrow/supply table
  jupiterLendHeat       $0.02  Solana Jupiter Lend 89-vault liquidation heat summary
  jupiterLendVaults     $0.02  full 89-vault Solana Jupiter Lend risk array
  hubBrief              $0.02  x402.help Agent Hub brief & routing matrix
  providers             $0.02  empirical Grade-A mainnet x402 provider directory
  opportunities         $0.03  full-universe spot-hedgeable carry scan + payback days
  alphaBundle           $0.03  unified verdicts + top vaults + top HL anomalies
  stressAudit           $0.35  cross-venue portfolio stress audit (-10%/-25%/-50% shocks)
  institutionalDossier  $0.85  full cross-venue correlation & Kelly sizing dossier
  balance                      buyer float (USDC) via public Solana RPC
  mcp-config                   JSON config for canonical xyz.defi402/carry-intel MCP
  license                      data license terms (<$10M Free / >=$10M Commercial / Whitelabel)

Env: CARRY_WALLET (keypair JSON path, default ~/.carry-intel/wallet.json)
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
