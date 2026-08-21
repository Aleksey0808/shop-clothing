import { clsx } from "clsx";
import type { ComponentPropsWithoutRef } from "react";

export function Field({
  label,
  className,
  ...props
}: { label: string; className?: string } & ComponentPropsWithoutRef<"input">) {
  return (
    <label className={clsx("flex flex-col gap-1.5", className)}>
      <span className="text-sm font-medium">{label}</span>
      <input
        {...props}
        className="h-11 rounded-lg border border-border bg-bg-elevated px-3.5 text-sm outline-none transition-colors focus-visible:border-accent"
      />
    </label>
  );
}
