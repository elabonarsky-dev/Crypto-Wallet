export function parseWalletError(error: any): string {
  const errorMessage = error?.message || error?.toString() || 'Transaction failed';

  // User rejected transaction
  if (
    errorMessage.includes('User rejected') ||
    errorMessage.includes('User denied') ||
    errorMessage.includes('user rejected') ||
    errorMessage.includes('rejected the request')
  ) {
    return 'Transaction cancelled by user';
  }

  // Insufficient funds
  if (
    errorMessage.includes('insufficient funds') ||
    errorMessage.includes('insufficient balance') ||
    errorMessage.includes('exceeds balance')
  ) {
    return 'Insufficient funds for this transaction';
  }

  // Gas related errors
  if (errorMessage.includes('gas required exceeds allowance')) {
    return 'Transaction would fail. Insufficient gas or liquidity.';
  }

  if (errorMessage.includes('gas too low')) {
    return 'Gas price too low. Please increase gas price.';
  }

  // Network errors
  if (errorMessage.includes('network') || errorMessage.includes('Network')) {
    return 'Network error. Please check your connection and try again.';
  }

  // Contract errors
  if (errorMessage.includes('execution reverted')) {
    return 'Transaction would fail. Check token approval and liquidity.';
  }

  // Slippage errors
  if (
    errorMessage.includes('INSUFFICIENT_OUTPUT_AMOUNT') ||
    errorMessage.includes('slippage')
  ) {
    return 'Price changed too much. Increase slippage tolerance and try again.';
  }

  // Deadline errors
  if (errorMessage.includes('EXPIRED') || errorMessage.includes('deadline')) {
    return 'Transaction expired. Please try again.';
  }

  // Default: Show a cleaned up version
  if (errorMessage.length > 100) {
    return 'Transaction failed. Please try again or contact support.';
  }

  return errorMessage;
}

