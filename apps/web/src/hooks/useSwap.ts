import { useState, useEffect } from 'react';
import { useAccount, useChainId, useWriteContract, useWaitForTransactionReceipt } from 'wagmi';
import { parseUnits } from 'viem';
import {
  TokenInfo,
  SwapQuote,
  getChainConfig,
  UNISWAP_V2_ROUTER_ABI,
  ERC20_ABI,
  getWETHAddress,
  MIN_GAS_BALANCE,
  TOKEN_DENYLIST,
} from '@dex-mvp/shared';
import { useQuote } from './useQuote';
import { useAllowance } from './useAllowance';
import { useBalance } from './useBalance';
import { storeTransaction } from '../utils/storage';
import { parseWalletError } from '../utils/errorParser';

interface UseSwapParams {
  tokenIn: TokenInfo | null;
  tokenOut: TokenInfo | null;
  amountIn: string;
  slippage: number;
  deadline: number;
}

export function useSwap({ tokenIn, tokenOut, amountIn, slippage, deadline }: UseSwapParams) {
  const { address } = useAccount();
  const chainId = useChainId();
  const { writeContractAsync } = useWriteContract();

  const [error, setError] = useState<string>('');
  const [approvalTxHash, setApprovalTxHash] = useState<`0x${string}` | null>(null);
  const [swapTxHash, setSwapTxHash] = useState<`0x${string}` | null>(null);

  const { quote, isLoading: isLoadingQuote, error: quoteError } = useQuote({
    tokenIn,
    tokenOut,
    amountIn,
    chainId,
  });

  const chainConfig = getChainConfig(chainId);
  const { allowance, refetch: refetchAllowance } = useAllowance(
    tokenIn,
    chainConfig?.routerAddress,
    chainId
  );
  const { balance: nativeBalance } = useBalance(null, chainId);

  const { isLoading: isApprovalConfirming } = useWaitForTransactionReceipt({
    hash: approvalTxHash || undefined,
  });

  const { isLoading: isSwapConfirming, isSuccess: isSwapSuccess } = useWaitForTransactionReceipt({
    hash: swapTxHash || undefined,
  });

  // Check if approval is needed
  const amountInBigInt = amountIn && tokenIn ? parseUnits(amountIn, tokenIn.decimals) : BigInt(0);
  const needsApproval = tokenIn && !tokenIn.isNative && allowance !== null && allowance < amountInBigInt;

  // Validate swap
  useEffect(() => {
    setError('');

    if (!tokenIn || !tokenOut || !amountIn) return;

    // Check for denylist
    if (TOKEN_DENYLIST.includes(tokenIn.address) || TOKEN_DENYLIST.includes(tokenOut.address)) {
      setError('One or more tokens are blacklisted');
      return;
    }

    // Check for duplicate tokens
    if (tokenIn.address.toLowerCase() === tokenOut.address.toLowerCase()) {
      setError('Cannot swap the same token');
      return;
    }

    // Check sufficient balance
    if (nativeBalance !== null && nativeBalance < MIN_GAS_BALANCE) {
      setError('Insufficient balance for gas');
      return;
    }

    // Quote error
    if (quoteError) {
      setError(quoteError);
      return;
    }
  }, [tokenIn, tokenOut, amountIn, nativeBalance, quoteError]);

  const approve = async () => {
    if (!tokenIn || !chainConfig || !address) return;

    try {
      setError('');
      const hash = await writeContractAsync({
        address: tokenIn.address,
        abi: ERC20_ABI,
        functionName: 'approve',
        args: [chainConfig.routerAddress, amountInBigInt],
      });

      setApprovalTxHash(hash);

      // Wait for approval and refetch allowance
      setTimeout(() => {
        refetchAllowance();
      }, 2000);
    } catch (err: any) {
      console.error('Approval error:', err);
      setError(parseWalletError(err));
    }
  };

  const swap = async () => {
    if (!tokenIn || !tokenOut || !quote || !chainConfig || !address) return;

    try {
      setError('');

      const minAmountOut = (BigInt(quote.amountOut) * BigInt(10000 - Math.floor(slippage * 100))) / BigInt(10000);
      const deadlineTimestamp = Math.floor(Date.now() / 1000) + deadline * 60;

      const path: `0x${string}`[] = quote.path;
      const wethAddress = getWETHAddress(chainId);

      let hash: `0x${string}`;

      // Native ETH to Token
      if (tokenIn.isNative && wethAddress) {
        path[0] = wethAddress;
        hash = await writeContractAsync({
          address: chainConfig.routerAddress,
          abi: UNISWAP_V2_ROUTER_ABI,
          functionName: 'swapExactETHForTokens',
          args: [minAmountOut, path, address, BigInt(deadlineTimestamp)],
          value: amountInBigInt,
        });
      }
      // Token to Native ETH
      else if (tokenOut.isNative && wethAddress) {
        path[path.length - 1] = wethAddress;
        hash = await writeContractAsync({
          address: chainConfig.routerAddress,
          abi: UNISWAP_V2_ROUTER_ABI,
          functionName: 'swapExactTokensForETH',
          args: [amountInBigInt, minAmountOut, path, address, BigInt(deadlineTimestamp)],
        });
      }
      // Token to Token
      else {
        hash = await writeContractAsync({
          address: chainConfig.routerAddress,
          abi: UNISWAP_V2_ROUTER_ABI,
          functionName: 'swapExactTokensForTokens',
          args: [amountInBigInt, minAmountOut, path, address, BigInt(deadlineTimestamp)],
        });
      }

      setSwapTxHash(hash);

      // Store transaction
      storeTransaction({
        id: hash,
        timestamp: Date.now(),
        chainId,
        tokenIn,
        tokenOut,
        amountIn: amountInBigInt.toString(),
        amountOut: quote.amountOut,
        txHash: hash,
        status: 'pending',
      });
    } catch (err: any) {
      console.error('Swap error:', err);
      setError(parseWalletError(err));
    }
  };

  // Update transaction status when confirmed
  useEffect(() => {
    if (isSwapSuccess && swapTxHash) {
      storeTransaction({
        id: swapTxHash,
        timestamp: Date.now(),
        chainId,
        tokenIn: tokenIn!,
        tokenOut: tokenOut!,
        amountIn: amountInBigInt.toString(),
        amountOut: quote?.amountOut || '0',
        txHash: swapTxHash,
        status: 'success',
      });
    }
  }, [isSwapSuccess, swapTxHash]);

  return {
    quote,
    isLoadingQuote,
    needsApproval,
    isApproving: isApprovalConfirming,
    isSwapping: isSwapConfirming,
    approve,
    swap,
    error,
    setError,
  };
}

