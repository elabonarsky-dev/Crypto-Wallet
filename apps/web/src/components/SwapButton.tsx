interface SwapButtonProps {
  needsApproval: boolean;
  isApproving: boolean;
  isSwapping: boolean;
  onApprove: () => void;
  onSwap: () => void;
  disabled: boolean;
}

export function SwapButton({
  needsApproval,
  isApproving,
  isSwapping,
  onApprove,
  onSwap,
  disabled,
}: SwapButtonProps) {
  if (needsApproval) {
    return (
      <button
        onClick={onApprove}
        disabled={isApproving || disabled}
        className="w-full mt-4 py-4 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-700 disabled:cursor-not-allowed rounded-xl text-white font-bold text-lg transition"
      >
        {isApproving ? 'Approving...' : 'Approve Token'}
      </button>
    );
  }

  return (
    <button
      onClick={onSwap}
      disabled={isSwapping || disabled}
      className="w-full mt-4 py-4 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 disabled:from-gray-700 disabled:to-gray-700 disabled:cursor-not-allowed rounded-xl text-white font-bold text-lg transition shadow-lg"
    >
      {isSwapping ? 'Swapping...' : disabled ? 'Enter an amount' : 'Swap'}
    </button>
  );
}

