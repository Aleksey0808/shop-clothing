"use client";

import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { ProductGrid } from "@/components/product/product-grid";
import { useLocale } from "@/lib/i18n/context";
import type { Product } from "@/lib/products";

export function RelatedProducts({ products }: { products: Product[] }) {
  const { t } = useLocale();
  if (products.length === 0) return null;

  return (
    <section className="border-t border-border py-16 sm:py-20">
      <Container>
        <Reveal>
          <h2 className="mb-8 font-display text-2xl sm:text-3xl">{t("product.related")}</h2>
        </Reveal>
        <ProductGrid products={products} />
      </Container>
    </section>
  );
}
