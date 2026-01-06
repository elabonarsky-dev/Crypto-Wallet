import { useState } from 'react';
import { TokenInfo } from '@dex-mvp/shared';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

export function useTokenMetadata() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string>('');

  const fetchTokenMetadata = async (
    address: `0x${string}`,
    chainId: number
  ): Promise<TokenInfo | null> => {
    setIsLoading(true);
    setError('');

    try {
      const response = await fetch(`${API_URL}/api/token/${address}?chainId=${chainId}`);
      const data = await response.json();

      if (!data.success) {
        throw new Error(data.error || 'Failed to fetch token metadata');
      }

      return data.data;
    } catch (err: any) {
      console.error('Token metadata fetch error:', err);
      setError(err.message || 'Failed to fetch token metadata');
      return null;
    } finally {
      setIsLoading(false);
    }
  };

  return { fetchTokenMetadata, isLoading, error };
}

