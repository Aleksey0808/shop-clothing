import { clsx } from "clsx";
import Link from "next/link";
import type { ComponentPropsWithoutRef } from "react";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full text-sm font-medium tracking-wide transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:opacity-50 disabled:pointer-events-none active:scale-[0.97]";

const variants = {
  primary: "bg-accent text-accent-foreground hover:brightness-110 shadow-[0_1px_0_0_rgba(0,0,0,0.08)]",
  secondary: "bg-fg text-bg hover:opacity-85",
  outline: "border border-border text-fg hover:bg-surface-hover",
  ghost: "text-fg hover:bg-surface-hover",
};

const sizes = {
  sm: "h-9 px-4",
  md: "h-11 px-6",
  lg: "h-[3.25rem] px-8 text-base",
};

interface ButtonOwnProps {
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
  className?: string;
}

type ButtonProps = ButtonOwnProps & ComponentPropsWithoutRef<"button">;
type LinkButtonProps = ButtonOwnProps & ComponentPropsWithoutRef<typeof Link>;

export function Button({ variant = "primary", size = "md", className, ...props }: ButtonProps) {
  return <button className={clsx(base, variants[variant], sizes[size], className)} {...props} />;
}

export function LinkButton({ variant = "primary", size = "md", className, ...props }: LinkButtonProps) {
  return <Link className={clsx(base, variants[variant], sizes[size], className)} {...props} />;
}
