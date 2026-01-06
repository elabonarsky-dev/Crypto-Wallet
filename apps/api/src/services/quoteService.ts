import { createPublicClient, http, formatUnits } from 'viem';
import { QuoteRequest, SwapQuote, getChainConfig, UNISWAP_V2_ROUTER_ABI } from '@dex-mvp/shared';
import NodeCache from 'node-cache';

const cache = new NodeCache({ stdTTL: 10 }); // 10 seconds TTL

export async function getQuote(request: QuoteRequest): Promise<SwapQuote> {
  const { chainId, tokenIn, tokenOut, amountIn } = request;

  // Check cache
  const cacheKey = `quote:${chainId}:${tokenIn}:${tokenOut}:${amountIn}`;
  const cached = cache.get<SwapQuote>(cacheKey);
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

  // Build path
  const path: `0x${string}`[] = [tokenIn as `0x${string}`, tokenOut as `0x${string}`];

  try {
    // Call router.getAmountsOut
    const amounts = await client.readContract({
      address: chainConfig.routerAddress,
      abi: UNISWAP_V2_ROUTER_ABI,
      functionName: 'getAmountsOut',
      args: [BigInt(amountIn), path],
    });

    const amountOut = amounts[amounts.length - 1];
    const blockNumber = await client.getBlockNumber();

    // Calculate price impact (simplified)
    // For a proper calculation, we'd need reserve data from the pair
    const priceImpact = 0; // Placeholder - real implementation needs pair reserves

    const quote: SwapQuote = {
      amountOut: amountOut.toString(),
      path,
      priceImpact,
      minReceived: amountOut.toString(), // Will be calculated with slippage on frontend
      blockNumber,
    };

    // Cache result
    cache.set(cacheKey, quote);

    return quote;
  } catch (error) {
    console.error('Failed to get quote from router:', error);
    throw new Error('Failed to get swap quote. The pair may not exist or have insufficient liquidity.');
  }
}

