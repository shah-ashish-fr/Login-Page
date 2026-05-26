import { LoaderCircle } from "lucide-react";

import { cn } from "@/utils/cn";

type LoaderSize = "sm" | "md" | "lg";

interface LoaderProps {
  className?: string;
  label?: string;
  size?: LoaderSize;
}

const sizeClasses: Record<LoaderSize, string> = {
  sm: "size-4",
  md: "size-5",
  lg: "size-6",
};

export function Loader({ className, label = "Loading", size = "md" }: LoaderProps) {
  return (
    <span
      aria-label={label}
      className={cn("inline-flex items-center justify-center", className)}
      role="status"
    >
      <LoaderCircle
        aria-hidden="true"
        className={cn("animate-spin", sizeClasses[size])}
      />
      <span className="sr-only">{label}</span>
    </span>
  );
}
