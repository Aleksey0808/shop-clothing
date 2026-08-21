"use client";

import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { ProductGrid } from "@/components/product/product-grid";
import { LinkButton } from "@/components/ui/button";
import { useLocale } from "@/lib/i18n/context";
import type { Product } from "@/lib/products";

export function FeaturedProducts({ products }: { products: Product[] }) {
  const { t } = useLocale();

  return (
    <section className="py-16 sm:py-20">
      <Container>
        <Reveal className="mb-8 flex items-end justify-between">
          <h2 className="font-display text-2xl sm:text-3xl">{t("home.featured.title")}</h2>
          <LinkButton href="/shop" variant="ghost" size="sm" className="hidden sm:inline-flex">
            {t("home.featured.viewAll")} →
          </LinkButton>
        </Reveal>
        <ProductGrid products={products} priorityCount={4} />
        <div className="mt-8 flex justify-center sm:hidden">
          <LinkButton href="/shop" variant="outline">
            {t("home.featured.viewAll")}
          </LinkButton>
        </div>
      </Container>
    </section>
  );
}
