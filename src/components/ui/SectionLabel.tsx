import { cn } from "@/lib/utils";

export function SectionLabel({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("flex items-center gap-3", className)}>
      <span className="h-px w-6 bg-accent" />
      <span className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
        {children}
      </span>
    </div>
  );
}
