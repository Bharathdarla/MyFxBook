export interface Trade {
  id: string;
  symbol: string;
  entryPrice: number;
  exitPrice: number;
  quantity: number;
  direction: "long" | "short";
  entryDate: Date;
  exitDate: Date;
  profitLoss: number;
  profitLossPercent: number;
  status: "open" | "closed";
  notes: string;
  strategyId: string;
  screenshot?: string;
  riskRewardRatio: number;
}

export interface Strategy {
  id: string;
  name: string;
  description: string;
  color: string;
  trades: Trade[];
}

export interface JournalEntry {
  id: string;
  date: Date;
  title: string;
  content: string;
  mood: "great" | "good" | "neutral" | "bad" | "terrible";
  lessons: string[];
  screenshot?: string;
}

export interface PerformanceMetrics {
  totalTrades: number;
  winningTrades: number;
  losingTrades: number;
  winRate: number;
  totalProfitLoss: number;
  averageWin: number;
  averageLoss: number;
  profitFactor: number;
  largestWin: number;
  largestLoss: number;
  drawdown: number;
  returnOnRisk: number;
}

export interface DashboardData {
  trades: Trade[];
  strategies: Strategy[];
  journalEntries: JournalEntry[];
  metrics: PerformanceMetrics;
}

export interface UserSession {
  id: string;
  email: string;
  name: string;
  loginTime: Date;
}
