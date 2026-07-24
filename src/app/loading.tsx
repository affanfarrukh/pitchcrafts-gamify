import { AppContainer } from "@/components/layout/AppContainer";
import { Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
  return (
    <AppContainer className="space-y-6 py-12">
      <div className="space-y-2 text-center max-w-md mx-auto">
        <Skeleton className="h-8 w-3/4 mx-auto" />
        <Skeleton className="h-4 w-1/2 mx-auto" />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6">
        <Skeleton className="h-48 w-full rounded-2xl" />
        <Skeleton className="h-48 w-full rounded-2xl" />
        <Skeleton className="h-48 w-full rounded-2xl" />
      </div>
    </AppContainer>
  );
}
