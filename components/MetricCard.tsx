"use client";

import { TrendingUp, TrendingDown } from "lucide-react";

interface MetricCardProps {
  label: string;
  value: string | number;
  unit?: string;
  trend?: number;
  icon?: React.ReactNode;
  className?: string;
}

export default function MetricCard({
  label,
  value,
  unit = "",
  trend,
  icon,
  className = "",
}: MetricCardProps) {
  const isPositive = trend !== undefined ? trend > 0 : false;
  const isNegative = trend !== undefined ? trend < 0 : false;

  return (
    <div
      className={`bg-card border border-card-border rounded-lg p-4 sm:p-6 ${className}`}
    >
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm text-muted mb-2">{label}</p>
          <div className="flex items-baseline gap-2">
            <p className="text-2xl sm:text-3xl font-bold">
              {value}
              {unit && <span className="text-sm ml-1">{unit}</span>}
            </p>
          </div>
          {trend !== undefined && (
            <div
              className={`flex items-center gap-1 mt-2 text-sm ${
                isPositive ? "text-success" : isNegative ? "text-danger" : ""
              }`}
            >
              {isPositive && <TrendingUp size={16} />}
              {isNegative && <TrendingDown size={16} />}
              {isPositive && <span>+{trend.toFixed(2)}%</span>}
              {isNegative && <span>{trend.toFixed(2)}%</span>}
            </div>
          )}
        </div>
        {icon && <div className="text-primary opacity-30">{icon}</div>}
      </div>
    </div>
  );
}
