"use client";

import { useState, type FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Mail, Clock } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/checkout/field";
import { useLocale } from "@/lib/i18n/context";

export default function ContactPage() {
  const { t } = useLocale();
  const [sent, setSent] = useState(false);

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setSent(true);
  }

  return (
    <Container className="py-16 sm:py-20">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
        <div>
          <h1 className="font-display text-3xl sm:text-4xl">{t("contact.title")}</h1>
          <p className="mt-3 max-w-sm text-fg-muted">{t("contact.body")}</p>

          <div className="mt-8 flex flex-col gap-5 text-sm">
            <div className="flex items-center gap-3">
              <Mail className="h-4 w-4 text-accent" />
              <div>
                <p className="text-fg-muted">{t("contact.email")}</p>
                <p className="font-medium">support@coltsupply.example</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Clock className="h-4 w-4 text-accent" />
              <div>
                <p className="text-fg-muted">{t("contact.hours")}</p>
                <p className="font-medium">{t("contact.hoursValue")}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-border bg-surface p-6 sm:p-8">
          <AnimatePresence mode="wait">
            {sent ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-col items-center gap-3 py-10 text-center"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-accent text-accent-foreground">
                  <Check className="h-6 w-6" />
                </span>
                <p className="font-display text-xl">{t("contact.formSuccess")}</p>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={handleSubmit}
                className="flex flex-col gap-4"
              >
                <Field label={t("contact.formName")} required />
                <Field label={t("contact.formEmail")} type="email" required />
                <label className="flex flex-col gap-1.5">
                  <span className="text-sm font-medium">{t("contact.formMessage")}</span>
                  <textarea
                    required
                    rows={5}
                    className="resize-none rounded-lg border border-border bg-bg-elevated px-3.5 py-3 text-sm outline-none transition-colors focus-visible:border-accent"
                  />
                </label>
                <Button type="submit" size="lg" className="mt-2 self-start">
                  {t("contact.formSubmit")}
                </Button>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </div>
    </Container>
  );
}
