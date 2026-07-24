import Link from "next/link";
import { AppContainer } from "@/components/layout/AppContainer";
import { GameCard } from "@/components/game/GameCard";
import { PrimaryButton } from "@/components/game/PrimaryButton";
import { OutlineButton } from "@/components/game/OutlineButton";
import { SectionHeading } from "@/components/game/SectionHeading";
import { PlaceholderAvatar } from "@/components/game/PlaceholderAvatar";

export default function MarketingLandingPage() {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col justify-between">
      {/* Navigation Header */}
      <header className="border-b-2 border-border bg-surface px-4 py-3 shadow-hard-sm">
        <AppContainer className="flex items-center justify-between py-0">
          <div className="flex items-center space-x-3">
            <PlaceholderAvatar
              name="Pitchcrafts Gamify"
              bgColor="purple"
              size="sm"
            />
            <span className="font-extrabold text-lg sm:text-xl tracking-tight">
              Pitchcrafts Gamify
            </span>
          </div>
          <div className="flex items-center space-x-3">
            <Link href="/login" passHref>
              <OutlineButton className="py-1.5 px-3 text-xs sm:text-sm">
                Log In
              </OutlineButton>
            </Link>
            <Link href="/signup" passHref>
              <PrimaryButton className="py-1.5 px-3 text-xs sm:text-sm">
                Start Playing
              </PrimaryButton>
            </Link>
          </div>
        </AppContainer>
      </header>

      {/* Hero Section */}
      <main className="flex-1">
        <AppContainer className="space-y-10 py-12">
          <div className="text-center space-y-4 max-w-3xl mx-auto">
            <span className="inline-block bg-yellow text-foreground px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider border-2 border-border shadow-hard-sm">
              Gamified Startup Learning
            </span>
            <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
              Master Startup Fundamentals through Realistic Simulation
            </h1>
            <p className="text-muted-foreground text-base sm:text-lg max-w-2xl mx-auto font-medium">
              Not a traditional course website. Run a simulated startup, make
              decisions, experience real consequences, earn Founder XP, and
              level up your venture.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
              <Link href="/signup" passHref>
                <PrimaryButton className="text-base px-6 py-3">
                  Launch Your Startup
                </PrimaryButton>
              </Link>
              <Link href="/app/dashboard" passHref>
                <OutlineButton className="text-base px-6 py-3">
                  Explore Demo Dashboard
                </OutlineButton>
              </Link>
            </div>
          </div>

          {/* Core Loop Section */}
          <section className="space-y-6">
            <SectionHeading
              title="The Core Gameplay Loop"
              subtitle="Every mission follows realistic startup feedback dynamics"
              badge="Game Mechanics"
              badgeColor="sky"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              <GameCard className="space-y-2 border-l-8 border-l-purple">
                <span className="text-xs font-black text-purple uppercase">
                  1. Situation
                </span>
                <h3 className="font-extrabold text-lg">Realistic Challenges</h3>
                <p className="text-sm text-muted-foreground">
                  Face real-world scenarios: burn rates, customer interviews,
                  pricing decisions, and co-founder conflicts.
                </p>
              </GameCard>
              <GameCard className="space-y-2 border-l-8 border-l-yellow">
                <span className="text-xs font-black text-yellow-dark uppercase">
                  2. Action
                </span>
                <h3 className="font-extrabold text-lg">Interactive Choices</h3>
                <p className="text-sm text-muted-foreground">
                  Make high-stakes business choices using calculations,
                  categorisation, and resource allocation.
                </p>
              </GameCard>
              <GameCard className="space-y-2 border-l-8 border-l-green">
                <span className="text-xs font-black text-green-dark uppercase">
                  3. Consequence
                </span>
                <h3 className="font-extrabold text-lg">
                  Server-Authoritative Impact
                </h3>
                <p className="text-sm text-muted-foreground">
                  See instant updates to cash, burn rate, morale, product
                  quality, and runway.
                </p>
              </GameCard>
            </div>
          </section>

          {/* Worlds Preview Placeholder */}
          <section className="space-y-6">
            <SectionHeading
              title="6 Learning Worlds"
              subtitle="Progress through six structured startup worlds"
              badge="Curriculum"
              badgeColor="green"
            />
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
              {[
                "Problem Lab",
                "Customer Street",
                "Market Arena",
                "Money Room",
                "MVP Forge",
                "Sales Street",
              ].map((world, idx) => (
                <GameCard
                  key={world}
                  className="text-center p-4 space-y-2 flex flex-col justify-between"
                >
                  <div className="w-10 h-10 mx-auto rounded-full bg-muted border-2 border-border flex items-center justify-center font-black text-sm">
                    0{idx + 1}
                  </div>
                  <span className="font-extrabold text-xs sm:text-sm block">
                    {world}
                  </span>
                </GameCard>
              ))}
            </div>
          </section>
        </AppContainer>
      </main>

      {/* Footer */}
      <footer className="border-t-2 border-border bg-surface py-6 px-4">
        <AppContainer className="flex flex-col sm:flex-row items-center justify-between text-xs text-muted-foreground py-0 gap-4">
          <p>© 2026 Pitchcrafts Gamify. All rights reserved.</p>
          <div className="flex space-x-4 font-bold">
            <Link href="/app/dashboard">Dashboard</Link>
            <Link href="/app/map">World Map</Link>
            <Link href="/admin">Admin</Link>
          </div>
        </AppContainer>
      </footer>
    </div>
  );
}
