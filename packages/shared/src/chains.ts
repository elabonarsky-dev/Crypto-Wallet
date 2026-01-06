import { ChainConfig } from './types';

export const ETHEREUM_MAINNET: ChainConfig = {
  id: 1,
  name: 'Ethereum',
  rpcUrl: 'https://eth.llamarpc.com',
  explorerUrl: 'https://etherscan.io',
  nativeCurrency: {
    name: 'Ether',
    symbol: 'ETH',
    decimals: 18,
  },
  routerAddress: '0x7a250d5630B4cF539739dF2C5dAcb4c659F2488D', // Uniswap V2 Router
};

export const BASE_MAINNET: ChainConfig = {
  id: 8453,
  name: 'Base',
  rpcUrl: 'https://mainnet.base.org',
  explorerUrl: 'https://basescan.org',
  nativeCurrency: {
    name: 'Ether',
    symbol: 'ETH',
    decimals: 18,
  },
  routerAddress: '0x4752ba5dbc23f44d87826276bf6fd6b1c372ad24', // BaseSwap Router (V2 compatible)
};

export const SUPPORTED_CHAINS: ChainConfig[] = [ETHEREUM_MAINNET, BASE_MAINNET];

export const CHAIN_CONFIG_MAP: Record<number, ChainConfig> = {
  [ETHEREUM_MAINNET.id]: ETHEREUM_MAINNET,
  [BASE_MAINNET.id]: BASE_MAINNET,
};

export function getChainConfig(chainId: number): ChainConfig | undefined {
  return CHAIN_CONFIG_MAP[chainId];
}

export function isSupportedChain(chainId: number): boolean {
  return chainId in CHAIN_CONFIG_MAP;
}

