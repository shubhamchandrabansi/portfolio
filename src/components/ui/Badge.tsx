import { cn } from "@/lib/utils";

export function Badge({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md border border-border bg-bg-card px-3 py-1 text-xs font-mono text-text-secondary",
        className,
      )}
    >
      {children}
    </span>
  );
}
