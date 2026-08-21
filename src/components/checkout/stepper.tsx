"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { clsx } from "clsx";

export function Stepper({ steps, current }: { steps: string[]; current: number }) {
  return (
    <ol className="flex items-center gap-2 sm:gap-4">
      {steps.map((label, i) => (
        <li key={label} className="flex flex-1 items-center gap-2 sm:gap-4">
          <div className="flex items-center gap-2">
            <span
              className={clsx(
                "relative flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-semibold transition-colors",
                i < current ? "bg-accent text-accent-foreground" : i === current ? "bg-fg text-bg" : "bg-surface-hover text-fg-muted"
              )}
            >
              {i < current ? <Check className="h-4 w-4" /> : i + 1}
            </span>
            <span className={clsx("hidden text-sm font-medium sm:inline", i <= current ? "text-fg" : "text-fg-muted")}>
              {label}
            </span>
          </div>
          {i < steps.length - 1 && (
            <div className="h-px flex-1 bg-border">
              <motion.div
                className="h-px bg-accent"
                initial={{ width: "0%" }}
                animate={{ width: i < current ? "100%" : "0%" }}
                transition={{ duration: 0.3 }}
              />
            </div>
          )}
        </li>
      ))}
    </ol>
  );
}
