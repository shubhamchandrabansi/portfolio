import Image from "next/image";
import { cn } from "@/lib/utils";

export function PortraitFrame({
  src,
  alt,
  initials,
  className,
  priority,
}: {
  src: string | null;
  alt: string;
  initials: string;
  className?: string;
  priority?: boolean;
}) {
  return (
    <div
      className={cn(
        "relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-border bg-bg-secondary",
        className,
      )}
    >
      {src ? (
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes="(min-width: 1024px) 480px, 90vw"
          className="object-cover"
        />
      ) : (
        <div className="bg-grid absolute inset-0 flex items-center justify-center">
          <div className="absolute inset-0 bg-gradient-to-t from-bg via-transparent to-transparent" />
          <span className="relative font-heading text-7xl font-medium tracking-tight text-text-secondary">
            {initials}
          </span>
          <span className="absolute bottom-4 left-4 right-4 font-mono text-[10px] uppercase tracking-[0.15em] text-text-muted">
            Photo placeholder — add public/images/profile
          </span>
        </div>
      )}
    </div>
  );
}
