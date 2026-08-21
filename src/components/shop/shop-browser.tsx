"use client";

import { useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { clsx } from "clsx";
import { Container } from "@/components/ui/container";
import { ProductGrid } from "@/components/product/product-grid";
import { useLocale } from "@/lib/i18n/context";
import { CATEGORY_LABELS, PRODUCTS, type Category } from "@/lib/products";
import { pickLocale } from "@/lib/i18n/locales";

type SortKey = "featured" | "priceAsc" | "priceDesc" | "newest";
type CategoryFilter = Category | "all";

const VALID_CATEGORIES = new Set<CategoryFilter>(["men", "boys", "accessories"]);

export function ShopBrowser() {
  const { t, locale } = useLocale();
  const router = useRouter();
  const searchParams = useSearchParams();
  const [sort, setSort] = useState<SortKey>("featured");

  // Derived straight from the URL on every render, so it stays in sync whether the
  // change comes from the chips below or from a header/menu link to the same /shop route
  // (Next.js doesn't remount this component for a same-route navigation, only local state would go stale).
  const categoryParam = searchParams.get("category");
  const category: CategoryFilter = VALID_CATEGORIES.has(categoryParam as CategoryFilter) ? (categoryParam as CategoryFilter) : "all";

  const categories: CategoryFilter[] = ["all", "men", "boys", "accessories"];

  function selectCategory(next: CategoryFilter) {
    router.replace(next === "all" ? "/shop" : `/shop?category=${next}`, { scroll: false });
  }

  const filtered = useMemo(() => {
    const list = category === "all" ? PRODUCTS : PRODUCTS.filter((p) => p.category === category);
    const sorted = [...list];
    if (sort === "priceAsc") sorted.sort((a, b) => a.priceUSD - b.priceUSD);
    if (sort === "priceDesc") sorted.sort((a, b) => b.priceUSD - a.priceUSD);
    if (sort === "newest") sorted.sort((a, b) => (b.badge === "new" ? 1 : 0) - (a.badge === "new" ? 1 : 0));
    return sorted;
  }, [category, sort]);

  return (
    <Container className="py-10 sm:py-14">
      <div className="mb-8 flex flex-col gap-6 sm:mb-10">
        <div>
          <h1 className="font-display text-3xl sm:text-4xl">{t("shop.title")}</h1>
          <p className="mt-2 text-sm text-fg-muted">{t("shop.resultsCount", { count: filtered.length })}</p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {categories.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => selectCategory(c)}
                className={clsx(
                  "rounded-full border px-4 py-2 text-sm font-medium transition-colors",
                  category === c
                    ? "border-fg bg-fg text-bg"
                    : "border-border text-fg-muted hover:border-fg hover:text-fg"
                )}
              >
                {c === "all" ? t("shop.allCategories") : pickLocale(CATEGORY_LABELS[c], locale)}
              </button>
            ))}
          </div>

          <label className="flex items-center gap-2 text-sm text-fg-muted">
            {t("shop.sortBy")}
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as SortKey)}
              className="rounded-full border border-border bg-bg-elevated px-3 py-2 text-fg outline-none focus-visible:outline-2 focus-visible:outline-accent"
            >
              <option value="featured">{t("shop.sort.featured")}</option>
              <option value="priceAsc">{t("shop.sort.priceAsc")}</option>
              <option value="priceDesc">{t("shop.sort.priceDesc")}</option>
              <option value="newest">{t("shop.sort.newest")}</option>
            </select>
          </label>
        </div>
      </div>

      {filtered.length === 0 ? (
        <p className="py-20 text-center text-fg-muted">{t("shop.noResults")}</p>
      ) : (
        <ProductGrid products={filtered} priorityCount={4} />
      )}
    </Container>
  );
}
