"use client";

import Header from "@/components/Header";
import MetricCard from "@/components/MetricCard";
import { useApp } from "@/lib/AppProvider";
import { calculateMetrics, formatCurrency } from "@/lib/utils";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  ScatterChart,
  Scatter,
} from "recharts";
import { TrendingUp, Target, Zap, Award } from "lucide-react";

export default function AnalyticsPage() {
  const { trades } = useApp();
  const metrics = calculateMetrics(trades);

  const closedTrades = trades.filter((t) => t.status === "closed");

  // Monthly performance data
  const monthlyData = closedTrades.reduce(
    (acc: any, trade) => {
      const month = new Date(trade.exitDate).toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
      });
      const existing = acc.find((m: any) => m.month === month);
      if (existing) {
        existing.profitLoss += trade.profitLoss;
        existing.trades += 1;
      } else {
        acc.push({ month, profitLoss: trade.profitLoss, trades: 1 });
      }
      return acc;
    },
    []
  );

  // Win/Loss distribution
  const winLossDistribution = closedTrades.reduce(
    (acc: any, trade) => {
      const range = Math.floor(Math.abs(trade.profitLoss) / 100);
      const key = `$${range * 100}-${(range + 1) * 100}`;
      const existing = acc.find((d: any) => d.range === key);
      if (existing) {
        if (trade.profitLoss > 0) existing.wins += 1;
        else existing.losses += 1;
      } else {
        acc.push({
          range: key,
          wins: trade.profitLoss > 0 ? 1 : 0,
          losses: trade.profitLoss > 0 ? 0 : 1,
        });
      }
      return acc;
    },
    []
  );

  // Strategy performance
  const strategyPerformance = closedTrades.reduce(
    (acc: any, trade) => {
      const existing = acc.find((s: any) => s.name === trade.symbol);
      if (existing) {
        existing.profitLoss += trade.profitLoss;
        existing.trades += 1;
      } else {
        acc.push({ name: trade.symbol, profitLoss: trade.profitLoss, trades: 1 });
      }
      return acc;
    },
    []
  );

  // Scatter data for risk/reward analysis
  const riskRewardData = closedTrades.map((trade) => ({
    riskReward: trade.riskRewardRatio,
    profitLoss: trade.profitLoss,
    symbol: trade.symbol,
  }));

  return (
    <>
      <Header currentPage="Analytics" />

      <main className="min-h-screen bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Page Title */}
          <div className="mb-8">
            <h1 className="text-3xl sm:text-4xl font-bold mb-2">
              Trading Analytics
            </h1>
            <p className="text-muted">
              Deep dive into your trading performance metrics
            </p>
          </div>

          {/* Key Statistics Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <MetricCard
              label="Largest Win"
              value={formatCurrency(metrics.largestWin)}
              icon={<TrendingUp size={24} />}
              className="border-success/30"
            />
            <MetricCard
              label="Largest Loss"
              value={formatCurrency(metrics.largestLoss)}
              icon={<TrendingUp size={24} className="text-danger" />}
              className="border-danger/30"
            />
            <MetricCard
              label="Average Win"
              value={formatCurrency(metrics.averageWin)}
              icon={<Award size={24} />}
            />
            <MetricCard
              label="Average Loss"
              value={formatCurrency(metrics.averageLoss)}
              icon={<Zap size={24} />}
            />
          </div>

          {/* Advanced Metrics Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
            <MetricCard
              label="Max Drawdown"
              value={formatCurrency(metrics.drawdown)}
            />
            <MetricCard
              label="Return on Risk"
              value={metrics.returnOnRisk.toFixed(2)}
              unit="x"
            />
            <MetricCard
              label="Profit Factor"
              value={metrics.profitFactor.toFixed(2)}
            />
          </div>

          {/* Charts Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            {/* Monthly Performance */}
            <div className="bg-card border border-card-border rounded-lg p-4 sm:p-6">
              <h2 className="text-lg font-bold mb-4">Monthly Performance</h2>
              {monthlyData.length > 0 ? (
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={monthlyData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#2a3142" />
                    <XAxis stroke="#6b7280" />
                    <YAxis stroke="#6b7280" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#1a1f2e",
                        border: "1px solid #2a3142",
                      }}
                    />
                    <Legend />
                    <Line
                      type="monotone"
                      dataKey="profitLoss"
                      stroke="#0066ff"
                      name="P&L"
                      dot={false}
                    />
                  </LineChart>
                </ResponsiveContainer>
              ) : (
                <p className="text-muted text-center py-12">No data available</p>
              )}
            </div>

            {/* Symbol Performance */}
            <div className="bg-card border border-card-border rounded-lg p-4 sm:p-6">
              <h2 className="text-lg font-bold mb-4">Symbol Performance</h2>
              {strategyPerformance.length > 0 ? (
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={strategyPerformance}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#2a3142" />
                    <XAxis stroke="#6b7280" />
                    <YAxis stroke="#6b7280" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#1a1f2e",
                        border: "1px solid #2a3142",
                      }}
                    />
                    <Bar dataKey="profitLoss" fill="#0066ff" radius={[8, 8, 0, 0]}>
                      {strategyPerformance.map((s: any, i: number) => (
                        <Bar
                          key={i}
                          dataKey="profitLoss"
                          fill={s.profitLoss > 0 ? "#00c853" : "#ff3333"}
                        />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              ) : (
                <p className="text-muted text-center py-12">No data available</p>
              )}
            </div>
          </div>

          {/* Win/Loss Distribution */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            <div className="bg-card border border-card-border rounded-lg p-4 sm:p-6">
              <h2 className="text-lg font-bold mb-4">Win/Loss Distribution</h2>
              {winLossDistribution.length > 0 ? (
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={winLossDistribution}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#2a3142" />
                    <XAxis stroke="#6b7280" />
                    <YAxis stroke="#6b7280" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#1a1f2e",
                        border: "1px solid #2a3142",
                      }}
                    />
                    <Legend />
                    <Bar dataKey="wins" fill="#00c853" name="Wins" />
                    <Bar dataKey="losses" fill="#ff3333" name="Losses" />
                  </BarChart>
                </ResponsiveContainer>
              ) : (
                <p className="text-muted text-center py-12">No data available</p>
              )}
            </div>

            {/* Risk/Reward Analysis */}
            <div className="bg-card border border-card-border rounded-lg p-4 sm:p-6">
              <h2 className="text-lg font-bold mb-4">Risk/Reward Analysis</h2>
              {riskRewardData.length > 0 ? (
                <ResponsiveContainer width="100%" height={300}>
                  <ScatterChart data={riskRewardData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#2a3142" />
                    <XAxis
                      type="number"
                      dataKey="riskReward"
                      stroke="#6b7280"
                      name="Risk/Reward"
                    />
                    <YAxis
                      type="number"
                      dataKey="profitLoss"
                      stroke="#6b7280"
                      name="P&L"
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#1a1f2e",
                        border: "1px solid #2a3142",
                      }}
                      cursor={{ strokeDasharray: "3 3" }}
                    />
                    <Scatter
                      name="Trades"
                      data={riskRewardData}
                      fill="#0066ff"
                    />
                  </ScatterChart>
                </ResponsiveContainer>
              ) : (
                <p className="text-muted text-center py-12">No data available</p>
              )}
            </div>
          </div>

          {/* Detailed Metrics Table */}
          <div className="bg-card border border-card-border rounded-lg p-4 sm:p-6">
            <h2 className="text-lg font-bold mb-6">Summary Metrics</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div>
                <p className="text-sm text-muted mb-1">Total Trades</p>
                <p className="text-2xl font-bold">{metrics.totalTrades}</p>
              </div>
              <div>
                <p className="text-sm text-muted mb-1">Winning Trades</p>
                <p className="text-2xl font-bold text-success">
                  {metrics.winningTrades}
                </p>
              </div>
              <div>
                <p className="text-sm text-muted mb-1">Losing Trades</p>
                <p className="text-2xl font-bold text-danger">
                  {metrics.losingTrades}
                </p>
              </div>
              <div>
                <p className="text-sm text-muted mb-1">Win Rate</p>
                <p className="text-2xl font-bold">
                  {metrics.winRate.toFixed(1)}%
                </p>
              </div>
              <div>
                <p className="text-sm text-muted mb-1">Total P&L</p>
                <p
                  className="text-2xl font-bold"
                  style={{
                    color:
                      metrics.totalProfitLoss > 0 ? "#00c853" : "#ff3333",
                  }}
                >
                  {formatCurrency(metrics.totalProfitLoss)}
                </p>
              </div>
              <div>
                <p className="text-sm text-muted mb-1">Profit Factor</p>
                <p className="text-2xl font-bold">
                  {metrics.profitFactor.toFixed(2)}x
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
