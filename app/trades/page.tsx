"use client";

import { useState } from "react";
import Header from "@/components/Header";
import TradeForm from "@/components/TradeForm";
import { useApp } from "@/lib/AppProvider";
import { Trade } from "@/lib/types";
import { formatCurrency, formatDate, getColorForValue } from "@/lib/utils";
import { Plus, Trash2, Edit2, TrendingUp, TrendingDown } from "lucide-react";

export default function TradesPage() {
  const { trades, addTrade, updateTrade, deleteTrade } = useApp();
  const [showForm, setShowForm] = useState(false);
  const [editingTrade, setEditingTrade] = useState<Trade | null>(null);
  const [filterStatus, setFilterStatus] = useState<"all" | "open" | "closed">(
    "all"
  );

  const filteredTrades = trades.filter((t) =>
    filterStatus === "all" ? true : t.status === filterStatus
  );

  const handleSubmit = (tradeData: Omit<Trade, "id">) => {
    if (editingTrade) {
      updateTrade(editingTrade.id, tradeData);
      setEditingTrade(null);
    } else {
      addTrade(tradeData);
    }
    setShowForm(false);
  };

  return (
    <>
      <Header currentPage="Trades" />

      <main className="min-h-screen bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Page Title and Actions */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
            <div>
              <h1 className="text-3xl sm:text-4xl font-bold mb-2">My Trades</h1>
              <p className="text-muted">
                Manage and track all your trading activity
              </p>
            </div>
            <button
              onClick={() => {
                setEditingTrade(null);
                setShowForm(true);
              }}
              className="flex items-center gap-2 bg-primary hover:bg-primary-dark text-white font-semibold py-2 px-4 rounded-lg transition w-full sm:w-auto justify-center sm:justify-start"
            >
              <Plus size={20} />
              Add Trade
            </button>
          </div>

          {/* Filters */}
          <div className="flex gap-2 mb-6">
            {(["all", "open", "closed"] as const).map((status) => (
              <button
                key={status}
                onClick={() => setFilterStatus(status)}
                className={`px-4 py-2 rounded-lg font-semibold transition ${
                  filterStatus === status
                    ? "bg-primary text-white"
                    : "bg-card border border-card-border text-gray-300 hover:text-white"
                }`}
              >
                {status.charAt(0).toUpperCase() + status.slice(1)}
              </button>
            ))}
          </div>

          {/* Trades Table */}
          {filteredTrades.length === 0 ? (
            <div className="bg-card border border-card-border rounded-lg p-8 text-center">
              <p className="text-muted text-lg mb-4">No trades found</p>
              <button
                onClick={() => setShowForm(true)}
                className="inline-flex items-center gap-2 bg-primary hover:bg-primary-dark text-white font-semibold py-2 px-4 rounded-lg transition"
              >
                <Plus size={20} />
                Create your first trade
              </button>
            </div>
          ) : (
            <div className="bg-card border border-card-border rounded-lg overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-card-border">
                    <tr>
                      <th className="text-left py-3 px-4">Symbol</th>
                      <th className="text-left py-3 px-4">Type</th>
                      <th className="text-right py-3 px-4">Entry</th>
                      <th className="text-right py-3 px-4">Exit</th>
                      <th className="text-right py-3 px-4">Qty</th>
                      <th className="text-right py-3 px-4">P&L</th>
                      <th className="text-right py-3 px-4">%</th>
                      <th className="text-center py-3 px-4">Status</th>
                      <th className="text-center py-3 px-4">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredTrades.map((trade) => (
                      <tr
                        key={trade.id}
                        className="border-b border-card-border hover:bg-card-border/50 transition"
                      >
                        <td className="py-3 px-4 font-semibold">{trade.symbol}</td>
                        <td className="py-3 px-4">
                          <div
                            className="flex items-center gap-1 font-semibold"
                            style={{
                              color:
                                trade.direction === "long"
                                  ? "#00c853"
                                  : "#ff3333",
                            }}
                          >
                            {trade.direction === "long" ? (
                              <TrendingUp size={16} />
                            ) : (
                              <TrendingDown size={16} />
                            )}
                            {trade.direction.toUpperCase()}
                          </div>
                        </td>
                        <td className="py-3 px-4 text-right">
                          {formatCurrency(trade.entryPrice)}
                        </td>
                        <td className="py-3 px-4 text-right">
                          {formatCurrency(trade.exitPrice)}
                        </td>
                        <td className="py-3 px-4 text-right">
                          {trade.quantity.toLocaleString()}
                        </td>
                        <td
                          className="py-3 px-4 text-right font-semibold"
                          style={{ color: getColorForValue(trade.profitLoss) }}
                        >
                          {formatCurrency(trade.profitLoss)}
                        </td>
                        <td
                          className="py-3 px-4 text-right font-semibold"
                          style={{
                            color: getColorForValue(
                              trade.profitLossPercent
                            ),
                          }}
                        >
                          {trade.profitLossPercent > 0
                            ? "+"
                            : ""}
                          {trade.profitLossPercent.toFixed(2)}%
                        </td>
                        <td className="py-3 px-4 text-center">
                          <span
                            className={`px-3 py-1 rounded-full text-xs font-semibold ${
                              trade.status === "closed"
                                ? "bg-success/20 text-success"
                                : "bg-warning/20 text-warning"
                            }`}
                          >
                            {trade.status.toUpperCase()}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-center">
                          <div className="flex gap-2 justify-center">
                            <button
                              onClick={() => {
                                setEditingTrade(trade);
                                setShowForm(true);
                              }}
                              className="p-1 hover:bg-card-border rounded transition"
                              title="Edit trade"
                            >
                              <Edit2 size={16} />
                            </button>
                            <button
                              onClick={() => deleteTrade(trade.id)}
                              className="p-1 hover:bg-danger/20 hover:text-danger rounded transition"
                              title="Delete trade"
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Trade Form Modal */}
      {showForm && (
        <TradeForm
          onSubmit={handleSubmit}
          onClose={() => {
            setShowForm(false);
            setEditingTrade(null);
          }}
          initialData={editingTrade || undefined}
        />
      )}
    </>
  );
}
