"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Check, Minus, Plus, Star, Truck, RefreshCcw } from "lucide-react";
import { clsx } from "clsx";
import { useLocale } from "@/lib/i18n/context";
import { useCurrency } from "@/lib/currency/context";
import { pickLocale } from "@/lib/i18n/locales";
import { useCart } from "@/lib/cart/context";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { Product } from "@/lib/products";

export function AddToCartPanel({ product, pairedProduct }: { product: Product; pairedProduct?: Product }) {
  const { t, locale } = useLocale();
  const { format } = useCurrency();
  const { addItem } = useCart();

  const [size, setSize] = useState<string | null>(null);
  const [color, setColor] = useState<string | undefined>(product.colors?.[0]?.name.en);
  const [quantity, setQuantity] = useState(1);
  const [error, setError] = useState(false);
  const [justAdded, setJustAdded] = useState(false);

  function handleAdd() {
    if (!size) {
      setError(true);
      return;
    }
    addItem({ slug: product.slug, size, color, quantity });
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1800);
  }

  return (
    <div>
      <div className="mb-2 flex flex-wrap items-center gap-2">
        {product.badge && <Badge tone={product.badge}>{t(`product.${product.badge}`)}</Badge>}
        <div className="flex items-center gap-1 text-sm text-fg-muted">
          <Star className="h-3.5 w-3.5 fill-accent text-accent" />
          {product.rating} · {product.reviewCount} {t("product.reviews")}
        </div>
      </div>

      <h1 className="font-display text-3xl leading-tight sm:text-4xl">{pickLocale(product.name, locale)}</h1>
      <p className="mt-2 text-fg-muted">{pickLocale(product.tagline, locale)}</p>

      <div className="mt-5 flex items-baseline gap-3">
        <span className="text-2xl font-semibold">{format(product.priceUSD)}</span>
        {product.compareAtUSD && (
          <span className="text-base text-fg-muted line-through">{format(product.compareAtUSD)}</span>
        )}
      </div>

      <p className="mt-5 max-w-md text-sm leading-relaxed text-fg-muted">{pickLocale(product.description, locale)}</p>

      {product.colors && product.colors.length > 0 && (
        <div className="mt-6">
          <p className="mb-2 text-sm font-medium">
            {t("product.selectColor")}
            {color ? `: ${color}` : ""}
          </p>
          <div className="flex gap-2">
            {product.colors.map((c) => (
              <button
                key={c.hex}
                type="button"
                aria-label={pickLocale(c.name, locale)}
                onClick={() => setColor(c.name.en)}
                className={clsx(
                  "h-8 w-8 rounded-full border-2 transition-transform",
                  color === c.name.en ? "border-accent scale-110" : "border-border"
                )}
                style={{ backgroundColor: c.hex }}
              />
            ))}
          </div>
        </div>
      )}

      <div className="mt-6">
        <p className="mb-2 text-sm font-medium">{error ? <span className="text-danger">{t("product.selectSize")}</span> : t("product.size")}</p>
        <div className="flex flex-wrap gap-2">
          {product.sizes.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => {
                setSize(s);
                setError(false);
              }}
              className={clsx(
                "min-w-11 rounded-lg border px-3 py-2 text-sm font-medium transition-colors",
                size === s ? "border-fg bg-fg text-bg" : "border-border hover:border-fg"
              )}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-7 flex items-center gap-3">
        <div className="flex items-center gap-3 rounded-full border border-border px-3 py-1">
          <button
            type="button"
            aria-label="-"
            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            className="flex h-8 w-8 items-center justify-center text-fg-muted hover:text-fg"
          >
            <Minus className="h-4 w-4" />
          </button>
          <span className="w-4 text-center text-sm">{quantity}</span>
          <button
            type="button"
            aria-label="+"
            onClick={() => setQuantity((q) => q + 1)}
            className="flex h-8 w-8 items-center justify-center text-fg-muted hover:text-fg"
          >
            <Plus className="h-4 w-4" />
          </button>
        </div>

        <Button onClick={handleAdd} size="lg" className="flex-1">
          <motion.span
            key={justAdded ? "added" : "add"}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-2"
          >
            {justAdded ? (
              <>
                <Check className="h-4 w-4" /> {t("cart.itemAdded")}
              </>
            ) : (
              t("product.addToCart")
            )}
          </motion.span>
        </Button>
      </div>

      <div className="mt-6 flex flex-col gap-2 text-sm text-fg-muted">
        <p className="flex items-center gap-2">
          <Truck className="h-4 w-4" /> {t("product.shippingEstimate")}
        </p>
        <p className="flex items-center gap-2">
          <RefreshCcw className="h-4 w-4" /> {t("product.freeReturns")}
        </p>
      </div>

      {pairedProduct && (
        <Link
          href={`/shop/${pairedProduct.slug}`}
          className="mt-6 flex items-center gap-3 rounded-xl border border-border p-3 transition-colors hover:border-accent"
        >
          <span className="relative h-14 w-12 shrink-0 overflow-hidden rounded-md bg-surface">
            <Image src={pairedProduct.images[0].src} alt="" fill sizes="48px" className="object-cover photo-grade" />
          </span>
          <span className="text-sm">
            <span className="block text-fg-muted">
              {product.category === "men" ? t("product.pairsWithBoys") : t("product.pairsWithMen")}
            </span>
            <span className="font-medium">{pickLocale(pairedProduct.name, locale)}</span>
          </span>
        </Link>
      )}

      <p className="mt-6 text-xs text-fg-muted">
        {t("product.sku")}: {product.sku}
      </p>
    </div>
  );
}
