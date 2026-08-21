"use client";

import Image from "next/image";
import { Minus, Plus, X } from "lucide-react";
import { Container } from "@/components/ui/container";
import { LinkButton } from "@/components/ui/button";
import { useCart } from "@/lib/cart/context";
import { useLocale } from "@/lib/i18n/context";
import { useCurrency } from "@/lib/currency/context";
import { pickLocale } from "@/lib/i18n/locales";

export default function CartPage() {
  const { linesWithProducts, subtotalUSD, updateQuantity, removeItem } = useCart();
  const { t, locale } = useLocale();
  const { format } = useCurrency();

  return (
    <Container className="py-10 sm:py-14">
      <h1 className="font-display text-3xl sm:text-4xl">{t("cart.title")}</h1>

      {linesWithProducts.length === 0 ? (
        <div className="flex flex-col items-center gap-3 py-24 text-center">
          <p className="font-display text-xl">{t("cart.empty")}</p>
          <p className="text-sm text-fg-muted">{t("cart.emptyHint")}</p>
          <LinkButton href="/shop" className="mt-4">
            {t("cart.continueShopping")}
          </LinkButton>
        </div>
      ) : (
        <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_320px]">
          <ul className="divide-y divide-border border-y border-border">
            {linesWithProducts.map((line) => (
              <li key={`${line.slug}-${line.size}-${line.color ?? ""}`} className="flex gap-5 py-6">
                <div className="relative h-32 w-24 shrink-0 overflow-hidden rounded-sm bg-surface">
                  <Image
                    src={line.product.images[0].src}
                    alt={pickLocale(line.product.images[0].alt, locale)}
                    fill
                    sizes="96px"
                    className="object-cover photo-grade"
                  />
                </div>
                <div className="flex flex-1 flex-col">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-medium">{pickLocale(line.product.name, locale)}</p>
                      <p className="mt-1 text-sm text-fg-muted">
                        {t("cart.size")}: {line.size}
                        {line.color ? ` · ${t("cart.color")}: ${line.color}` : ""}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeItem(line.slug, line.size, line.color)}
                      aria-label={t("cart.remove")}
                      className="text-fg-muted transition-colors hover:text-danger"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                  <div className="mt-auto flex items-center justify-between pt-4">
                    <div className="flex items-center gap-3 rounded-full border border-border px-2 py-1">
                      <button
                        type="button"
                        onClick={() => updateQuantity(line.slug, line.size, line.color, line.quantity - 1)}
                        className="flex h-8 w-8 items-center justify-center text-fg-muted hover:text-fg"
                        aria-label="-"
                      >
                        <Minus className="h-4 w-4" />
                      </button>
                      <span className="w-5 text-center text-sm">{line.quantity}</span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(line.slug, line.size, line.color, line.quantity + 1)}
                        className="flex h-8 w-8 items-center justify-center text-fg-muted hover:text-fg"
                        aria-label="+"
                      >
                        <Plus className="h-4 w-4" />
                      </button>
                    </div>
                    <span className="font-semibold">{format(line.product.priceUSD * line.quantity)}</span>
                  </div>
                </div>
              </li>
            ))}
          </ul>

          <aside className="h-fit rounded-2xl border border-border bg-surface p-6">
            <div className="flex items-center justify-between text-sm">
              <span className="text-fg-muted">{t("cart.subtotal")}</span>
              <span className="font-display text-xl">{format(subtotalUSD)}</span>
            </div>
            <p className="mt-2 text-xs text-fg-muted">{t("cart.shippingNote")}</p>
            <LinkButton href="/checkout" size="lg" className="mt-6 w-full">
              {t("cart.checkout")}
            </LinkButton>
            <LinkButton href="/shop" variant="ghost" size="sm" className="mt-2 w-full">
              {t("cart.continueShopping")}
            </LinkButton>
          </aside>
        </div>
      )}
    </Container>
  );
}
