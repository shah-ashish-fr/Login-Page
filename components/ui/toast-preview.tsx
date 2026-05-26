import { CheckCircle2 } from "lucide-react";

export function ToastPreview() {
  return (
    <div className="flex items-start gap-3 rounded-2xl border border-white/70 bg-surface-strong p-4 shadow-soft backdrop-blur">
      <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-accent-strong/10 text-accent-strong">
        <CheckCircle2 aria-hidden="true" className="size-5" />
      </div>
      <div>
        <p className="text-sm font-semibold text-foreground">Workspace ready</p>
        <p className="mt-1 text-sm leading-5 text-muted-foreground">
          Toast styling is prepared for Day 2 feedback states.
        </p>
      </div>
    </div>
  );
}
