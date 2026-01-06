import { useState } from 'react';
import { TokenInfo } from '@dex-mvp/shared';
import { formatUnits } from 'viem';
import { TokenSelector } from './TokenSelector';
import { useTokenBalance } from '../hooks/useTokenBalance';

interface TokenInputProps {
  label: string;
  token: TokenInfo | null;
  amount: string;
  onAmountChange: (amount: string) => void;
  onTokenSelect: (token: TokenInfo) => void;
  chainId: number;
  readOnly?: boolean;
  isLoading?: boolean;
  excludeToken?: TokenInfo | null;
}

export function TokenInput({
  label,
  token,
  amount,
  onAmountChange,
  onTokenSelect,
  chainId,
  readOnly = false,
  isLoading = false,
  excludeToken,
}: TokenInputProps) {
  const [showSelector, setShowSelector] = useState(false);
  const { balance } = useTokenBalance(token, chainId);

  const handleMaxClick = () => {
    if (balance && token) {
      const formatted = formatUnits(balance, token.decimals);
      onAmountChange(formatted);
    }
  };

  const displayAmount = isLoading ? '...' : amount;
  const formattedBalance = balance && token ? formatUnits(balance, token.decimals) : '0';

  return (
    <>
      <div className="bg-white/5 rounded-xl p-4 border border-white/10">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm text-white/60">{label}</span>
          {token && balance !== null && (
            <span className="text-sm text-white/60">
              Balance: {parseFloat(formattedBalance).toFixed(4)}
            </span>
          )}
        </div>
        <div className="flex items-center gap-2">
          <input
            type="text"
            name="tokenAmount"
            id={`token-amount-${label}`}
            value={displayAmount}
            onChange={(e) => {
              const value = e.target.value;
              if (value === '' || /^\d*\.?\d*$/.test(value)) {
                onAmountChange(value);
              }
            }}
            placeholder="0.0"
            className="flex-1 min-w-0 bg-transparent text-2xl sm:text-3xl text-white font-semibold outline-none"
            readOnly={readOnly}
            disabled={isLoading}
          />
          <div className="flex items-center gap-2 flex-shrink-0">
            {!readOnly && token && balance !== null && (
              <button
                onClick={handleMaxClick}
                className="px-2 py-1 bg-purple-500/30 hover:bg-purple-500/50 rounded-md text-xs text-white font-medium transition whitespace-nowrap"
              >
                MAX
              </button>
            )}
            <button
              onClick={() => setShowSelector(true)}
              className="flex items-center gap-1.5 bg-white/10 hover:bg-white/20 rounded-xl px-3 py-2 transition whitespace-nowrap"
            >
              {token ? (
                <>
                  {token.logoURI ? (
                    <img
                      src={token.logoURI}
                      alt={token.symbol}
                      className="w-5 h-5 rounded-full"
                      onError={(e) => {
                        e.currentTarget.style.display = 'none';
                      }}
                    />
                  ) : (
                    <div className="w-5 h-5 bg-gradient-to-br from-blue-400 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-xs">
                      {token.symbol.substring(0, 1)}
                    </div>
                  )}
                  <span className="text-white font-semibold text-sm">{token.symbol}</span>
                  <svg className="w-4 h-4 text-white flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </>
              ) : (
                <>
                  <span className="text-white font-semibold text-sm">Select</span>
                  <svg className="w-4 h-4 text-white flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {showSelector && (
        <TokenSelector
          chainId={chainId}
          onSelect={(selectedToken) => {
            onTokenSelect(selectedToken);
            setShowSelector(false);
          }}
          onClose={() => setShowSelector(false)}
          excludeToken={excludeToken}
        />
      )}
    </>
  );
}

