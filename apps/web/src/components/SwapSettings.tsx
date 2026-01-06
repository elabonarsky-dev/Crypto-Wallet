import { SLIPPAGE_PRESETS } from '@dex-mvp/shared';

interface SwapSettingsProps {
  slippage: number;
  setSlippage: (slippage: number) => void;
  deadline: number;
  setDeadline: (deadline: number) => void;
  onClose: () => void;
}

export function SwapSettings({
  slippage,
  setSlippage,
  deadline,
  setDeadline,
  onClose,
}: SwapSettingsProps) {
  return (
    <div className="mb-4 p-4 bg-white/5 rounded-xl border border-white/10">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-white font-semibold">Settings</h3>
        <button onClick={onClose} className="text-white/60 hover:text-white">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      <div className="space-y-4">
        <div>
          <label className="text-white/80 text-sm mb-2 block">Slippage Tolerance</label>
          <div className="flex space-x-2">
            {SLIPPAGE_PRESETS.map((preset) => (
              <button
                key={preset}
                onClick={() => setSlippage(preset)}
                className={`px-4 py-2 rounded-lg font-medium transition ${
                  slippage === preset
                    ? 'bg-purple-600 text-white'
                    : 'bg-white/10 text-white/80 hover:bg-white/20'
                }`}
              >
                {preset}%
              </button>
            ))}
            <input
              type="number"
              name="customSlippage"
              id="custom-slippage"
              value={slippage}
              onChange={(e) => setSlippage(parseFloat(e.target.value) || 0)}
              step="0.1"
              min="0"
              max="50"
              className="flex-1 px-3 py-2 bg-white/10 border border-white/10 rounded-lg text-white outline-none focus:border-purple-500"
              placeholder="Custom"
            />
          </div>
          {slippage > 5 && (
            <p className="text-yellow-400 text-xs mt-2">⚠️ High slippage may result in unfavorable trades</p>
          )}
        </div>

        <div>
          <label className="text-white/80 text-sm mb-2 block">Transaction Deadline</label>
          <div className="flex items-center space-x-2">
            <input
              type="number"
              name="deadline"
              id="transaction-deadline"
              value={deadline}
              onChange={(e) => setDeadline(parseInt(e.target.value) || 20)}
              min="1"
              className="flex-1 px-3 py-2 bg-white/10 border border-white/10 rounded-lg text-white outline-none focus:border-purple-500"
            />
            <span className="text-white/60">minutes</span>
          </div>
        </div>
      </div>
    </div>
  );
}

