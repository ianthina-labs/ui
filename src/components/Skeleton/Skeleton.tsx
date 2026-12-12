import { cn } from "../../utils/cn";

export function Skeleton({
  className,
  width,
  height = 12,
}: {
  className?: string;
  width?: number | string;
  height?: number | string;
}) {
  return (
    <span
      className={cn("ia-skeleton", className)}
      style={{ width, height }}
      aria-hidden
    />
  );
}

export function SkeletonRows({ rows = 4 }: { rows?: number }) {
  return (
    <div className="ia-skeleton-rows" role="status" aria-label="Loading">
      {Array.from({ length: rows }).map((_, i) => (
        <Skeleton key={i} height={12} width={`${70 + ((i * 13) % 30)}%`} />
      ))}
    </div>
  );
}
