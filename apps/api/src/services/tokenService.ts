import { createPublicClient, http } from 'viem';
import { TokenRequest, TokenInfo, getChainConfig, ERC20_ABI } from '@dex-mvp/shared';
import NodeCache from 'node-cache';

const cache = new NodeCache({ stdTTL: 86400 }); // 24 hours TTL

export async function getTokenMetadata(request: TokenRequest): Promise<TokenInfo> {
  const { address, chainId } = request;

  // Check cache
  const cacheKey = `token:${chainId}:${address}`;
  const cached = cache.get<TokenInfo>(cacheKey);
  if (cached) {
    return cached;
  }

  // Get chain config
  const chainConfig = getChainConfig(chainId);
  if (!chainConfig) {
    throw new Error(`Unsupported chain: ${chainId}`);
  }

  // Get RPC URL from env or use default
  const rpcUrl = chainId === 1 
    ? (process.env.ETHEREUM_RPC_URL || chainConfig.rpcUrl)
    : (process.env.BASE_RPC_URL || chainConfig.rpcUrl);

  // Create public client
  const client = createPublicClient({
    chain: {
      id: chainConfig.id,
      name: chainConfig.name,
      network: chainConfig.name.toLowerCase(),
      nativeCurrency: chainConfig.nativeCurrency,
      rpcUrls: {
        default: { http: [rpcUrl] },
        public: { http: [rpcUrl] },
      },
    },
    transport: http(rpcUrl),
  });

  try {
    // Fetch token metadata
    const [symbol, name, decimals] = await Promise.all([
      client.readContract({
        address: address as `0x${string}`,
        abi: ERC20_ABI,
        functionName: 'symbol',
      }),
      client.readContract({
        address: address as `0x${string}`,
        abi: ERC20_ABI,
        functionName: 'name',
      }),
      client.readContract({
        address: address as `0x${string}`,
        abi: ERC20_ABI,
        functionName: 'decimals',
      }),
    ]);

    const tokenInfo: TokenInfo = {
      address: address as `0x${string}`,
      symbol,
      name,
      decimals,
      chainId,
    };

    // Cache result
    cache.set(cacheKey, tokenInfo);

    return tokenInfo;
  } catch (error) {
    console.error('Failed to fetch token metadata:', error);
    throw new Error('Failed to fetch token metadata. Invalid token address.');
  }
}

