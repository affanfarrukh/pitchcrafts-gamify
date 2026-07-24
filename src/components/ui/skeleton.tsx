import { cn } from "@/lib/utils";

function Skeleton({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "animate-pulse rounded-xl bg-muted border-2 border-border/20",
        className
      )}
      {...props}
    />
  );
}

export { Skeleton };
