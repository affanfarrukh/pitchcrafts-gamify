"use client";

import Link from "next/link";
import { AppContainer } from "@/components/layout/AppContainer";
import { GameCard } from "@/components/game/GameCard";
import { PrimaryButton } from "@/components/game/PrimaryButton";
import { Input } from "@/components/ui/input";
import { PlaceholderAvatar } from "@/components/game/PlaceholderAvatar";

export default function SignupPage() {
  return (
    <AppContainer className="min-h-screen flex items-center justify-center py-12">
      <GameCard className="max-w-md w-full p-8 space-y-6 border-4">
        <div className="text-center space-y-2">
          <PlaceholderAvatar
            name="New Founder"
            size="lg"
            bgColor="yellow"
            className="mx-auto"
          />
          <h1 className="text-2xl font-black tracking-tight">
            Create Founder Account
          </h1>
          <p className="text-xs text-muted-foreground">
            Start your SaaS Attendance Startup simulation with ₹10,00,000
            initial capital.
          </p>
        </div>

        <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
          <div className="space-y-1">
            <label className="text-xs font-bold uppercase tracking-wider text-foreground">
              Founder Name
            </label>
            <Input type="text" placeholder="Alex Founder" />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold uppercase tracking-wider text-foreground">
              Email Address
            </label>
            <Input type="email" placeholder="alex@startup.com" />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold uppercase tracking-wider text-foreground">
              Password
            </label>
            <Input type="password" placeholder="••••••••" />
          </div>

          <PrimaryButton type="button" className="w-full mt-2">
            Create Account & Launch Startup
          </PrimaryButton>
        </form>

        <div className="text-center text-xs text-muted-foreground pt-2">
          Already registered?{" "}
          <Link href="/login" className="font-bold text-purple underline">
            Log in here
          </Link>
        </div>
      </GameCard>
    </AppContainer>
  );
}
