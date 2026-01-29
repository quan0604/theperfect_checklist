import React, { useState, useMemo } from 'react';
import { CalculatorState } from '../../lib/types';
import { Calculator, AlertTriangle, CheckCircle2, Save, Loader2 } from 'lucide-react';
import { useTradeStore } from '../../stores/useTradeStore';
import { motion, AnimatePresence } from 'framer-motion';

const TradeCalculator: React.FC = () => {
  const { addTrade, loading } = useTradeStore();
  const [values, setValues] = useState<CalculatorState>({
    entry: '',
    sl: '',
    tp: '',
    balance: '6000',
    riskPercent: '1.0'
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setValues({ ...values, [e.target.name]: e.target.value });
  };

  const stats = useMemo(() => {
    const entry = parseFloat(values.entry);
    const sl = parseFloat(values.sl);
    const tp = parseFloat(values.tp);
    const balance = parseFloat(values.balance);
    const riskPct = parseFloat(values.riskPercent);

    if (isNaN(entry) || isNaN(sl) || isNaN(balance)) {
      return { rr: 0, lotSize: 0, riskAmount: 0 };
    }

    // Basic Calculation Logic
    const riskAmount = balance * (riskPct / 100);
    const riskDist = Math.abs(entry - sl);

    // Determine Pip Value based on simple heuristics (JPY vs Others)
    const isJpy = values.entry.includes('.') && values.entry.split('.')[0].length >= 3;
    const pipValue = isJpy ? 0.01 : 0.0001;

    let lotSize = 0;
    if (riskDist > 0) {
      lotSize = riskAmount / (riskDist / pipValue * 10);
    }

    let rr = 0;
    if (riskDist > 0 && !isNaN(tp)) {
      const rewardDist = Math.abs(tp - entry);
      rr = rewardDist / riskDist;
    }

    return {
      rr: parseFloat(rr.toFixed(2)),
      lotSize: parseFloat(lotSize.toFixed(2)),
      riskAmount: parseFloat(riskAmount.toFixed(2))
    };
  }, [values]);

  const isGoodRR = stats.rr >= 2.0;

  const handleSaveTrade = async () => {
    try {
      await addTrade({
        pair: 'EUR/USD', // Example: needs a pair selector
        type: parseFloat(values.tp) > parseFloat(values.entry) ? 'Buy' : 'Sell',
        entry: parseFloat(values.entry),
        exit: parseFloat(values.tp), // Logging plan as exit for now
        rr: stats.rr,
        result: 'Win', // Placeholder for journal entry
        pnl: stats.riskAmount * stats.rr // Projected Win
      });
      alert('Trade Saved to Journal!');
    } catch (e) {
      alert('Failed to save trade');
    }
  };

  return (
    <div className="h-full rounded-[2rem] border border-cosmic-border bg-cosmic-card backdrop-blur-xl p-8 flex flex-col shadow-2xl relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-violet-900/10 to-transparent pointer-events-none"></div>

      <div className="flex items-center justify-between mb-8">
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <Calculator className="w-5 h-5 text-violet-400" />
          Quick Calc
        </h2>
        <div className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-gray-400">
          BAL: ${values.balance}
        </div>
      </div>

      <div className="flex-1 space-y-6">
        {/* Input Group */}
        <div className="space-y-4">
          <div className="group">
            <label className="text-xs text-gray-500 uppercase font-bold tracking-wider mb-1 block">Entry Price</label>
            <input
              type="number"
              name="entry"
              value={values.entry}
              onChange={handleChange}
              placeholder="0.0000"
              className="w-full bg-transparent border-b border-gray-700 text-lg font-mono text-white py-2 focus:outline-none focus:border-violet-500 transition-colors placeholder-gray-700"
            />
          </div>
          <div className="flex gap-4">
            <div className="group flex-1">
              <label className="text-xs text-rose-500/80 uppercase font-bold tracking-wider mb-1 block">Stop Loss</label>
              <input
                type="number"
                name="sl"
                value={values.sl}
                onChange={handleChange}
                placeholder="0.0000"
                className="w-full bg-transparent border-b border-gray-700 text-lg font-mono text-rose-300 py-2 focus:outline-none focus:border-rose-500 transition-colors placeholder-gray-700"
              />
            </div>
            <div className="group flex-1">
              <label className="text-xs text-emerald-500/80 uppercase font-bold tracking-wider mb-1 block">Take Profit</label>
              <input
                type="number"
                name="tp"
                value={values.tp}
                onChange={handleChange}
                placeholder="0.0000"
                className="w-full bg-transparent border-b border-gray-700 text-lg font-mono text-emerald-300 py-2 focus:outline-none focus:border-emerald-500 transition-colors placeholder-gray-700"
              />
            </div>
          </div>
        </div>

        {/* Results Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={isGoodRR ? 'good' : 'bad'}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className={`mt-auto p-6 rounded-2xl border transition-all duration-500 relative overflow-hidden ${isGoodRR ? 'bg-violet-900/20 border-violet-500/30' : 'bg-red-900/10 border-red-500/20'}`}
          >
            {/* Dynamic Glow */}
            <motion.div
              animate={{ opacity: [0.5, 0.8, 0.5] }}
              transition={{ duration: 3, repeat: Infinity }}
              className={`absolute -top-10 -right-10 w-32 h-32 rounded-full blur-[50px] transition-colors duration-500 ${isGoodRR ? 'bg-violet-600/30' : 'bg-red-600/20'}`}
            />

            <div className="relative z-10 flex flex-col gap-4">
              <div className="flex justify-between items-end">
                <div>
                  <span className="text-gray-400 text-xs font-mono uppercase">Reward : Risk</span>
                  <div className={`text-4xl font-mono font-bold mt-1 ${isGoodRR ? 'text-violet-300 drop-shadow-[0_0_10px_rgba(167,139,250,0.5)]' : 'text-red-400'}`}>
                    {stats.rr}R
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-gray-400 text-xs font-mono uppercase">Position Size</span>
                  <div className="text-2xl font-mono font-bold text-white mt-1">
                    {stats.lotSize} <span className="text-sm font-normal text-gray-500">Lots</span>
                  </div>
                </div>
              </div>

              <div className="h-px w-full bg-white/10"></div>

              <div className="flex items-center gap-2">
                {isGoodRR ? (
                  <>
                    <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                    <span className="text-emerald-400 text-sm font-medium">Trade Approved</span>
                  </>
                ) : (
                  <>
                    <AlertTriangle className="w-5 h-5 text-red-400" />
                    <span className="text-red-400 text-sm font-medium">Risk Imbalanced</span>
                  </>
                )}

                {/* Save Button */}
                <button
                  onClick={handleSaveTrade}
                  disabled={loading || !isGoodRR}
                  className="ml-auto flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-violet-600 disabled:opacity-50 transition-all text-xs font-medium text-white"
                >
                  {loading ? <Loader2 className="w-3 h-3 animate-spin" /> : <Save className="w-3 h-3" />}
                  Save
                </button>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};

export default TradeCalculator;