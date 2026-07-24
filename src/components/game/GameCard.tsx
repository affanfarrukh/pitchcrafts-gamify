import React from "react";
import { cn } from "@/lib/utils";

interface GameCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  variant?: "default" | "highlight" | "dark";
}

export function GameCard({
  children,
  className,
  variant = "default",
  ...props
}: GameCardProps) {
  const variantStyles = {
    default: "bg-surface border-2 border-border text-foreground shadow-hard",
    highlight: "bg-yellow border-2 border-border text-foreground shadow-hard",
    dark: "bg-foreground border-2 border-border text-background shadow-hard",
  };

  return (
    <div
      className={cn(
        "rounded-2xl p-5 transition-transform duration-150",
        variantStyles[variant],
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
