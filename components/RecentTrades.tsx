"use client";

import { Trade } from "@/lib/types";
import { formatCurrency, formatDate, getColorForValue } from "@/lib/utils";
import { TrendingUp, TrendingDown, Eye } from "lucide-react";

interface RecentTradesProps {
  trades: Trade[];
  onViewTrade?: (trade: Trade) => void;
}

export default function RecentTrades({
  trades,
  onViewTrade,
}: RecentTradesProps) {
  const recentTrades = trades
    .filter((t) => t.status === "closed")
    .sort(
      (a, b) => new Date(b.exitDate).getTime() - new Date(a.exitDate).getTime()
    )
    .slice(0, 5);

  return (
    <div className="bg-card border border-card-border rounded-lg p-4 sm:p-6">
      <h2 className="text-lg font-bold mb-4">Recent Closed Trades</h2>

      {recentTrades.length === 0 ? (
        <p className="text-muted text-center py-8">No trades yet</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="border-b border-card-border">
              <tr>
                <th className="text-left py-2 px-2">Symbol</th>
                <th className="text-left py-2 px-2">Type</th>
                <th className="text-right py-2 px-2">Entry</th>
                <th className="text-right py-2 px-2">Exit</th>
                <th className="text-right py-2 px-2">P&L</th>
                <th className="text-right py-2 px-2">Date</th>
                <th className="text-center py-2 px-2">Action</th>
              </tr>
            </thead>
            <tbody>
              {recentTrades.map((trade) => (
                <tr
                  key={trade.id}
                  className="border-b border-card-border hover:bg-card-border/50 transition"
                >
                  <td className="py-3 px-2 font-semibold">{trade.symbol}</td>
                  <td className="py-3 px-2">
                    <div
                      className="flex items-center gap-1"
                      style={{ color: trade.direction === "long" ? "#00c853" : "#ff3333" }}
                    >
                      {trade.direction === "long" ? (
                        <TrendingUp size={16} />
                      ) : (
                        <TrendingDown size={16} />
                      )}
                      {trade.direction.toUpperCase()}
                    </div>
                  </td>
                  <td className="py-3 px-2 text-right">
                    {formatCurrency(trade.entryPrice)}
                  </td>
                  <td className="py-3 px-2 text-right">
                    {formatCurrency(trade.exitPrice)}
                  </td>
                  <td
                    className="py-3 px-2 text-right font-semibold"
                    style={{ color: getColorForValue(trade.profitLoss) }}
                  >
                    {formatCurrency(trade.profitLoss)}
                  </td>
                  <td className="py-3 px-2 text-right text-muted">
                    {formatDate(trade.exitDate)}
                  </td>
                  <td className="py-3 px-2 text-center">
                    <button
                      onClick={() => onViewTrade?.(trade)}
                      className="p-1 rounded hover:bg-card-border transition"
                    >
                      <Eye size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
