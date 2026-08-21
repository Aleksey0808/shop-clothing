import { clsx } from "clsx";

const tones = {
  new: "bg-accent text-accent-foreground",
  bestseller: "bg-fg text-bg",
  limited: "bg-danger text-accent-foreground",
  neutral: "bg-surface-hover text-fg-muted",
};

export function Badge({ tone = "neutral", className, children }: { tone?: keyof typeof tones; className?: string; children: React.ReactNode }) {
  return (
    <span className={clsx("inline-flex items-center rounded-full px-2.5 py-1 text-[0.65rem] font-semibold uppercase tracking-wider", tones[tone], className)}>
      {children}
    </span>
  );
}
