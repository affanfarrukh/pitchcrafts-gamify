import React from "react";
import { cn } from "@/lib/utils";

interface MetricCardProps {
  label: string;
  value: string | number;
  change?: string;
  isPositive?: boolean;
  accentColor?: "purple" | "yellow" | "sky" | "green" | "orange";
  className?: string;
}

export function MetricCard({
  label,
  value,
  change,
  isPositive,
  accentColor = "sky",
  className,
}: MetricCardProps) {
  const accentBorderStyles = {
    purple: "border-l-purple",
    yellow: "border-l-yellow",
    sky: "border-l-sky",
    green: "border-l-green",
    orange: "border-l-orange",
  };

  return (
    <div
      className={cn(
        "bg-surface border-2 border-border border-l-8 rounded-xl p-4 shadow-hard-sm",
        accentBorderStyles[accentColor],
        className
      )}
    >
      <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
        {label}
      </p>
      <div className="flex items-baseline justify-between mt-1">
        <p className="text-xl font-extrabold tracking-tight">{value}</p>
        {change && (
          <span
            className={cn(
              "text-xs font-bold px-1.5 py-0.5 rounded border border-border",
              isPositive
                ? "bg-green text-foreground"
                : "bg-orange text-foreground"
            )}
          >
            {change}
          </span>
        )}
      </div>
    </div>
  );
}
