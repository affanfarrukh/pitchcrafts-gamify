import React from "react";
import Link from "next/link";
import { PlaceholderAvatar } from "@/components/game/PlaceholderAvatar";

export default function GameLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Game App Navigation Bar */}
      <header className="border-b-2 border-border bg-surface px-4 py-3 shadow-hard-sm sticky top-0 z-40">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-6">
            <Link href="/app/dashboard" className="flex items-center space-x-2">
              <PlaceholderAvatar
                name="AttendancePro"
                size="sm"
                bgColor="purple"
              />
              <span className="font-extrabold text-base tracking-tight hidden sm:inline-block">
                Pitchcrafts Gamify
              </span>
            </Link>
            <nav className="flex items-center space-x-4 text-xs font-bold">
              <Link
                href="/app/dashboard"
                className="hover:text-purple transition-colors py-1 px-2 rounded-lg hover:bg-muted"
              >
                Dashboard
              </Link>
              <Link
                href="/app/map"
                className="hover:text-purple transition-colors py-1 px-2 rounded-lg hover:bg-muted"
              >
                World Map
              </Link>
              <Link
                href="/app/play"
                className="hover:text-purple transition-colors py-1 px-2 rounded-lg hover:bg-muted"
              >
                Active Mission
              </Link>
            </nav>
          </div>
          <div className="flex items-center space-x-3 text-xs font-extrabold">
            <span className="bg-yellow px-2.5 py-1 rounded-full border border-border">
              Level 1
            </span>
            <Link href="/" className="hover:text-purple transition-colors">
              Exit Game
            </Link>
          </div>
        </div>
      </header>

      {/* Main Game Shell Container */}
      <main className="flex-1 py-6">{children}</main>
    </div>
  );
}
