import { Trade } from './types';

export interface AnalyticsMetrics {
    totalTrades: number;
    wins: number;
    losses: number;
    winRate: number;
    netPnL: number;
    profitFactor: number;
    averageRR: number;
    bestTrade: number;
    worstTrade: number;
}

export const calculateMetrics = (trades: Trade[]): AnalyticsMetrics => {
    if (!trades.length) {
        return {
            totalTrades: 0,
            wins: 0,
            losses: 0,
            winRate: 0,
            netPnL: 0,
            profitFactor: 0,
            averageRR: 0,
            bestTrade: 0,
            worstTrade: 0,
        };
    }

    let wins = 0;
    let losses = 0;
    let grossProfit = 0;
    let grossLoss = 0;
    let totalRR = 0;
    let netPnL = 0;
    let bestTrade = -Infinity;
    let worstTrade = Infinity;

    trades.forEach((trade) => {
        const pnl = trade.pnl || 0; // Handle potential nulls
        netPnL += pnl;

        if (pnl > 0) {
            wins++;
            grossProfit += pnl;
            bestTrade = Math.max(bestTrade, pnl);
        } else if (pnl < 0) {
            losses++;
            grossLoss += Math.abs(pnl);
            worstTrade = Math.min(worstTrade, pnl);
        }

        if (trade.rr) {
            totalRR += trade.rr;
        }
    });

    const totalTrades = trades.length;
    const winRate = totalTrades > 0 ? (wins / totalTrades) * 100 : 0;
    const profitFactor = grossLoss > 0 ? grossProfit / grossLoss : grossProfit > 0 ? Infinity : 0;
    const averageRR = totalTrades > 0 ? totalRR / totalTrades : 0;

    return {
        totalTrades,
        wins,
        losses,
        winRate: parseFloat(winRate.toFixed(2)),
        netPnL: parseFloat(netPnL.toFixed(2)),
        profitFactor: parseFloat(profitFactor.toFixed(2)),
        averageRR: parseFloat(averageRR.toFixed(2)),
        bestTrade: bestTrade === -Infinity ? 0 : bestTrade,
        worstTrade: worstTrade === Infinity ? 0 : worstTrade,
    };
};
