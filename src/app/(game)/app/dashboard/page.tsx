import Link from "next/link";
import { AppContainer } from "@/components/layout/AppContainer";
import { GameCard } from "@/components/game/GameCard";
import { MetricCard } from "@/components/game/MetricCard";
import { SectionHeading } from "@/components/game/SectionHeading";
import { PlaceholderAvatar } from "@/components/game/PlaceholderAvatar";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";

export default function StartupDashboardPage() {
  return (
    <AppContainer className="space-y-8">
      {/* Header */}
      <header className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b-2 border-border">
        <div className="flex items-center space-x-3">
          <PlaceholderAvatar name="Affan Farrukh" size="lg" bgColor="purple" />
          <div>
            <div className="flex items-center space-x-2">
              <h1 className="text-xl sm:text-2xl font-black">
                AttendancePro SaaS
              </h1>
              <Badge variant="secondary">Founder Level 1</Badge>
            </div>
            <p className="text-xs text-muted-foreground">
              Small Indian Business Attendance App Simulation
            </p>
          </div>
        </div>
        <div className="flex items-center space-x-3 w-full sm:w-auto">
          <Link
            href="/app/map"
            className="w-full sm:w-auto text-center bg-surface hover:bg-muted text-foreground font-semibold py-2 px-4 rounded-xl border-2 border-border shadow-hard-sm text-xs transition-all duration-150 active:translate-y-0.5 active:shadow-none"
          >
            World Map
          </Link>
          <Link
            href="/app/play"
            className="w-full sm:w-auto text-center bg-purple hover:bg-purple-dark text-white font-bold py-2 px-4 rounded-xl border-2 border-border shadow-hard-sm text-xs transition-all duration-150 active:translate-y-0.5 active:shadow-none"
          >
            Continue Mission 1.1
          </Link>
        </div>
      </header>

      {/* Founder Stats & XP Bar */}
      <GameCard className="p-4 bg-surface space-y-3">
        <div className="flex items-center justify-between text-xs font-bold">
          <span>Founder XP: 0 / 100</span>
          <span>Founder Energy: 100 / 100</span>
        </div>
        <Progress value={0} max={100} indicatorColor="purple" />
      </GameCard>

      {/* Startup Metrics Grid */}
      <section className="space-y-4">
        <SectionHeading
          title="Startup Financial & Operational Metrics"
          subtitle="Initial simulation values"
          badge="Live State"
          badgeColor="sky"
        />
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          <MetricCard
            label="Bank Cash"
            value="₹10,00,000"
            accentColor="green"
          />
          <MetricCard label="Monthly Revenue" value="₹0" accentColor="purple" />
          <MetricCard
            label="Monthly Expenses"
            value="₹1,00,000"
            accentColor="orange"
          />
          <MetricCard label="Runway" value="10 Months" accentColor="yellow" />
          <MetricCard label="Paying Customers" value="0" accentColor="sky" />
          <MetricCard
            label="Team Morale"
            value="70 / 100"
            accentColor="purple"
          />
          <MetricCard
            label="Product Quality"
            value="10 / 100"
            accentColor="green"
          />
          <MetricCard
            label="Founder Energy"
            value="100 / 100"
            accentColor="yellow"
          />
        </div>
      </section>

      {/* Active Mission & World Card */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <GameCard className="md:col-span-2 space-y-4 border-l-8 border-l-purple">
          <div className="flex items-center justify-between">
            <Badge variant="default">Active Mission</Badge>
            <span className="text-xs font-bold text-muted-foreground">
              World 1: Problem Lab
            </span>
          </div>
          <h3 className="text-xl font-extrabold">
            Mission 1.1 — Identifying Small Business Pain
          </h3>
          <p className="text-sm text-muted-foreground">
            Shop owners in Jaipur struggle with manual attendance registers.
            Analyze the customer interviews to calculate the true operational
            cost of missed employee hours.
          </p>
          <div className="pt-2">
            <Link
              href="/app/play"
              className="inline-block bg-purple hover:bg-purple-dark text-white font-bold py-2.5 px-5 rounded-xl border-2 border-border shadow-hard-sm text-xs transition-all duration-150 active:translate-y-0.5 active:shadow-none"
            >
              Start Mission Challenge
            </Link>
          </div>
        </GameCard>

        {/* Milestone Summary */}
        <GameCard className="space-y-3 bg-muted/40">
          <h4 className="font-extrabold text-sm uppercase tracking-wider text-muted-foreground">
            Current Milestone
          </h4>
          <div className="space-y-2 text-xs">
            <p className="font-bold">Target: First 10 Beta Customers</p>
            <p className="text-muted-foreground">
              Unlock World 2 (Customer Street) after completing Problem Lab boss
              mission.
            </p>
          </div>
        </GameCard>
      </section>
    </AppContainer>
  );
}
