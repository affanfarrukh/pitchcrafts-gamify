import Link from "next/link";
import { AppContainer } from "@/components/layout/AppContainer";
import { GameCard } from "@/components/game/GameCard";
import { SectionHeading } from "@/components/game/SectionHeading";
import { Badge } from "@/components/ui/badge";

const worlds = [
  {
    id: 1,
    name: "Problem Lab",
    description:
      "Identify real customer pain, TAM, SAM, and market validation.",
    status: "active",
    missions: 5,
    badgeColor: "purple" as const,
  },
  {
    id: 2,
    name: "Customer Street",
    description:
      "Conduct user interviews, persona mapping, and customer acquisition cost.",
    status: "locked",
    missions: 5,
    badgeColor: "yellow" as const,
  },
  {
    id: 3,
    name: "Market Arena",
    description:
      "Analyze competitors, value proposition, and product positioning.",
    status: "locked",
    missions: 5,
    badgeColor: "sky" as const,
  },
  {
    id: 4,
    name: "Money Room",
    description:
      "Calculate CAPEX, OPEX, unit economics, gross margins, and runway.",
    status: "locked",
    missions: 5,
    badgeColor: "green" as const,
  },
  {
    id: 5,
    name: "MVP Forge",
    description:
      "Prioritize features, build minimum viable product, and manage tech Debt.",
    status: "locked",
    missions: 5,
    badgeColor: "orange" as const,
  },
  {
    id: 6,
    name: "Sales Street",
    description:
      "Close first paying customers, manage sales pipeline, and scale revenue.",
    status: "locked",
    missions: 5,
    badgeColor: "purple" as const,
  },
];

export default function StartupMapPage() {
  return (
    <AppContainer className="space-y-8">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b-2 border-border">
        <div>
          <SectionHeading
            title="Startup World Map"
            subtitle="Navigate through the 6 learning worlds of Pitchcrafts Gamify"
            badge="6 Worlds"
            badgeColor="purple"
          />
        </div>
        <Link
          href="/app/dashboard"
          className="bg-surface hover:bg-muted text-foreground font-semibold py-2 px-4 rounded-xl border-2 border-border shadow-hard-sm text-xs transition-all duration-150 active:translate-y-0.5 active:shadow-none"
        >
          Back to Dashboard
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {worlds.map((world) => (
          <GameCard
            key={world.id}
            className={`space-y-4 flex flex-col justify-between ${
              world.status === "locked" ? "opacity-75 bg-muted/30" : "border-4"
            }`}
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black uppercase tracking-wider text-muted-foreground">
                  World 0{world.id}
                </span>
                <Badge
                  variant={world.status === "active" ? "default" : "outline"}
                >
                  {world.status}
                </Badge>
              </div>
              <h3 className="text-xl font-extrabold">{world.name}</h3>
              <p className="text-sm text-muted-foreground">
                {world.description}
              </p>
            </div>

            <div className="pt-4 border-t border-border/20 flex items-center justify-between">
              <span className="text-xs font-bold text-muted-foreground">
                {world.missions} Missions
              </span>
              {world.status === "active" ? (
                <Link
                  href="/app/play"
                  className="bg-purple hover:bg-purple-dark text-white font-bold py-1.5 px-3 rounded-xl border-2 border-border shadow-hard-sm text-xs transition-all duration-150 active:translate-y-0.5 active:shadow-none"
                >
                  Enter World
                </Link>
              ) : (
                <span className="text-xs font-bold text-muted-foreground bg-muted px-2.5 py-1 rounded-lg border border-border">
                  🔒 Locked
                </span>
              )}
            </div>
          </GameCard>
        ))}
      </div>
    </AppContainer>
  );
}
