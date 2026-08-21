"use client";

import { Accordion } from "@/components/ui/accordion";
import { useLocale } from "@/lib/i18n/context";
import { pickLocale } from "@/lib/i18n/locales";
import type { Product } from "@/lib/products";

export function ProductInfoAccordion({ product }: { product: Product }) {
  const { t, locale } = useLocale();

  return (
    <Accordion
      items={[
        {
          title: t("product.details"),
          content: (
            <ul className="list-inside list-disc space-y-1">
              {product.details.map((detail) => (
                <li key={detail.en}>{pickLocale(detail, locale)}</li>
              ))}
            </ul>
          ),
        },
        {
          title: t("product.care"),
          content: pickLocale(product.care, locale),
        },
      ]}
    />
  );
}
