import { getTransactionHistory } from '../utils/storage';
import { getChainConfig } from '@dex-mvp/shared';
import { formatUnits } from 'viem';

interface TransactionHistoryProps {
  onClose: () => void;
}

export function TransactionHistory({ onClose }: TransactionHistoryProps) {
  const transactions = getTransactionHistory();

  return (
    <div className="mb-4 p-4 bg-white/5 rounded-xl border border-white/10 max-h-96 overflow-y-auto">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-white font-semibold">Recent Transactions</h3>
        <button onClick={onClose} className="text-white/60 hover:text-white">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      {transactions.length === 0 ? (
        <p className="text-white/60 text-center py-4">No transactions yet</p>
      ) : (
        <div className="space-y-3">
          {transactions.map((tx) => {
            const chain = getChainConfig(tx.chainId);
            const amountIn = formatUnits(BigInt(tx.amountIn), tx.tokenIn.decimals);
            const amountOut = formatUnits(BigInt(tx.amountOut), tx.tokenOut.decimals);

            return (
              <div
                key={tx.id}
                className="p-3 bg-white/5 rounded-lg border border-white/10"
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center space-x-2">
                    <span
                      className={`w-2 h-2 rounded-full ${
                        tx.status === 'success'
                          ? 'bg-green-500'
                          : tx.status === 'failed'
                          ? 'bg-red-500'
                          : 'bg-yellow-500'
                      }`}
                    ></span>
                    <span className="text-white font-medium">
                      {tx.tokenIn.symbol} → {tx.tokenOut.symbol}
                    </span>
                  </div>
                  <span className="text-white/60 text-xs">
                    {new Date(tx.timestamp).toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-white/80">
                    {parseFloat(amountIn).toFixed(4)} {tx.tokenIn.symbol}
                  </span>
                  <span className="text-white/80">
                    {parseFloat(amountOut).toFixed(4)} {tx.tokenOut.symbol}
                  </span>
                </div>
                {chain && (
                  <a
                    href={`${chain.explorerUrl}/tx/${tx.txHash}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-purple-400 hover:text-purple-300 text-xs mt-2 inline-block"
                  >
                    View on Explorer →
                  </a>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

