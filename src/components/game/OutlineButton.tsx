import React from "react";
import { cn } from "@/lib/utils";

interface OutlineButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
}

export function OutlineButton({
  children,
  className,
  disabled,
  ...props
}: OutlineButtonProps) {
  return (
    <button
      disabled={disabled}
      className={cn(
        "bg-surface hover:bg-muted text-foreground font-semibold py-2.5 px-5 rounded-xl border-2 border-border shadow-hard-sm transition-all duration-150 active:translate-y-0.5 active:shadow-none focus:outline-none focus:ring-2 focus:ring-foreground focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed",
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}
