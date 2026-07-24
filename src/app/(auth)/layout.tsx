import React from "react";
import Link from "next/link";
import { PlaceholderAvatar } from "@/components/game/PlaceholderAvatar";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-background flex flex-col justify-between">
      <header className="border-b-2 border-border bg-surface px-4 py-3 shadow-hard-sm">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <Link href="/" className="flex items-center space-x-3 group">
            <PlaceholderAvatar
              name="Pitchcrafts Gamify"
              bgColor="purple"
              size="sm"
            />
            <span className="font-extrabold text-lg tracking-tight group-hover:text-purple transition-colors">
              Pitchcrafts Gamify
            </span>
          </Link>
          <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground bg-muted px-2.5 py-1 rounded-full border border-border">
            Founder Portal
          </span>
        </div>
      </header>
      <main className="flex-1 flex items-center justify-center p-4">
        {children}
      </main>
      <footer className="border-t-2 border-border bg-surface py-4 text-center text-xs text-muted-foreground">
        Pitchcrafts Gamify — Fictional Startup Simulation
      </footer>
    </div>
  );
}
