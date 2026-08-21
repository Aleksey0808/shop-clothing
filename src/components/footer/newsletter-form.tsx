"use client";

import { useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import { useLocale } from "@/lib/i18n/context";

export function NewsletterForm() {
  const { t } = useLocale();
  const [status, setStatus] = useState<"idle" | "done">("idle");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("done");
  }

  return (
    <div className="min-h-[2.75rem]">
      <AnimatePresence mode="wait">
        {status === "idle" ? (
          <motion.form
            key="form"
            exit={{ opacity: 0, y: -6 }}
            onSubmit={handleSubmit}
            className="flex max-w-sm items-center gap-2 rounded-full border border-border bg-surface pl-4 pr-1.5 py-1.5"
          >
            <input
              type="email"
              required
              placeholder={t("home.newsletter.placeholder")}
              className="w-full bg-transparent text-sm outline-none placeholder:text-fg-muted"
            />
            <button
              type="submit"
              aria-label={t("home.newsletter.cta")}
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent text-accent-foreground transition-transform active:scale-90"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </motion.form>
        ) : (
          <motion.p
            key="success"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-2 text-sm font-medium text-accent"
          >
            <Check className="h-4 w-4" /> {t("home.newsletter.success")}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}
