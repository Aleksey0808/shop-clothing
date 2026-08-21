"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus, X } from "lucide-react";
import { useCart } from "@/lib/cart/context";
import { useLocale } from "@/lib/i18n/context";
import { useCurrency } from "@/lib/currency/context";
import { pickLocale } from "@/lib/i18n/locales";
import { LinkButton } from "@/components/ui/button";

export function CartDrawer() {
  const { isDrawerOpen, closeDrawer, linesWithProducts, subtotalUSD, updateQuantity, removeItem } = useCart();
  const { t, locale } = useLocale();
  const { format } = useCurrency();

  return (
    <AnimatePresence>
      {isDrawerOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeDrawer}
            className="fixed inset-0 z-[70] bg-black/40 backdrop-blur-[2px]"
          />
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            role="dialog"
            aria-modal="true"
            aria-label={t("cart.title")}
            className="fixed inset-y-0 right-0 z-[71] flex w-full max-w-md flex-col bg-bg-elevated shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-border px-6 py-5">
              <h2 className="font-display text-xl">{t("cart.title")}</h2>
              <button
                type="button"
                onClick={closeDrawer}
                aria-label={t("common.close")}
                className="flex h-9 w-9 items-center justify-center rounded-full text-fg-muted hover:bg-surface-hover hover:text-fg"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {linesWithProducts.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-2 px-6 text-center">
                <p className="font-display text-lg">{t("cart.empty")}</p>
                <p className="text-sm text-fg-muted">{t("cart.emptyHint")}</p>
                <LinkButton href="/shop" variant="outline" size="sm" className="mt-4" onClick={closeDrawer}>
                  {t("cart.continueShopping")}
                </LinkButton>
              </div>
            ) : (
              <>
                <ul className="flex-1 divide-y divide-border overflow-y-auto px-6">
                  {linesWithProducts.map((line) => (
                    <li key={`${line.slug}-${line.size}-${line.color ?? ""}`} className="flex gap-4 py-5">
                      <div className="relative h-24 w-20 shrink-0 overflow-hidden rounded-lg bg-surface">
                        <Image
                          src={line.product.images[0].src}
                          alt={pickLocale(line.product.images[0].alt, locale)}
                          fill
                          sizes="80px"
                          className="object-cover photo-grade"
                        />
                      </div>
                      <div className="flex flex-1 flex-col gap-1">
                        <div className="flex items-start justify-between gap-2">
                          <p className="text-sm font-medium leading-snug">{pickLocale(line.product.name, locale)}</p>
                          <button
                            type="button"
                            onClick={() => removeItem(line.slug, line.size, line.color)}
                            aria-label={t("cart.remove")}
                            className="shrink-0 text-fg-muted transition-colors hover:text-danger"
                          >
                            <X className="h-4 w-4" />
                          </button>
                        </div>
                        <p className="text-xs text-fg-muted">
                          {t("cart.size")}: {line.size}
                          {line.color ? ` · ${t("cart.color")}: ${line.color}` : ""}
                        </p>
                        <div className="mt-auto flex items-center justify-between">
                          <div className="flex items-center gap-2 rounded-full border border-border">
                            <button
                              type="button"
                              onClick={() => updateQuantity(line.slug, line.size, line.color, line.quantity - 1)}
                              className="flex h-7 w-7 items-center justify-center text-fg-muted hover:text-fg"
                              aria-label="-"
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="w-4 text-center text-xs">{line.quantity}</span>
                            <button
                              type="button"
                              onClick={() => updateQuantity(line.slug, line.size, line.color, line.quantity + 1)}
                              className="flex h-7 w-7 items-center justify-center text-fg-muted hover:text-fg"
                              aria-label="+"
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>
                          <span className="text-sm font-medium">{format(line.product.priceUSD * line.quantity)}</span>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>

                <div className="border-t border-border px-6 py-5">
                  <div className="mb-1 flex items-center justify-between text-sm">
                    <span className="text-fg-muted">{t("cart.subtotal")}</span>
                    <span className="font-display text-lg">{format(subtotalUSD)}</span>
                  </div>
                  <p className="mb-4 text-xs text-fg-muted">{t("cart.shippingNote")}</p>
                  <LinkButton href="/checkout" size="lg" className="w-full" onClick={closeDrawer}>
                    {t("cart.checkout")}
                  </LinkButton>
                </div>
              </>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
