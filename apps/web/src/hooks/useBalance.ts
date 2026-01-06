import { useAccount, useBalance as useWagmiBalance } from 'wagmi';
import { TokenInfo } from '@dex-mvp/shared';

export function useBalance(token: TokenInfo | null, chainId: number) {
  const { address } = useAccount();

  const { data: balance } = useWagmiBalance({
    address,
    chainId,
    query: {
      enabled: !!address,
    },
  });

  return { balance: balance?.value ?? null };
}

