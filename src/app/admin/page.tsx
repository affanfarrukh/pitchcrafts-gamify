import Link from "next/link";
import { AppContainer } from "@/components/layout/AppContainer";
import { GameCard } from "@/components/game/GameCard";
import { SectionHeading } from "@/components/game/SectionHeading";
import { Badge } from "@/components/ui/badge";

export default function AdminDashboardPage() {
  return (
    <AppContainer className="space-y-6">
      <div className="flex items-center justify-between border-b-2 border-border pb-4">
        <SectionHeading
          title="Admin Content Management"
          subtitle="Curriculum, mission content, and challenge configuration foundation"
          badge="Admin Portal"
          badgeColor="orange"
        />
        <Link
          href="/"
          className="bg-surface hover:bg-muted text-foreground font-semibold py-2 px-4 rounded-xl border-2 border-border shadow-hard-sm text-xs transition-all duration-150 active:translate-y-0.5 active:shadow-none"
        >
          Back to Home
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <GameCard className="space-y-3">
          <Badge variant="default">Worlds & Concepts</Badge>
          <h3 className="font-extrabold text-lg">Manage Worlds</h3>
          <p className="text-xs text-muted-foreground">
            Configure learning worlds, concept definitions, TAM/SAM
            prerequisites, and boss unlocks.
          </p>
        </GameCard>

        <GameCard className="space-y-3">
          <Badge variant="secondary">Missions</Badge>
          <h3 className="font-extrabold text-lg">Mission Editor</h3>
          <p className="text-xs text-muted-foreground">
            Author mission steps, situation descriptions, option arrays, correct
            answers, and explanations.
          </p>
        </GameCard>

        <GameCard className="space-y-3">
          <Badge variant="sky">Consequences</Badge>
          <h3 className="font-extrabold text-lg">Consequence Rules</h3>
          <p className="text-xs text-muted-foreground">
            Set metric delta rules (cash, burn, runway, morale, quality) and
            reward XP/coin payouts.
          </p>
        </GameCard>
      </div>
    </AppContainer>
  );
}
