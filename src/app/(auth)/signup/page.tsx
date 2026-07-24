"use client";

import Link from "next/link";
import { GameCard } from "@/components/game/GameCard";
import { PrimaryButton } from "@/components/game/PrimaryButton";
import { Input } from "@/components/ui/input";
import { PlaceholderAvatar } from "@/components/game/PlaceholderAvatar";

export default function SignupPage() {
  return (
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
          Start your SaaS Attendance Startup simulation with ₹10,00,000 initial
          capital.
        </p>
      </div>

      <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
        <div className="space-y-1">
          <label
            htmlFor="signup-name"
            className="text-xs font-bold uppercase tracking-wider text-foreground block"
          >
            Founder Name
          </label>
          <Input id="signup-name" type="text" placeholder="Alex Founder" />
        </div>

        <div className="space-y-1">
          <label
            htmlFor="signup-email"
            className="text-xs font-bold uppercase tracking-wider text-foreground block"
          >
            Email Address
          </label>
          <Input
            id="signup-email"
            type="email"
            placeholder="alex@startup.com"
          />
        </div>

        <div className="space-y-1">
          <label
            htmlFor="signup-password"
            className="text-xs font-bold uppercase tracking-wider text-foreground block"
          >
            Password
          </label>
          <Input id="signup-password" type="password" placeholder="••••••••" />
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
  );
}
