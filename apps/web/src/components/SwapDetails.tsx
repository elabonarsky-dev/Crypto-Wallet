import { TokenInfo, SwapQuote, HIGH_PRICE_IMPACT_THRESHOLD } from '@dex-mvp/shared';
import { formatUnits } from 'viem';

interface SwapDetailsProps {
  tokenIn: TokenInfo;
  tokenOut: TokenInfo;
  quote: SwapQuote;
  slippage: number;
}

export function SwapDetails({ tokenIn, tokenOut, quote, slippage }: SwapDetailsProps) {
  const amountOutFormatted = formatUnits(BigInt(quote.amountOut), tokenOut.decimals);
  const minReceivedAmount = BigInt(quote.amountOut) * BigInt(10000 - Math.floor(slippage * 100)) / BigInt(10000);
  const minReceivedFormatted = formatUnits(minReceivedAmount, tokenOut.decimals);

  const highPriceImpact = quote.priceImpact > HIGH_PRICE_IMPACT_THRESHOLD;

  return (
    <div className="mt-4 p-4 bg-white/5 rounded-xl space-y-2 text-sm">
      <div className="flex justify-between items-center text-white/80">
        <span>Expected Output</span>
        <span className="font-semibold text-white">
          {parseFloat(amountOutFormatted).toFixed(6)} {tokenOut.symbol}
        </span>
      </div>
      <div className="flex justify-between items-center text-white/80">
        <span>Minimum Received</span>
        <span className="font-semibold text-white">
          {parseFloat(minReceivedFormatted).toFixed(6)} {tokenOut.symbol}
        </span>
      </div>
      {quote.priceImpact > 0 && (
        <div className="flex justify-between items-center">
          <span className="text-white/80">Price Impact</span>
          <span className={`font-semibold ${highPriceImpact ? 'text-red-400' : 'text-white'}`}>
            {quote.priceImpact.toFixed(2)}%
            {highPriceImpact && ' ⚠️'}
          </span>
        </div>
      )}
      <div className="flex justify-between items-center text-white/80">
        <span>Route</span>
        <span className="font-mono text-xs text-white">
          {tokenIn.symbol} → {tokenOut.symbol}
        </span>
      </div>
    </div>
  );
}

