export const BASE = 'https://api.defi402.xyz';
export const ROUTES = Object.freeze({
  tokenPrice: Object.freeze({ path: '/v1/price/token', method: 'GET', price: 0.002, amount: '2000' }),
  webMarkdown: Object.freeze({ path: '/v1/web/markdown', method: 'GET', price: 0.005, amount: '5000' }),
  tokenRisk: Object.freeze({ path: '/v1/token/risk', method: 'GET', price: 0.01, amount: '10000' }),
  hyperliquidScreener: Object.freeze({ path: '/v1/crypto/hyperliquid/screener', method: 'GET', price: 0.01, amount: '10000' }),
  digest: Object.freeze({ path: '/carry/digest/latest', method: 'GET', price: 0.01, amount: '10000' }),
  pretradeGate: Object.freeze({ path: '/defi/pretrade-gate', method: 'GET', price: 0.01, amount: '10000' }),
  baseLendingRisk: Object.freeze({ path: '/defi/base-lending/risk', method: 'GET', price: 0.01, amount: '10000' }),
  diagnose: Object.freeze({ path: '/x402/diagnose', method: 'GET', price: 0.01, amount: '10000' }),
  verdicts: Object.freeze({ path: '/carry/verdicts', method: 'GET', price: 0.01, amount: '10000' }),
  jupiterLendHeat: Object.freeze({ path: '/defi/jupiter-lend/heat', method: 'GET', price: 0.01, amount: '10000' }),
  mcpAudit: Object.freeze({ path: '/v1/mcp/audit', method: 'GET', price: 0.02, amount: '20000' }),
  hubBrief: Object.freeze({ path: '/x402/hub/brief', method: 'GET', price: 0.02, amount: '20000' }),
  providers: Object.freeze({ path: '/x402/providers', method: 'GET', price: 0.02, amount: '20000' }),
  anomalies: Object.freeze({ path: '/carry/anomalies', method: 'GET', price: 0.02, amount: '20000' }),
  baseLendingMarkets: Object.freeze({ path: '/defi/base-lending/markets', method: 'GET', price: 0.02, amount: '20000' }),
  jupiterLendVaults: Object.freeze({ path: '/defi/jupiter-lend/vaults', method: 'GET', price: 0.02, amount: '20000' }),
  opportunities: Object.freeze({ path: '/carry/opportunities', method: 'GET', price: 0.03, amount: '30000' }),
  alphaBundle: Object.freeze({ path: '/intel/alpha-bundle', method: 'GET', price: 0.03, amount: '30000' }),
  stressAudit: Object.freeze({ path: '/defi/portfolio-stress-audit', method: 'POST', price: 0.35, amount: '350000' }),
  fullStackAudit: Object.freeze({ path: '/x402/full-stack-audit', method: 'POST', price: 0.49, amount: '490000' }),
  scaffold: Object.freeze({ path: '/x402/scaffold', method: 'POST', price: 0.49, amount: '490000' }),
  institutionalDossier: Object.freeze({ path: '/defi/institutional-dossier', method: 'POST', price: 0.85, amount: '850000' }),
});

const NETWORK = 'solana:5eykt4UsFv8P8NJdTREpY1vzqKqZKvdp';
const BASE_NETWORK = 'eip155:8453';
const USDC_MINT = 'EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v';
const BASE_USDC = '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913';
const PAY_TO = process.env.CARRY_PAY_TO || 'GFJi5pZX5TDsSh8bZM2wo4WaCYabzZw16G17VqiSNGnh';
const EVM_PAY_TO = process.env.CARRY_EVM_PAY_TO || '0x66999517c519eDE00e6092ec066D1D8194023f22';
const MAX_CHALLENGE_TIMEOUT_SECONDS = 300;

export function validatePaymentChallenge(challenge, requestUrl) {
  let url;
  try { url = new URL(requestUrl); } catch { throw new Error('invalid payment URL'); }
  if (url.protocol !== 'https:' || url.origin !== new URL(BASE).origin) {
    throw new Error('payment challenge origin mismatch');
  }
  if (url.username || url.password || url.search || url.hash) {
    throw new Error('payment request URL contains disallowed components');
  }

  const route = Object.values(ROUTES).find((entry) => entry.path === url.pathname);
  if (!route) throw new Error('unpriced payment route');
  if (challenge?.x402Version !== 2) throw new Error('unsupported payment challenge version');
  if (challenge.resource?.url !== url.href) throw new Error('payment challenge resource URL mismatch');
  if (!Array.isArray(challenge.accepts) || challenge.accepts.length < 1 || challenge.accepts.length > 2) {
    throw new Error('payment challenge must contain 1 or 2 accepted payments');
  }

  const allowedByNetwork = new Map([
    [NETWORK, { asset: USDC_MINT, payTo: PAY_TO }],
    [BASE_NETWORK, { asset: BASE_USDC, payTo: EVM_PAY_TO }],
  ]);
  const seenNetworks = new Set();
  let solanaOffer = null;

  for (const accepted of challenge.accepts) {
    if (!accepted || typeof accepted !== 'object') throw new Error('invalid accepted payment');
    if (accepted.scheme !== 'exact') throw new Error('payment scheme mismatch');
    const policy = allowedByNetwork.get(accepted.network);
    if (!policy) throw new Error('payment network mismatch');
    if (seenNetworks.has(accepted.network)) throw new Error('duplicate payment network');
    if (accepted.asset !== policy.asset) throw new Error('payment asset mismatch');
    if (accepted.payTo !== policy.payTo) throw new Error('payment recipient mismatch');
    if (accepted.amount !== route.amount) throw new Error('payment amount mismatch');
    if (!Number.isInteger(accepted.maxTimeoutSeconds) || accepted.maxTimeoutSeconds < 1 || accepted.maxTimeoutSeconds > MAX_CHALLENGE_TIMEOUT_SECONDS) {
      throw new Error('payment challenge timeout outside policy');
    }
    seenNetworks.add(accepted.network);
    if (accepted.network === NETWORK) solanaOffer = accepted;
  }

  if (!solanaOffer) throw new Error('payment challenge missing Solana mainnet offer');
  return solanaOffer;
}
