import React from "react";
import { cn } from "@/lib/utils";

interface PlaceholderAvatarProps {
  name?: string;
  size?: "sm" | "md" | "lg";
  bgColor?: "purple" | "yellow" | "sky" | "green" | "orange";
  className?: string;
}

export function PlaceholderAvatar({
  name = "Founder",
  size = "md",
  bgColor = "purple",
  className,
}: PlaceholderAvatarProps) {
  const sizeStyles = {
    sm: "w-8 h-8 text-xs border",
    md: "w-12 h-12 text-sm border-2",
    lg: "w-16 h-16 text-lg border-2",
  };

  const bgStyles = {
    purple: "bg-purple text-white",
    yellow: "bg-yellow text-foreground",
    sky: "bg-sky text-foreground",
    green: "bg-green text-foreground",
    orange: "bg-orange text-foreground",
  };

  const initials = name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  return (
    <div
      className={cn(
        "rounded-full font-black border-border shadow-hard-sm flex items-center justify-center select-none uppercase tracking-wider",
        sizeStyles[size],
        bgStyles[bgColor],
        className
      )}
      aria-label={`Cartoon avatar placeholder for ${name}`}
      role="img"
    >
      <span>{initials}</span>
    </div>
  );
}
