"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useLocale } from "@/lib/i18n/context";
import { useCurrency } from "@/lib/currency/context";
import { pickLocale } from "@/lib/i18n/locales";
import { Badge } from "@/components/ui/badge";
import type { Product } from "@/lib/products";

export function ProductCard({ product, priority = false }: { product: Product; priority?: boolean }) {
  const { t, locale } = useLocale();
  const { format } = useCurrency();
  const [hovered, setHovered] = useState(false);

  const secondImage = product.images[1];

  return (
    <Link
      href={`/shop/${product.slug}`}
      className="group block"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="relative aspect-[4/5] overflow-hidden rounded-sm bg-surface">
        <Image
          src={product.images[0].src}
          alt={pickLocale(product.images[0].alt, locale)}
          fill
          priority={priority}
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover photo-grade transition-all duration-700 ease-out group-hover:scale-105"
          style={{ opacity: hovered && secondImage ? 0 : 1 }}
        />
        {secondImage && (
          <Image
            src={secondImage.src}
            alt={pickLocale(secondImage.alt, locale)}
            fill
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover photo-grade transition-all duration-700 ease-out"
            style={{ opacity: hovered ? 1 : 0 }}
          />
        )}
        {product.badge && (
          <Badge
            tone={product.badge}
            className="absolute left-3 top-3"
          >
            {t(`product.${product.badge}`)}
          </Badge>
        )}
        {product.compareAtUSD && (
          <span className="absolute right-3 top-3 rounded-full bg-danger px-2.5 py-1 text-[0.65rem] font-semibold uppercase tracking-wider text-accent-foreground">
            -{Math.round((1 - product.priceUSD / product.compareAtUSD) * 100)}%
          </span>
        )}
      </div>
      <div className="mt-3 flex items-start justify-between gap-2">
        <div>
          <h3 className="text-sm font-medium leading-snug">{pickLocale(product.name, locale)}</h3>
          <p className="mt-0.5 text-xs text-fg-muted">{pickLocale(product.tagline, locale)}</p>
        </div>
        <div className="shrink-0 text-right">
          <span className="text-sm font-semibold">{format(product.priceUSD)}</span>
          {product.compareAtUSD && (
            <span className="ml-1.5 text-xs text-fg-muted line-through">{format(product.compareAtUSD)}</span>
          )}
        </div>
      </div>
    </Link>
  );
}
