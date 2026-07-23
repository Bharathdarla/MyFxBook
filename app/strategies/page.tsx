"use client";

import { useState } from "react";
import Header from "@/components/Header";
import { useApp } from "@/lib/AppProvider";
import { Strategy, Trade } from "@/lib/types";
import { calculateMetrics, formatCurrency } from "@/lib/utils";
import { Plus, Trash2, Edit2, TrendingUp } from "lucide-react";

interface StrategyFormData {
  name: string;
  description: string;
  color: string;
}

export default function StrategiesPage() {
  const { strategies, addStrategy, updateStrategy, deleteStrategy, trades } =
    useApp();
  const [showForm, setShowForm] = useState(false);
  const [editingStrategy, setEditingStrategy] = useState<Strategy | null>(null);
  const [formData, setFormData] = useState<StrategyFormData>({
    name: "",
    description: "",
    color: "#0066ff",
  });

  const colors = [
    "#0066ff",
    "#ff00ff",
    "#00ffff",
    "#ffaa00",
    "#ff6600",
    "#00c853",
    "#ff3333",
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name.trim()) {
      alert("Please enter a strategy name");
      return;
    }

    if (editingStrategy) {
      updateStrategy(editingStrategy.id, {
        name: formData.name,
        description: formData.description,
        color: formData.color,
      });
      setEditingStrategy(null);
    } else {
      addStrategy({
        name: formData.name,
        description: formData.description,
        color: formData.color,
      });
    }

    setFormData({ name: "", description: "", color: "#0066ff" });
    setShowForm(false);
  };

  const handleEdit = (strategy: Strategy) => {
    setEditingStrategy(strategy);
    setFormData({
      name: strategy.name,
      description: strategy.description,
      color: strategy.color,
    });
    setShowForm(true);
  };

  const getStrategyStats = (strategyName: string) => {
    const strategyTrades = trades.filter(
      (t) => t.strategyId === strategyName.toLowerCase()
    );
    const stats = calculateMetrics(strategyTrades);
    return {
      totalTrades: stats.totalTrades,
      winRate: stats.winRate,
      totalProfitLoss: stats.totalProfitLoss,
    };
  };

  return (
    <>
      <Header currentPage="Strategies" />

      <main className="min-h-screen bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Page Title and Actions */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
            <div>
              <h1 className="text-3xl sm:text-4xl font-bold mb-2">
                Trading Strategies
              </h1>
              <p className="text-muted">
                Manage and analyze your trading strategies
              </p>
            </div>
            <button
              onClick={() => {
                setEditingStrategy(null);
                setFormData({ name: "", description: "", color: "#0066ff" });
                setShowForm(true);
              }}
              className="flex items-center gap-2 bg-primary hover:bg-primary-dark text-white font-semibold py-2 px-4 rounded-lg transition w-full sm:w-auto justify-center sm:justify-start"
            >
              <Plus size={20} />
              Add Strategy
            </button>
          </div>

          {/* Strategies Grid */}
          {strategies.length === 0 ? (
            <div className="bg-card border border-card-border rounded-lg p-8 text-center">
              <p className="text-muted text-lg mb-4">No strategies yet</p>
              <button
                onClick={() => setShowForm(true)}
                className="inline-flex items-center gap-2 bg-primary hover:bg-primary-dark text-white font-semibold py-2 px-4 rounded-lg transition"
              >
                <Plus size={20} />
                Create your first strategy
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              {strategies.map((strategy) => {
                const stats = getStrategyStats(strategy.name);
                return (
                  <div
                    key={strategy.id}
                    className="bg-card border border-card-border rounded-lg p-6 hover:border-card-border/80 transition"
                  >
                    {/* Color Indicator */}
                    <div
                      className="w-12 h-12 rounded-lg mb-4"
                      style={{ backgroundColor: strategy.color, opacity: 0.2 }}
                    />

                    {/* Name and Description */}
                    <h3 className="text-xl font-bold mb-2">{strategy.name}</h3>
                    <p className="text-muted text-sm mb-4">
                      {strategy.description || "No description"}
                    </p>

                    {/* Stats */}
                    <div className="grid grid-cols-3 gap-2 mb-6 py-4 border-t border-b border-card-border">
                      <div>
                        <p className="text-xs text-muted mb-1">Trades</p>
                        <p className="text-lg font-bold">{stats.totalTrades}</p>
                      </div>
                      <div>
                        <p className="text-xs text-muted mb-1">Win Rate</p>
                        <p className="text-lg font-bold">
                          {stats.winRate.toFixed(0)}%
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-muted mb-1">P&L</p>
                        <p
                          className="text-lg font-bold"
                          style={{
                            color:
                              stats.totalProfitLoss > 0
                                ? "#00c853"
                                : stats.totalProfitLoss < 0
                                  ? "#ff3333"
                                  : "#6b7280",
                          }}
                        >
                          {formatCurrency(stats.totalProfitLoss)}
                        </p>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleEdit(strategy)}
                        className="flex-1 flex items-center justify-center gap-2 bg-primary/20 hover:bg-primary/30 text-primary font-semibold py-2 px-4 rounded-lg transition"
                      >
                        <Edit2 size={16} />
                        Edit
                      </button>
                      <button
                        onClick={() => deleteStrategy(strategy.id)}
                        className="flex-1 flex items-center justify-center gap-2 bg-danger/20 hover:bg-danger/30 text-danger font-semibold py-2 px-4 rounded-lg transition"
                      >
                        <Trash2 size={16} />
                        Delete
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </main>

      {/* Strategy Form Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-card border border-card-border rounded-lg max-w-md w-full mx-4">
            <div className="p-6 border-b border-card-border">
              <h2 className="text-2xl font-bold">
                {editingStrategy ? "Edit Strategy" : "Add New Strategy"}
              </h2>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              {/* Name */}
              <div>
                <label className="block text-sm font-semibold mb-2">
                  Strategy Name *
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  placeholder="e.g., Trend Following"
                  required
                  className="w-full"
                />
              </div>

              {/* Description */}
              <div>
                <label className="block text-sm font-semibold mb-2">
                  Description
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) =>
                    setFormData({ ...formData, description: e.target.value })
                  }
                  placeholder="Describe your strategy..."
                  rows={3}
                  className="w-full resize-none"
                />
              </div>

              {/* Color Selection */}
              <div>
                <label className="block text-sm font-semibold mb-2">
                  Color
                </label>
                <div className="grid grid-cols-7 gap-2">
                  {colors.map((color) => (
                    <button
                      key={color}
                      type="button"
                      onClick={() => setFormData({ ...formData, color })}
                      className={`w-8 h-8 rounded-lg border-2 transition ${
                        formData.color === color
                          ? "border-white"
                          : "border-transparent"
                      }`}
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </div>
              </div>

              {/* Buttons */}
              <div className="flex gap-4 pt-4">
                <button
                  type="submit"
                  className="flex-1 bg-primary hover:bg-primary-dark text-white font-semibold py-2 px-4 rounded-lg transition"
                >
                  {editingStrategy ? "Update" : "Add"} Strategy
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowForm(false);
                    setEditingStrategy(null);
                  }}
                  className="flex-1 bg-card-border hover:bg-card-border/80 text-white font-semibold py-2 px-4 rounded-lg transition"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
