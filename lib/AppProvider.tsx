"use client";

import React, { createContext, useContext, useState, ReactNode } from "react";
import { Trade, Strategy, JournalEntry } from "./types";
import { v4 as uuidv4 } from "uuid";

interface AppContextType {
  trades: Trade[];
  strategies: Strategy[];
  journalEntries: JournalEntry[];
  addTrade: (trade: Omit<Trade, "id">) => void;
  updateTrade: (id: string, trade: Partial<Trade>) => void;
  deleteTrade: (id: string) => void;
  addStrategy: (strategy: Omit<Strategy, "id" | "trades">) => void;
  updateStrategy: (id: string, strategy: Partial<Strategy>) => void;
  deleteStrategy: (id: string) => void;
  addJournalEntry: (entry: Omit<JournalEntry, "id">) => void;
  updateJournalEntry: (id: string, entry: Partial<JournalEntry>) => void;
  deleteJournalEntry: (id: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [trades, setTrades] = useState<Trade[]>([
    {
      id: "1",
      symbol: "EURUSD",
      entryPrice: 1.0850,
      exitPrice: 1.0920,
      quantity: 100000,
      direction: "long",
      entryDate: new Date("2026-07-20"),
      exitDate: new Date("2026-07-21"),
      profitLoss: 700,
      profitLossPercent: 0.65,
      status: "closed",
      notes: "Trend following trade",
      strategyId: "1",
      riskRewardRatio: 1.5,
    },
    {
      id: "2",
      symbol: "GBPUSD",
      entryPrice: 1.2750,
      exitPrice: 1.2680,
      quantity: 50000,
      direction: "short",
      entryDate: new Date("2026-07-19"),
      exitDate: new Date("2026-07-22"),
      profitLoss: 350,
      profitLossPercent: 0.55,
      status: "closed",
      notes: "Support level bounce",
      strategyId: "2",
      riskRewardRatio: 1.2,
    },
  ]);

  const [strategies, setStrategies] = useState<Strategy[]>([
    {
      id: "1",
      name: "Trend Following",
      description: "Follow major trends with support/resistance",
      color: "#0066ff",
      trades: [],
    },
    {
      id: "2",
      name: "Mean Reversion",
      description: "Trade reversions from extremes",
      color: "#ff00ff",
      trades: [],
    },
  ]);

  const [journalEntries, setJournalEntries] = useState<JournalEntry[]>([
    {
      id: "1",
      date: new Date("2026-07-22"),
      title: "Strong day",
      content: "Had a great day with 2 winning trades. Followed my plan perfectly.",
      mood: "great",
      lessons: ["Patience pays off", "Trust the setup"],
    },
  ]);

  const addTrade = (trade: Omit<Trade, "id">) => {
    setTrades([...trades, { ...trade, id: uuidv4() }]);
  };

  const updateTrade = (id: string, updates: Partial<Trade>) => {
    setTrades(trades.map((t) => (t.id === id ? { ...t, ...updates } : t)));
  };

  const deleteTrade = (id: string) => {
    setTrades(trades.filter((t) => t.id !== id));
  };

  const addStrategy = (strategy: Omit<Strategy, "id" | "trades">) => {
    setStrategies([
      ...strategies,
      { ...strategy, id: uuidv4(), trades: [] },
    ]);
  };

  const updateStrategy = (id: string, updates: Partial<Strategy>) => {
    setStrategies(
      strategies.map((s) => (s.id === id ? { ...s, ...updates } : s))
    );
  };

  const deleteStrategy = (id: string) => {
    setStrategies(strategies.filter((s) => s.id !== id));
  };

  const addJournalEntry = (entry: Omit<JournalEntry, "id">) => {
    setJournalEntries([...journalEntries, { ...entry, id: uuidv4() }]);
  };

  const updateJournalEntry = (id: string, updates: Partial<JournalEntry>) => {
    setJournalEntries(
      journalEntries.map((j) =>
        j.id === id ? { ...j, ...updates } : j
      )
    );
  };

  const deleteJournalEntry = (id: string) => {
    setJournalEntries(journalEntries.filter((j) => j.id !== id));
  };

  return (
    <AppContext.Provider
      value={{
        trades,
        strategies,
        journalEntries,
        addTrade,
        updateTrade,
        deleteTrade,
        addStrategy,
        updateStrategy,
        deleteStrategy,
        addJournalEntry,
        updateJournalEntry,
        deleteJournalEntry,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error("useApp must be used within an AppProvider");
  }
  return context;
}
