import { TokenInfo, SwapTransaction } from '@dex-mvp/shared';

const CUSTOM_TOKENS_KEY = 'dex_custom_tokens';
const TRANSACTION_HISTORY_KEY = 'dex_transaction_history';

// Token storage
export function getStoredTokens(chainId: number): TokenInfo[] {
  try {
    const stored = localStorage.getItem(CUSTOM_TOKENS_KEY);
    if (!stored) return [];

    const allTokens: TokenInfo[] = JSON.parse(stored);
    return allTokens.filter((token) => token.chainId === chainId);
  } catch {
    return [];
  }
}

export function storeCustomToken(token: TokenInfo): void {
  try {
    const stored = localStorage.getItem(CUSTOM_TOKENS_KEY);
    const allTokens: TokenInfo[] = stored ? JSON.parse(stored) : [];

    // Check if token already exists
    const exists = allTokens.some(
      (t) => t.address.toLowerCase() === token.address.toLowerCase() && t.chainId === token.chainId
    );

    if (!exists) {
      allTokens.push(token);
      localStorage.setItem(CUSTOM_TOKENS_KEY, JSON.stringify(allTokens));
    }
  } catch (err) {
    console.error('Failed to store custom token:', err);
  }
}

// Transaction history
export function getTransactionHistory(): SwapTransaction[] {
  try {
    const stored = localStorage.getItem(TRANSACTION_HISTORY_KEY);
    if (!stored) return [];

    const transactions: SwapTransaction[] = JSON.parse(stored);
    return transactions.sort((a, b) => b.timestamp - a.timestamp);
  } catch {
    return [];
  }
}

export function storeTransaction(transaction: SwapTransaction): void {
  try {
    const stored = localStorage.getItem(TRANSACTION_HISTORY_KEY);
    const transactions: SwapTransaction[] = stored ? JSON.parse(stored) : [];

    // Update or add transaction
    const index = transactions.findIndex((tx) => tx.id === transaction.id);
    if (index >= 0) {
      transactions[index] = transaction;
    } else {
      transactions.push(transaction);
    }

    // Keep only last 50 transactions
    const limited = transactions.slice(-50);
    localStorage.setItem(TRANSACTION_HISTORY_KEY, JSON.stringify(limited));
  } catch (err) {
    console.error('Failed to store transaction:', err);
  }
}

