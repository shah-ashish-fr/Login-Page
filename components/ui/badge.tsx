import type { HTMLAttributes } from "react";

import { cn } from "@/utils/cn";

type BadgeTone = "brand" | "success" | "warning" | "neutral";

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: BadgeTone;
}

const toneClasses: Record<BadgeTone, string> = {
  brand: "bg-brand/10 text-brand ring-brand/16",
  success: "bg-accent-strong/10 text-accent-strong ring-accent-strong/16",
  warning: "bg-warning/12 text-warning ring-warning/16",
  neutral: "bg-muted text-muted-foreground ring-border",
};

export function Badge({ className, tone = "neutral", ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold ring-1",
        toneClasses[tone],
        className,
      )}
      {...props}
    />
  );
}
