"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Cookie } from "lucide-react";
import { useCookieConsent } from "@/lib/cookie-consent-context";
import { useLocale } from "@/lib/i18n/context";
import { Button } from "@/components/ui/button";

export function CookieConsentBanner() {
  const { visible, accept, decline } = useCookieConsent();
  const { t } = useLocale();

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="dialog"
          aria-live="polite"
          aria-label={t("cookieConsent.title")}
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: "tween", duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none fixed inset-x-0 bottom-0 z-[95] flex justify-center px-4 pb-4 sm:px-6 sm:pb-6"
        >
          <div className="pointer-events-auto flex w-full max-w-3xl flex-col gap-4 rounded-2xl border border-border bg-bg-elevated p-5 shadow-2xl sm:flex-row sm:items-center sm:p-6">
            <span className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent-soft text-accent sm:flex">
              <Cookie className="h-5 w-5" />
            </span>
            <div className="flex-1">
              <p className="font-display text-lg">{t("cookieConsent.title")}</p>
              <p className="mt-1 text-sm leading-relaxed text-fg-muted">
                {t("cookieConsent.body")}{" "}
                <Link href="/legal/cookies" className="underline underline-offset-2 hover:text-fg">
                  {t("legal.cookies")}
                </Link>
              </p>
            </div>
            <div className="flex shrink-0 gap-3">
              <Button variant="outline" size="sm" onClick={decline}>
                {t("cookieConsent.decline")}
              </Button>
              <Button size="sm" onClick={accept}>
                {t("cookieConsent.accept")}
              </Button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
