export interface ChainConfig {
  id: number;
  name: string;
  rpcUrl: string;
  explorerUrl: string;
  nativeCurrency: {
    name: string;
    symbol: string;
    decimals: number;
  };
  routerAddress: `0x${string}`;
}

export interface TokenInfo {
  address: `0x${string}`;
  symbol: string;
  name: string;
  decimals: number;
  chainId: number;
  logoURI?: string;
  isNative?: boolean;
}

export interface SwapQuote {
  amountOut: string;
  path: `0x${string}`[];
  priceImpact: number;
  minReceived: string;
  blockNumber: bigint | string;
  estimatedGas?: string;
}

export interface SwapTransaction {
  id: string;
  timestamp: number;
  chainId: number;
  tokenIn: TokenInfo;
  tokenOut: TokenInfo;
  amountIn: string;
  amountOut: string;
  txHash: string;
  status: 'pending' | 'success' | 'failed';
}

export interface TokenBalance {
  token: TokenInfo;
  balance: bigint;
  formattedBalance: string;
}

export interface AllowanceInfo {
  token: TokenInfo;
  spender: `0x${string}`;
  allowance: bigint;
  needsApproval: boolean;
}

