import React, { useMemo } from 'react';
import { useTradeStore } from '../../stores/useTradeStore';
import { calculateMetrics } from '../../lib/analytics';
import { PartyPopper, TrendingUp, TrendingDown, Activity, Info } from 'lucide-react';

const AnalyticsDashboard: React.FC = () => {
    const { trades, loading } = useTradeStore();

    const metrics = useMemo(() => calculateMetrics(trades), [trades]);

    if (loading) {
        return <div className="text-center text-gray-500 py-10">Calculating cosmic data...</div>;
    }

    // Helper for KPI Cards
    const KpiCard = ({ title, value, icon: Icon, colorClass, subtext }: any) => (
        <div className="relative overflow-hidden rounded-2xl bg-white/5 border border-white/10 p-6 flex flex-col items-start gap-2 group hover:bg-white/10 transition-colors">
            <div className={`absolute -right-4 -top-4 w-20 h-20 rounded-full blur-2xl opacity-20 ${colorClass}`}></div>
            <div className="flex items-center gap-2 text-gray-400 text-sm font-medium uppercase tracking-wider">
                <Icon className="w-4 h-4" />
                {title}
            </div>
            <div className="text-3xl font-mono font-bold text-white mt-1">
                {value}
            </div>
            {subtext && <div className="text-xs text-gray-500">{subtext}</div>}
        </div>
    );

    return (
        <div className="w-full space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">

            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-bold text-white">Performance Analytics</h2>
                    <p className="text-gray-400 text-sm">Your trading journey quantified.</p>
                </div>
                <div className="px-4 py-2 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-300 text-xs font-mono">
                    {metrics.totalTrades} TOTAL TRADES
                </div>
            </div>

            {/* Main KPIs */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <KpiCard
                    title="Net PnL"
                    value={`$${metrics.netPnL}`}
                    icon={metrics.netPnL >= 0 ? TrendingUp : TrendingDown}
                    colorClass={metrics.netPnL >= 0 ? 'bg-emerald-500' : 'bg-red-500'}
                    subtext="Total Realized Profit/Loss"
                />
                <KpiCard
                    title="Win Rate"
                    value={`${metrics.winRate}%`}
                    icon={PartyPopper}
                    colorClass="bg-yellow-500"
                    subtext={`Wins: ${metrics.wins} | Losses: ${metrics.losses}`}
                />
                <KpiCard
                    title="Profit Factor"
                    value={metrics.profitFactor}
                    icon={Activity}
                    colorClass="bg-blue-500"
                    subtext="Gross Profit / Gross Loss"
                />
                <KpiCard
                    title="Avg R:R"
                    value={`${metrics.averageRR}R`}
                    icon={Info}
                    colorClass="bg-purple-500"
                    subtext="Risk Reward Ratio"
                />
            </div>

            {/* Detailed Stats Row (Placeholder for charts) */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Best/Worst Trade */}
                <div className="col-span-1 rounded-2xl bg-white/5 border border-white/10 p-6">
                    <h3 className="text-lg font-bold text-white mb-4">Extremes</h3>
                    <div className="space-y-4">
                        <div className="flex justify-between items-center p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20">
                            <span className="text-emerald-400 text-sm font-medium">Best Trade</span>
                            <span className="text-emerald-300 font-mono font-bold">+${metrics.bestTrade}</span>
                        </div>
                        <div className="flex justify-between items-center p-3 rounded-xl bg-red-500/10 border border-red-500/20">
                            <span className="text-red-400 text-sm font-medium">Worst Trade</span>
                            <span className="text-red-300 font-mono font-bold">${metrics.worstTrade}</span>
                        </div>
                    </div>
                </div>

                {/* Chart Placeholder */}
                <div className="col-span-1 md:col-span-2 rounded-2xl bg-white/5 border border-white/10 p-6 flex flex-col items-center justify-center text-center">
                    <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mb-4">
                        <TrendingUp className="w-8 h-8 text-gray-600" />
                    </div>
                    <p className="text-gray-400 text-sm">Equity Curve Visualization</p>
                    <p className="text-gray-600 text-xs mt-1">(Coming Soon in Phase 2.1)</p>
                </div>
            </div>
        </div>
    );
};

export default AnalyticsDashboard;
