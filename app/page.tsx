"use client";

import { useApp } from "@/lib/AppProvider";
import { calculateMetrics, formatCurrency } from "@/lib/utils";
import Header from "@/components/Header";
import MetricCard from "@/components/MetricCard";
import RecentTrades from "@/components/RecentTrades";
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
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { TrendingUp, Award, Target, Zap } from "lucide-react";
import Link from "next/link";

export default function Dashboard() {
  const { trades } = useApp();
  const metrics = calculateMetrics(trades);

  // Generate chart data
  const closedTrades = trades
    .filter((t) => t.status === "closed")
    .sort((a, b) => new Date(a.exitDate).getTime() - new Date(b.exitDate).getTime());

  const profitLossData = closedTrades.map((t, idx) => ({
    name: `Trade ${idx + 1}`,
    profitLoss: t.profitLoss,
    symbol: t.symbol,
  }));

  const winLossData = [
    { name: "Wins", value: metrics.winningTrades, fill: "#00c853" },
    { name: "Losses", value: metrics.losingTrades, fill: "#ff3333" },
  ];

  const cumulativeProfitData = closedTrades.reduce(
    (acc: any[], trade, idx) => {
      const prevTotal = idx > 0 ? acc[idx - 1].total : 0;
      acc.push({
        name: `Trade ${idx + 1}`,
        total: prevTotal + trade.profitLoss,
        symbol: trade.symbol,
      });
      return acc;
    },
    []
  );

  return (
    <>
      <Header currentPage="Dashboard" />

      <main className="min-h-screen bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Page Title */}
          <div className="mb-8">
            <h1 className="text-3xl sm:text-4xl font-bold mb-2">
              Trading Dashboard
            </h1>
            <p className="text-muted">
              Track your trading performance and progress
            </p>
          </div>

          {/* Key Metrics Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <MetricCard
              label="Total P&L"
              value={formatCurrency(metrics.totalProfitLoss)}
              trend={metrics.totalProfitLoss}
              icon={<TrendingUp size={24} />}
              className={
                metrics.totalProfitLoss > 0
                  ? "border-success/30"
                  : "border-danger/30"
              }
            />
            <MetricCard
              label="Win Rate"
              value={`${metrics.winRate.toFixed(1)}%`}
              icon={<Award size={24} />}
            />
            <MetricCard
              label="Total Trades"
              value={metrics.totalTrades}
              icon={<Target size={24} />}
            />
            <MetricCard
              label="Profit Factor"
              value={metrics.profitFactor.toFixed(2)}
              icon={<Zap size={24} />}
            />
          </div>

          {/* Charts Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            {/* Cumulative Profit Chart */}
            <div className="bg-card border border-card-border rounded-lg p-4 sm:p-6">
              <h2 className="text-lg font-bold mb-4">Cumulative Profit</h2>
              {cumulativeProfitData.length > 0 ? (
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={cumulativeProfitData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#2a3142" />
                    <XAxis stroke="#6b7280" />
                    <YAxis stroke="#6b7280" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#1a1f2e",
                        border: "1px solid #2a3142",
                        borderRadius: "6px",
                      }}
                    />
                    <Line
                      type="monotone"
                      dataKey="total"
                      stroke="#0066ff"
                      dot={false}
                      strokeWidth={2}
                    />
                  </LineChart>
                </ResponsiveContainer>
              ) : (
                <p className="text-muted text-center py-12">
                  No data available
                </p>
              )}
            </div>

            {/* Win/Loss Pie Chart */}
            <div className="bg-card border border-card-border rounded-lg p-4 sm:p-6">
              <h2 className="text-lg font-bold mb-4">Win/Loss Ratio</h2>
              {metrics.totalTrades > 0 ? (
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={winLossData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, value }) => `${name}: ${value}`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {winLossData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.fill} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#1a1f2e",
                        border: "1px solid #2a3142",
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              ) : (
                <p className="text-muted text-center py-12">
                  No data available
                </p>
              )}
            </div>
          </div>

          {/* Profit/Loss by Trade Chart */}
          <div className="bg-card border border-card-border rounded-lg p-4 sm:p-6 mb-8">
            <h2 className="text-lg font-bold mb-4">P&L by Trade</h2>
            {profitLossData.length > 0 ? (
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={profitLossData}>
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
                    {profitLossData.map((entry, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={entry.profitLoss > 0 ? "#00c853" : "#ff3333"}
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <p className="text-muted text-center py-12">No data available</p>
            )}
          </div>

          {/* Recent Trades */}
          <RecentTrades trades={trades} />

          {/* Quick Actions */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8">
            <Link href="/trades">
              <button className="w-full bg-primary hover:bg-primary-dark text-white font-semibold py-3 px-4 rounded-lg transition">
                Add New Trade
              </button>
            </Link>
            <Link href="/journal">
              <button className="w-full bg-card border border-card-border hover:bg-card-border text-white font-semibold py-3 px-4 rounded-lg transition">
                Write Journal Entry
              </button>
            </Link>
            <Link href="/analytics">
              <button className="w-full bg-card border border-card-border hover:bg-card-border text-white font-semibold py-3 px-4 rounded-lg transition">
                View Analytics
              </button>
            </Link>
          </div>
        </div>
      </main>
    </>
  );
}
