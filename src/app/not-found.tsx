import Link from "next/link";
import { AppContainer } from "@/components/layout/AppContainer";
import { GameCard } from "@/components/game/GameCard";
import { PrimaryButton } from "@/components/game/PrimaryButton";

export default function NotFound() {
  return (
    <AppContainer>
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center p-4">
        <GameCard className="max-w-md w-full p-8 space-y-6 border-4">
          <div className="inline-block bg-yellow text-foreground text-4xl font-extrabold px-4 py-2 rounded-xl border-2 border-border shadow-hard-sm">
            404
          </div>
          <h1 className="text-2xl font-bold">Lost in the Startup Ecosystem?</h1>
          <p className="text-muted-foreground text-sm">
            The milestone or mission route you are looking for does not exist or
            has moved.
          </p>
          <Link href="/" passHref>
            <PrimaryButton className="w-full">Return Home</PrimaryButton>
          </Link>
        </GameCard>
      </div>
    </AppContainer>
  );
}
