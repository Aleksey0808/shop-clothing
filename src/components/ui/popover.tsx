"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { clsx } from "clsx";
import { useClickOutside } from "@/lib/use-click-outside";

export function Popover({
  label,
  trigger,
  children,
  panelClassName,
}: {
  label: string;
  trigger: React.ReactNode;
  children: (close: () => void) => React.ReactNode;
  panelClassName?: string;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useClickOutside(ref, () => setOpen(false), open);

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={label}
        onClick={() => setOpen((o) => !o)}
        className="flex h-9 items-center gap-1 rounded-full px-3 text-sm font-medium text-fg-muted transition-colors hover:bg-surface-hover hover:text-fg"
      >
        {trigger}
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.15, ease: "easeOut" }}
            role="listbox"
            className={clsx(
              "absolute right-0 z-50 mt-2 min-w-[9rem] overflow-hidden rounded-sm border border-border bg-bg-elevated py-1 shadow-xl",
              panelClassName
            )}
          >
            {children(() => setOpen(false))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function PopoverOption({
  active,
  onClick,
  children,
}: {
  active?: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      role="option"
      aria-selected={active}
      onClick={onClick}
      className={clsx(
        "flex w-full items-center justify-between gap-4 px-3.5 py-2 text-left text-sm transition-colors hover:bg-surface-hover",
        active ? "text-accent" : "text-fg"
      )}
    >
      {children}
    </button>
  );
}
