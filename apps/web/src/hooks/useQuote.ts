import { useState, useEffect } from 'react';
import { parseUnits } from 'viem';
import { TokenInfo, SwapQuote } from '@dex-mvp/shared';

interface UseQuoteParams {
  tokenIn: TokenInfo | null;
  tokenOut: TokenInfo | null;
  amountIn: string;
  chainId: number;
}

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

export function useQuote({ tokenIn, tokenOut, amountIn, chainId }: UseQuoteParams) {
  const [quote, setQuote] = useState<SwapQuote | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string>('');

  useEffect(() => {
    if (!tokenIn || !tokenOut || !amountIn || parseFloat(amountIn) <= 0) {
      setQuote(null);
      setError('');
      return;
    }

    const fetchQuote = async () => {
      setIsLoading(true);
      setError('');

      try {
        const amountInWei = parseUnits(amountIn, tokenIn.decimals);

        const params = new URLSearchParams({
          chainId: chainId.toString(),
          tokenIn: tokenIn.address,
          tokenOut: tokenOut.address,
          amountIn: amountInWei.toString(),
        });

        const response = await fetch(`${API_URL}/api/quote?${params}`);
        const data = await response.json();

        if (!data.success) {
          throw new Error(data.error || 'Failed to fetch quote');
        }

        setQuote(data.data);
      } catch (err: any) {
        console.error('Quote fetch error:', err);
        setError(err.message || 'Failed to get quote');
        setQuote(null);
      } finally {
        setIsLoading(false);
      }
    };

    // Debounce quote fetching
    const timer = setTimeout(fetchQuote, 500);
    return () => clearTimeout(timer);
  }, [tokenIn, tokenOut, amountIn, chainId]);

  return { quote, isLoading, error };
}

