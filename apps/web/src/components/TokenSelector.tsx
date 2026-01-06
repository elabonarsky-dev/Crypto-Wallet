import { useState } from 'react';
import { TokenInfo, getDefaultTokens } from '@dex-mvp/shared';
import { useTokenMetadata } from '../hooks/useTokenMetadata';
import { getStoredTokens, storeCustomToken } from '../utils/storage';
import { Portal } from './Portal';

interface TokenSelectorProps {
  chainId: number;
  onSelect: (token: TokenInfo) => void;
  onClose: () => void;
  excludeToken?: TokenInfo | null;
}

export function TokenSelector({ chainId, onSelect, onClose, excludeToken }: TokenSelectorProps) {
  const [search, setSearch] = useState('');
  const [customAddress, setCustomAddress] = useState('');
  const { fetchTokenMetadata, isLoading, error } = useTokenMetadata();

  const defaultTokens = getDefaultTokens(chainId);
  const customTokens = getStoredTokens(chainId);
  const allTokens = [...defaultTokens, ...customTokens];

  const filteredTokens = allTokens.filter(
    (token) => {
      // Exclude the already selected token from the other side
      if (excludeToken && token.address.toLowerCase() === excludeToken.address.toLowerCase()) {
        return false;
      }
      
      return (
        token.symbol.toLowerCase().includes(search.toLowerCase()) ||
        token.name.toLowerCase().includes(search.toLowerCase()) ||
        token.address.toLowerCase().includes(search.toLowerCase())
      );
    }
  );

  const handleImportCustomToken = async () => {
    if (!customAddress.match(/^0x[a-fA-F0-9]{40}$/)) {
      return;
    }

    try {
      const token = await fetchTokenMetadata(customAddress as `0x${string}`, chainId);
      if (token) {
        storeCustomToken(token);
        onSelect(token);
      }
    } catch (err) {
      console.error('Failed to import token:', err);
    }
  };

  return (
    <Portal>
      <div 
        className="fixed bg-black/50 backdrop-blur-sm flex items-center justify-center"
        style={{ 
          zIndex: 10000,
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          padding: '2rem'
        }}
        onClick={onClose}
      >
      <div 
        className="bg-gray-900 w-full flex flex-col border border-white/10 shadow-2xl overflow-hidden" 
        style={{ 
          maxWidth: '448px',
          maxHeight: '85vh',
          height: 'auto',
          borderRadius: '24px'
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header - Fixed at top */}
        <div className="p-4 border-b border-white/10 bg-gray-900 flex-shrink-0">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-lg font-bold text-white">Select a token</h3>
            <button
              onClick={onClose}
              className="flex items-center justify-center w-8 h-8 rounded-lg bg-red-500/20 hover:bg-red-500/40 text-red-400 hover:text-red-300 transition"
              aria-label="Close"
              title="Close"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </button>
          </div>
          <input
            type="text"
            name="tokenSearch"
            id="token-search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name or address"
            className="w-full px-3 py-2.5 bg-white/5 border border-white/10 text-white text-sm placeholder-white/40 outline-none focus:border-purple-500 transition"
            style={{ borderRadius: '12px' }}
          />
        </div>

        {/* Scrollable token list */}
        <div className="overflow-y-auto p-4 custom-scrollbar" style={{ maxHeight: '500px', minHeight: '300px' }}>
          {filteredTokens.length > 0 ? (
            <div className="space-y-2">
              {filteredTokens.map((token) => (
                <button
                  key={token.address}
                  onClick={() => onSelect(token)}
                  className="w-full flex items-center justify-between p-3 bg-white/5 hover:bg-white/10 transition"
                  style={{ borderRadius: '12px' }}
                >
                  <div className="flex items-center space-x-3">
                    {token.logoURI ? (
                      <img
                        src={token.logoURI}
                        alt={token.symbol}
                        className="w-8 h-8 rounded-full"
                        onError={(e) => {
                          e.currentTarget.style.display = 'none';
                          e.currentTarget.nextElementSibling!.style.display = 'flex';
                        }}
                      />
                    ) : null}
                    <div
                      className="w-8 h-8 bg-gradient-to-br from-blue-400 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-xs"
                      style={{ display: token.logoURI ? 'none' : 'flex' }}
                    >
                      {token.symbol.substring(0, 2)}
                    </div>
                    <div className="text-left">
                      <div className="text-white font-semibold">{token.symbol}</div>
                      <div className="text-white/60 text-sm">{token.name}</div>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          ) : search && search.match(/^0x[a-fA-F0-9]{40}$/) ? (
            <div className="text-center py-8">
              <p className="text-white/60 mb-4">Token not found. Import custom token?</p>
              <div className="bg-yellow-500/20 border border-yellow-500/50 rounded-lg p-4 mb-4">
                <p className="text-yellow-200 text-sm">
                  ⚠️ Warning: Anyone can create a token with any name. Verify the token address before importing.
                </p>
              </div>
              <button
                onClick={() => {
                  setCustomAddress(search);
                  handleImportCustomToken();
                }}
                disabled={isLoading}
                className="px-6 py-3 bg-purple-600 hover:bg-purple-700 disabled:bg-gray-700 rounded-xl text-white font-semibold transition"
              >
                {isLoading ? 'Importing...' : 'Import Token'}
              </button>
              {error && <p className="text-red-400 text-sm mt-2">{error}</p>}
            </div>
          ) : (
            <div className="text-center py-8 text-white/60">
              No tokens found
            </div>
          )}
        </div>
      </div>
    </div>
    </Portal>
  );
}

