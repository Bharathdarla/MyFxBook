"use client";

import { useState, FormEvent } from "react";
import { Trade } from "@/lib/types";
import { strategies } from "@/lib/utils";
import { X } from "lucide-react";

interface TradeFormProps {
  onSubmit: (trade: Omit<Trade, "id">) => void;
  onClose: () => void;
  initialData?: Trade;
}

export default function TradeForm({
  onSubmit,
  onClose,
  initialData,
}: TradeFormProps) {
  const [formData, setFormData] = useState({
    symbol: initialData?.symbol || "",
    entryPrice: initialData?.entryPrice || 0,
    exitPrice: initialData?.exitPrice || 0,
    quantity: initialData?.quantity || 10000,
    direction: (initialData?.direction || "long") as "long" | "short",
    entryDate: initialData?.entryDate
      ? new Date(initialData.entryDate).toISOString().split("T")[0]
      : new Date().toISOString().split("T")[0],
    exitDate: initialData?.exitDate
      ? new Date(initialData.exitDate).toISOString().split("T")[0]
      : new Date().toISOString().split("T")[0],
    notes: initialData?.notes || "",
    strategyId: initialData?.strategyId || "1",
    status: (initialData?.status || "closed") as "open" | "closed",
  });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name.includes("Price") || name === "quantity"
        ? parseFloat(value)
        : value,
    }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    const entryPrice = Number(formData.entryPrice);
    const exitPrice = Number(formData.exitPrice);
    const quantity = Number(formData.quantity);

    const profitLoss =
      formData.direction === "long"
        ? (exitPrice - entryPrice) * quantity
        : (entryPrice - exitPrice) * quantity;

    const profitLossPercent = (profitLoss / (entryPrice * quantity)) * 100;
    const riskRewardRatio =
      Math.abs(
        (exitPrice - entryPrice) /
          (entryPrice - (formData.direction === "long" ? entryPrice * 0.98 : entryPrice * 1.02))
      ) || 1;

    const newTrade: Omit<Trade, "id"> = {
      symbol: formData.symbol,
      entryPrice,
      exitPrice,
      quantity,
      direction: formData.direction,
      entryDate: new Date(formData.entryDate),
      exitDate: new Date(formData.exitDate),
      profitLoss: Number(profitLoss.toFixed(2)),
      profitLossPercent: Number(profitLossPercent.toFixed(2)),
      status: formData.status,
      notes: formData.notes,
      strategyId: formData.strategyId,
      riskRewardRatio: Number(riskRewardRatio.toFixed(2)),
    };

    onSubmit(newTrade);
    setFormData({
      symbol: "",
      entryPrice: 0,
      exitPrice: 0,
      quantity: 10000,
      direction: "long",
      entryDate: new Date().toISOString().split("T")[0],
      exitDate: new Date().toISOString().split("T")[0],
      notes: "",
      strategyId: "1",
      status: "closed",
    });
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-card border border-card-border rounded-lg max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 flex justify-between items-center p-6 border-b border-card-border bg-card">
          <h2 className="text-2xl font-bold">
            {initialData ? "Edit Trade" : "Add New Trade"}
          </h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-card-border rounded transition"
          >
            <X size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Symbol */}
            <div>
              <label className="block text-sm font-semibold mb-2">
                Symbol *
              </label>
              <input
                type="text"
                name="symbol"
                value={formData.symbol}
                onChange={handleChange}
                placeholder="e.g., EURUSD"
                required
                className="w-full"
              />
            </div>

            {/* Direction */}
            <div>
              <label className="block text-sm font-semibold mb-2">
                Direction *
              </label>
              <select
                name="direction"
                value={formData.direction}
                onChange={handleChange}
                className="w-full"
              >
                <option value="long">Long</option>
                <option value="short">Short</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {/* Entry Price */}
            <div>
              <label className="block text-sm font-semibold mb-2">
                Entry Price *
              </label>
              <input
                type="number"
                name="entryPrice"
                value={formData.entryPrice}
                onChange={handleChange}
                step="0.0001"
                required
                className="w-full"
              />
            </div>

            {/* Exit Price */}
            <div>
              <label className="block text-sm font-semibold mb-2">
                Exit Price *
              </label>
              <input
                type="number"
                name="exitPrice"
                value={formData.exitPrice}
                onChange={handleChange}
                step="0.0001"
                required
                className="w-full"
              />
            </div>

            {/* Quantity */}
            <div>
              <label className="block text-sm font-semibold mb-2">
                Quantity *
              </label>
              <input
                type="number"
                name="quantity"
                value={formData.quantity}
                onChange={handleChange}
                required
                className="w-full"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Entry Date */}
            <div>
              <label className="block text-sm font-semibold mb-2">
                Entry Date *
              </label>
              <input
                type="date"
                name="entryDate"
                value={formData.entryDate}
                onChange={handleChange}
                required
                className="w-full"
              />
            </div>

            {/* Exit Date */}
            <div>
              <label className="block text-sm font-semibold mb-2">
                Exit Date *
              </label>
              <input
                type="date"
                name="exitDate"
                value={formData.exitDate}
                onChange={handleChange}
                required
                className="w-full"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Strategy */}
            <div>
              <label className="block text-sm font-semibold mb-2">
                Strategy
              </label>
              <select
                name="strategyId"
                value={formData.strategyId}
                onChange={handleChange}
                className="w-full"
              >
                {strategies.map((s) => (
                  <option key={s.name} value={s.name.toLowerCase()}>
                    {s.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Status */}
            <div>
              <label className="block text-sm font-semibold mb-2">Status</label>
              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
                className="w-full"
              >
                <option value="open">Open</option>
                <option value="closed">Closed</option>
              </select>
            </div>
          </div>

          {/* Notes */}
          <div>
            <label className="block text-sm font-semibold mb-2">Notes</label>
            <textarea
              name="notes"
              value={formData.notes}
              onChange={handleChange}
              placeholder="Trade notes..."
              rows={4}
              className="w-full resize-none"
            />
          </div>

          {/* Buttons */}
          <div className="flex gap-4 pt-4">
            <button
              type="submit"
              className="flex-1 bg-primary hover:bg-primary-dark text-white font-semibold py-3 px-4 rounded-lg transition"
            >
              {initialData ? "Update Trade" : "Add Trade"}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="flex-1 bg-card-border hover:bg-card-border/80 text-white font-semibold py-3 px-4 rounded-lg transition"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
