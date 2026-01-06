// Slippage presets in percentage
export const SLIPPAGE_PRESETS = [0.1, 0.5, 1.0];

export const DEFAULT_SLIPPAGE = 0.5;

export const DEFAULT_DEADLINE_MINUTES = 20;

// Price impact warning threshold
export const HIGH_PRICE_IMPACT_THRESHOLD = 5; // 5%

// Token denylist (scam/suspicious tokens)
export const TOKEN_DENYLIST: `0x${string}`[] = [
  // Add known scam token addresses here
];

// Cache durations
export const QUOTE_CACHE_DURATION_MS = 10000; // 10 seconds
export const TOKEN_METADATA_CACHE_DURATION_MS = 86400000; // 24 hours

// Gas buffer for estimates
export const GAS_BUFFER_MULTIPLIER = 1.2;

// Minimum ETH balance for gas (0.005 ETH)
export const MIN_GAS_BALANCE = BigInt('5000000000000000');

