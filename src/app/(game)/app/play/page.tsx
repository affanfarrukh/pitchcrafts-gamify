import Link from "next/link";
import { AppContainer } from "@/components/layout/AppContainer";
import { GameCard } from "@/components/game/GameCard";
import { PrimaryButton } from "@/components/game/PrimaryButton";
import { OutlineButton } from "@/components/game/OutlineButton";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

export default function MissionPlayPage() {
  return (
    <AppContainer className="space-y-6 max-w-4xl">
      {/* Top Header */}
      <div className="flex items-center justify-between border-b-2 border-border pb-4">
        <div>
          <span className="text-xs font-black uppercase text-purple">
            World 1: Problem Lab
          </span>
          <h1 className="text-xl sm:text-2xl font-black">
            Mission 1.1: TAM vs SAM Calculation
          </h1>
        </div>
        <Link
          href="/app/dashboard"
          className="bg-surface hover:bg-muted text-foreground font-semibold py-2 px-4 rounded-xl border-2 border-border shadow-hard-sm text-xs transition-all duration-150 active:translate-y-0.5 active:shadow-none"
        >
          Exit Mission
        </Link>
      </div>

      {/* Progress Bar */}
      <div className="space-y-1">
        <div className="flex justify-between text-xs font-bold text-muted-foreground">
          <span>Step 2 of 5</span>
          <span>40% Completed</span>
        </div>
        <Progress value={40} max={100} indicatorColor="purple" />
      </div>

      {/* Situation Card */}
      <GameCard className="space-y-4 border-4">
        <Badge variant="sky">Situation & Decision</Badge>
        <h2 className="text-xl font-extrabold">
          Estimate the Total Addressable Market (TAM) for Small Businesses in
          Rajasthan
        </h2>
        <p className="text-sm text-foreground/80 leading-relaxed">
          Your co-founder claims there are 5,00,000 small retail shops in
          Rajasthan. If each shop is willing to pay ₹500/month for attendance
          management software, what is the annual TAM in INR?
        </p>

        {/* Interactive Choice Options Placeholder */}
        <div className="space-y-3 pt-2">
          {[
            "₹25,00,00,000 (₹25 Crore)",
            "₹300,00,00,000 (₹300 Crore)",
            "₹30,00,00,000 (₹30 Crore)",
            "₹50,00,00,000 (₹50 Crore)",
          ].map((option, idx) => (
            <button
              key={option}
              className="w-full text-left p-4 rounded-xl border-2 border-border bg-surface hover:bg-muted font-bold text-sm transition-all duration-150 flex items-center justify-between shadow-hard-sm"
            >
              <span>{option}</span>
              <span className="text-xs bg-muted px-2 py-0.5 rounded border border-border">
                Option {String.fromCharCode(65 + idx)}
              </span>
            </button>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-between pt-4 border-t border-border/20">
          <OutlineButton className="text-xs">Previous Step</OutlineButton>
          <PrimaryButton className="text-xs">
            Submit Choice (Server Validated)
          </PrimaryButton>
        </div>
      </GameCard>
    </AppContainer>
  );
}
