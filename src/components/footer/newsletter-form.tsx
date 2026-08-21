"use client";

import { useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check } from "lucide-react";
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
            className="flex max-w-sm items-end gap-3 border-b border-current/30 pb-2"
          >
            <input
              type="email"
              required
              placeholder={t("home.newsletter.placeholder")}
              className="w-full bg-transparent text-sm outline-none placeholder:opacity-50"
            />
            <button
              type="submit"
              className="shrink-0 whitespace-nowrap text-sm font-medium underline decoration-1 underline-offset-4 opacity-80 transition-opacity hover:opacity-100"
            >
              {t("home.newsletter.cta")}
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
