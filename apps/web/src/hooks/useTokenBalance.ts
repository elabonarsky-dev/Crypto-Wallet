import { useAccount, useBalance as useWagmiBalance, useReadContract } from 'wagmi';
import { TokenInfo, ERC20_ABI } from '@dex-mvp/shared';

export function useTokenBalance(token: TokenInfo | null, chainId: number) {
  const { address } = useAccount();

  // Native balance
  const { data: nativeBalance } = useWagmiBalance({
    address,
    chainId,
    query: {
      enabled: !!address && !!token?.isNative,
    },
  });

  // ERC20 balance
  const { data: erc20Balance } = useReadContract({
    address: token?.address,
    abi: ERC20_ABI,
    functionName: 'balanceOf',
    args: address ? [address] : undefined,
    chainId,
    query: {
      enabled: !!address && !!token && !token.isNative,
    },
  });

  const balance = token?.isNative ? nativeBalance?.value : erc20Balance;

  return { balance: balance ?? null };
}

