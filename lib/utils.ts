import { Trade, PerformanceMetrics } from "./types";

export function calculateMetrics(trades: Trade[]): PerformanceMetrics {
  if (trades.length === 0) {
    return {
      totalTrades: 0,
      winningTrades: 0,
      losingTrades: 0,
      winRate: 0,
      totalProfitLoss: 0,
      averageWin: 0,
      averageLoss: 0,
      profitFactor: 0,
      largestWin: 0,
      largestLoss: 0,
      drawdown: 0,
      returnOnRisk: 0,
    };
  }

  const closedTrades = trades.filter((t) => t.status === "closed");
  const winningTrades = closedTrades.filter((t) => t.profitLoss > 0);
  const losingTrades = closedTrades.filter((t) => t.profitLoss < 0);

  const totalProfitLoss = closedTrades.reduce((sum, t) => sum + t.profitLoss, 0);
  const averageWin =
    winningTrades.length > 0
      ? winningTrades.reduce((sum, t) => sum + t.profitLoss, 0) /
        winningTrades.length
      : 0;
  const averageLoss =
    losingTrades.length > 0
      ? Math.abs(
          losingTrades.reduce((sum, t) => sum + t.profitLoss, 0) /
            losingTrades.length
        )
      : 0;

  const profitFactor =
    averageLoss !== 0 ? (averageWin * winningTrades.length) / (averageLoss * losingTrades.length) : 0;

  const largestWin = Math.max(...closedTrades.map((t) => t.profitLoss), 0);
  const largestLoss = Math.abs(
    Math.min(...closedTrades.map((t) => t.profitLoss), 0)
  );

  const winRate =
    closedTrades.length > 0
      ? (winningTrades.length / closedTrades.length) * 100
      : 0;

  // Simplified drawdown calculation
  let runningMax = 0;
  let maxDrawdown = 0;
  let runningBalance = 0;

  for (const trade of closedTrades) {
    runningBalance += trade.profitLoss;
    runningMax = Math.max(runningMax, runningBalance);
    const drawdown = runningMax - runningBalance;
    maxDrawdown = Math.max(maxDrawdown, drawdown);
  }

  return {
    totalTrades: closedTrades.length,
    winningTrades: winningTrades.length,
    losingTrades: losingTrades.length,
    winRate: Number(winRate.toFixed(2)),
    totalProfitLoss: Number(totalProfitLoss.toFixed(2)),
    averageWin: Number(averageWin.toFixed(2)),
    averageLoss: Number(averageLoss.toFixed(2)),
    profitFactor: Number(profitFactor.toFixed(2)),
    largestWin: Number(largestWin.toFixed(2)),
    largestLoss: Number(largestLoss.toFixed(2)),
    drawdown: Number(maxDrawdown.toFixed(2)),
    returnOnRisk: Number((totalProfitLoss / (largestLoss || 1)).toFixed(2)),
  };
}

export function formatCurrency(value: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(value);
}

export function formatPercent(value: number): string {
  return `${(value * 100).toFixed(2)}%`;
}

export function formatDate(date: Date): string {
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  }).format(date);
}

export function getColorForValue(value: number): string {
  if (value > 0) return "#00c853";
  if (value < 0) return "#ff3333";
  return "#6b7280";
}

export const strategies = [
  { name: "Trend Following", color: "#0066ff" },
  { name: "Mean Reversion", color: "#ff00ff" },
  { name: "Breakout", color: "#00ffff" },
  { name: "Support/Resistance", color: "#ffaa00" },
  { name: "News Trading", color: "#ff6600" },
];
