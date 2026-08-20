import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface MarqueeProps {
  children: ReactNode;
  reverse?: boolean;
  duration?: string;
  className?: string;
}

/** Seamless infinite marquee: the track is duplicated and shifted -50%. */
export function Marquee({
  children,
  reverse = false,
  duration = "40s",
  className,
}: MarqueeProps) {
  return (
    <div className={cn("group/marquee marquee-mask overflow-hidden", className)}>
      <div
        className={cn(
          "flex w-max",
          reverse ? "animate-marquee-reverse" : "animate-marquee",
        )}
        style={{ ["--marquee-duration" as string]: duration }}
      >
        <div className="flex shrink-0">{children}</div>
        <div className="flex shrink-0" aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  );
}
