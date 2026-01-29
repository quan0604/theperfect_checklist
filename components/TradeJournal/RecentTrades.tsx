import React, { useEffect } from 'react';
import { useTradeStore } from '../../stores/useTradeStore';
import { ArrowUpRight, ArrowDownRight, MoreHorizontal, Loader2 } from 'lucide-react';

const RecentTrades: React.FC = () => {
  const { trades, loading, fetchTrades } = useTradeStore();

  useEffect(() => {
    fetchTrades();
  }, [fetchTrades]);

  return (
    <div className="w-full rounded-[2rem] border border-cosmic-border bg-cosmic-card backdrop-blur-xl p-6 shadow-xl">
      <div className="flex items-center justify-between mb-6 px-2">
        <h3 className="text-lg font-bold text-white">Recent Activity</h3>
        <button className="text-xs text-violet-400 hover:text-violet-300 font-medium">View All Transactions</button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="text-xs text-gray-500 uppercase border-b border-white/5">
              <th className="py-4 px-4 font-medium">Symbol</th>
              <th className="py-4 px-4 font-medium">Time</th>
              <th className="py-4 px-4 font-medium">Type</th>
              <th className="py-4 px-4 font-medium">Entry / Exit</th>
              <th className="py-4 px-4 font-medium text-center">R:R</th>
              <th className="py-4 px-4 font-medium">Status</th>
              <th className="py-4 px-4 font-medium text-right">PnL</th>
              <th className="py-4 px-4 font-medium"></th>
            </tr>
          </thead>
          <tbody className="text-sm">
            {loading ? (
              <tr>
                <td colSpan={8} className="py-8 text-center text-gray-500">
                  <div className="flex items-center justify-center gap-2">
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Loading trades...
                  </div>
                </td>
              </tr>
            ) : trades.length === 0 ? (
              <tr>
                <td colSpan={8} className="py-8 text-center text-gray-500">
                  No trades recorded yet. Use the calculator to add one.
                </td>
              </tr>
            ) : (
              trades.map((trade) => (
                <tr key={trade.id} className="group border-b border-white/5 last:border-0 hover:bg-white/5 transition-colors">
                  <td className="py-4 px-4 font-bold text-white">
                    {trade.pair}
                  </td>
                  <td className="py-4 px-4 text-gray-400 font-mono text-xs">
                    {new Date(trade.time).toLocaleDateString()}
                  </td>
                  <td className="py-4 px-4">
                    <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-md text-xs font-medium border ${trade.type === 'Buy'
                        ? 'bg-blue-500/10 text-blue-400 border-blue-500/20'
                        : 'bg-rose-500/10 text-rose-400 border-rose-500/20'
                      }`}>
                      {trade.type === 'Buy' ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                      {trade.type}
                    </span>
                  </td>
                  <td className="py-4 px-4 text-gray-300 font-mono">
                    <div className="flex flex-col text-xs">
                      <span>In: {trade.entry}</span>
                      <span className="text-gray-500">Out: {trade.exit}</span>
                    </div>
                  </td>
                  <td className="py-4 px-4 text-center font-mono text-gray-300">
                    {trade.rr}
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-2">
                      <span className={`w-1.5 h-1.5 rounded-full ${trade.result === 'Win' ? 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]' : 'bg-red-500'}`}></span>
                      <span className={trade.result === 'Win' ? 'text-emerald-400' : 'text-red-400'}>{trade.result}</span>
                    </div>
                  </td>
                  <td className={`py-4 px-4 text-right font-mono font-bold ${trade.pnl > 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                    {trade.pnl > 0 ? '+' : ''}{trade.pnl?.toFixed(2)}
                  </td>
                  <td className="py-4 px-4 text-right">
                    <button className="text-gray-600 hover:text-white transition-colors">
                      <MoreHorizontal className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default RecentTrades;