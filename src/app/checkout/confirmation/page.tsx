"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { Container } from "@/components/ui/container";
import { LinkButton } from "@/components/ui/button";
import { useLocale } from "@/lib/i18n/context";
import { formatMoney, type Currency } from "@/lib/currency/rates";

interface LastOrder {
  orderNumber: string;
  email: string;
  totalUSD: number;
  currency: Currency;
}

export default function ConfirmationPage() {
  const { t } = useLocale();
  const [order, setOrder] = useState<LastOrder | null>(null);

  useEffect(() => {
    try {
      const raw = window.sessionStorage.getItem("colt-last-order");
      // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time read of the order placed just before this navigation
      if (raw) setOrder(JSON.parse(raw));
    } catch {
      // no session data available — the generic confirmation below still applies
    }
  }, []);

  return (
    <Container className="flex flex-col items-center py-20 text-center sm:py-28">
      <motion.div
        initial={{ scale: 0.6, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 300, damping: 18 }}
        className="flex h-16 w-16 items-center justify-center rounded-full bg-accent text-accent-foreground"
      >
        <Check className="h-8 w-8" />
      </motion.div>

      <p className="mt-6 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
        {t("checkout.confirmation.eyebrow")}
      </p>
      <h1 className="mt-3 max-w-lg font-display text-3xl sm:text-4xl">{t("checkout.confirmation.title")}</h1>

      {order && (
        <>
          <p className="mt-4 max-w-md text-sm text-fg-muted">
            {t("checkout.confirmation.body", { email: order.email || "you@example.com" })}
          </p>
          <div className="mt-6 rounded-xl border border-border bg-surface px-6 py-4">
            <p className="text-xs text-fg-muted">{t("checkout.confirmation.orderNumber")}</p>
            <p className="font-display text-xl">{order.orderNumber}</p>
            <p className="mt-1 text-sm text-fg-muted">{formatMoney(order.totalUSD, order.currency)}</p>
          </div>
        </>
      )}

      <LinkButton href="/shop" size="lg" className="mt-10">
        {t("checkout.confirmation.backToShop")}
      </LinkButton>
    </Container>
  );
}
