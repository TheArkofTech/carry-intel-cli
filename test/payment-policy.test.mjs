import test from 'node:test';
import assert from 'node:assert/strict';
import { BASE, ROUTES, validatePaymentChallenge } from '../lib/payment-policy.mjs';

const NETWORK = 'solana:5eykt4UsFv8P8NJdTREpY1vzqKqZKvdp';
const BASE_NETWORK = 'eip155:8453';
const USDC = 'EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v';
const BASE_USDC = '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913';
const PAY_TO = 'GFJi5pZX5TDsSh8bZM2wo4WaCYabzZw16G17VqiSNGnh';
const EVM_PAY_TO = '0x66999517c519eDE00e6092ec066D1D8194023f22';

function makeChallenge(route, amount) {
  return {
    x402Version: 2,
    resource: { url: BASE + route },
    accepts: [
      { scheme: 'exact', network: BASE_NETWORK, amount, asset: BASE_USDC, payTo: EVM_PAY_TO, maxTimeoutSeconds: 300 },
      { scheme: 'exact', network: NETWORK, amount, asset: USDC, payTo: PAY_TO, maxTimeoutSeconds: 300 },
    ],
  };
}

test('ROUTES match current live pricing across all 22 paid routes ($0.002-$0.85)', () => {
  assert.equal(Object.keys(ROUTES).length, 22);
  assert.equal(ROUTES.tokenPrice.amount, '2000');
  assert.equal(ROUTES.webMarkdown.amount, '5000');
  assert.equal(ROUTES.tokenRisk.amount, '10000');
  assert.equal(ROUTES.hyperliquidScreener.amount, '10000');
  assert.equal(ROUTES.digest.amount, '10000');
  assert.equal(ROUTES.pretradeGate.amount, '10000');
  assert.equal(ROUTES.baseLendingRisk.amount, '10000');
  assert.equal(ROUTES.diagnose.amount, '10000');
  assert.equal(ROUTES.verdicts.amount, '10000');
  assert.equal(ROUTES.jupiterLendHeat.amount, '10000');
  assert.equal(ROUTES.mcpAudit.amount, '20000');
  assert.equal(ROUTES.anomalies.amount, '20000');
  assert.equal(ROUTES.baseLendingMarkets.amount, '20000');
  assert.equal(ROUTES.jupiterLendVaults.amount, '20000');
  assert.equal(ROUTES.hubBrief.amount, '20000');
  assert.equal(ROUTES.providers.amount, '20000');
  assert.equal(ROUTES.opportunities.amount, '30000');
  assert.equal(ROUTES.alphaBundle.amount, '30000');
  assert.equal(ROUTES.stressAudit.amount, '350000');
  assert.equal(ROUTES.fullStackAudit.amount, '490000');
  assert.equal(ROUTES.scaffold.amount, '490000');
  assert.equal(ROUTES.institutionalDossier.amount, '850000');
  for (const route of Object.values(ROUTES)) {
    assert.notEqual(route.amount, '50000', `${route.path} must not use stale $0.05 (50000) pricing`);
  }
  assert.throws(
    () => validatePaymentChallenge(makeChallenge('/carry/verdicts', '20000'), BASE + '/carry/verdicts'),
    /amount mismatch/i,
  );
  assert.throws(
    () => validatePaymentChallenge(makeChallenge('/defi/jupiter-lend/heat', '20000'), BASE + '/defi/jupiter-lend/heat'),
    /amount mismatch/i,
  );
});

test('accepts exactly the configured prices for the allowlisted routes', () => {
  for (const route of Object.values(ROUTES)) {
    const challenge = makeChallenge(route.path, route.amount);
    assert.equal(validatePaymentChallenge(challenge, BASE + route.path), challenge.accepts[1]);
  }
});

test('rejects altered amount, recipient, asset, network, scheme, resource, timeout, or extra accepts', () => {
  const mutations = [
    (p) => { p.accepts[0].amount = '999999999'; },
    (p) => { p.accepts[0].payTo = '11111111111111111111111111111111'; },
    (p) => { p.accepts[0].asset = 'So11111111111111111111111111111111111111112'; },
    (p) => { p.accepts[0].network = 'solana:devnet'; },
    (p) => { p.accepts[0].scheme = 'other'; },
    (p) => { p.resource.url = 'https://attacker.example/collect'; },
    (p) => { p.accepts[0].maxTimeoutSeconds = 301; },
    (p) => { p.accepts.push({ ...p.accepts[0] }); },
  ];
  for (const mutate of mutations) {
    const p = makeChallenge('/carry/digest/latest', String(ROUTES.digest.amount));
    mutate(p);
    assert.throws(() => validatePaymentChallenge(p, BASE + '/carry/digest/latest'));
  }
});

test('rejects unknown route, query string, wrong origin, and non-v2 challenge', () => {
  const p = makeChallenge('/carry/digest/latest', String(ROUTES.digest.amount));
  assert.throws(() => validatePaymentChallenge(p, BASE + '/carry/unknown'), /route/i);
  assert.throws(() => validatePaymentChallenge(p, BASE + '/carry/digest/latest?to=attacker'), /url/i);
  assert.throws(() => validatePaymentChallenge(p, 'https://attacker.example/carry/digest/latest'), /origin/i);
  assert.throws(() => validatePaymentChallenge({ ...p, x402Version: 1 }, BASE + '/carry/digest/latest'), /version/i);
});
