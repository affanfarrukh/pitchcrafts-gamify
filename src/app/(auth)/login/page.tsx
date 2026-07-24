"use client";

import Link from "next/link";
import { GameCard } from "@/components/game/GameCard";
import { PrimaryButton } from "@/components/game/PrimaryButton";
import { Input } from "@/components/ui/input";
import { PlaceholderAvatar } from "@/components/game/PlaceholderAvatar";

export default function LoginPage() {
  return (
    <GameCard className="max-w-md w-full p-8 space-y-6 border-4">
      <div className="text-center space-y-2">
        <PlaceholderAvatar
          name="Founder Login"
          size="lg"
          bgColor="purple"
          className="mx-auto"
        />
        <h1 className="text-2xl font-black tracking-tight">
          Log In to Pitchcrafts Gamify
        </h1>
        <p className="text-xs text-muted-foreground">
          Continue your startup simulation journey. (Foundation placeholder
          only)
        </p>
      </div>

      <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
        <div className="space-y-1">
          <label
            htmlFor="login-email"
            className="text-xs font-bold uppercase tracking-wider text-foreground block"
          >
            Email Address
          </label>
          <Input
            id="login-email"
            type="email"
            placeholder="founder@startup.com"
          />
        </div>

        <div className="space-y-1">
          <label
            htmlFor="login-password"
            className="text-xs font-bold uppercase tracking-wider text-foreground block"
          >
            Password
          </label>
          <Input id="login-password" type="password" placeholder="••••••••" />
        </div>

        <PrimaryButton type="button" className="w-full mt-2">
          Enter Game (Placeholder)
        </PrimaryButton>
      </form>

      <div className="text-center text-xs text-muted-foreground pt-2">
        Don&apos;t have a founder account?{" "}
        <Link href="/signup" className="font-bold text-purple underline">
          Sign up here
        </Link>
      </div>
    </GameCard>
  );
}
