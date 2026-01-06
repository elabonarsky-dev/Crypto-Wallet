import { useAccount, useReadContract } from 'wagmi';
import { TokenInfo, ERC20_ABI } from '@dex-mvp/shared';

export function useAllowance(
  token: TokenInfo | null,
  spender: `0x${string}` | undefined,
  chainId: number
) {
  const { address } = useAccount();

  const { data: allowance, refetch } = useReadContract({
    address: token?.address,
    abi: ERC20_ABI,
    functionName: 'allowance',
    args: address && spender ? [address, spender] : undefined,
    chainId,
    query: {
      enabled: !!address && !!token && !token.isNative && !!spender,
    },
  });

  return { allowance: allowance ?? null, refetch };
}

