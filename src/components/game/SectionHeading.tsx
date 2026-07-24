import React from "react";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  badge?: string;
  badgeColor?: "purple" | "yellow" | "sky" | "green" | "orange";
  className?: string;
}

export function SectionHeading({
  title,
  subtitle,
  badge,
  badgeColor = "purple",
  className,
}: SectionHeadingProps) {
  const badgeColorStyles = {
    purple: "bg-purple text-white",
    yellow: "bg-yellow text-foreground",
    sky: "bg-sky text-foreground",
    green: "bg-green text-foreground",
    orange: "bg-orange text-foreground",
  };

  return (
    <div className={cn("space-y-1 my-4", className)}>
      <div className="flex items-center space-x-2">
        {badge && (
          <span
            className={cn(
              "px-2.5 py-0.5 text-xs font-bold rounded-full border border-border uppercase tracking-wider",
              badgeColorStyles[badgeColor]
            )}
          >
            {badge}
          </span>
        )}
        <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight">
          {title}
        </h2>
      </div>
      {subtitle && <p className="text-sm text-muted-foreground">{subtitle}</p>}
    </div>
  );
}
