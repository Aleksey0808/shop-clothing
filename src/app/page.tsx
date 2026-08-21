import type { Metadata } from "next";
import { Hero } from "@/components/home/hero";
import { ValueProps } from "@/components/home/value-props";
import { CategoryTiles } from "@/components/home/category-tiles";
import { FeaturedProducts } from "@/components/home/featured-products";
import { PairingSection } from "@/components/home/pairing-section";
import { Lookbook } from "@/components/home/lookbook";
import { Testimonials } from "@/components/home/testimonials";
import { NewsletterSection } from "@/components/home/newsletter-section";
import { PRODUCTS } from "@/lib/products";

export const metadata: Metadata = {
  title: "COLT Supply Co. — Built once. Worn by two.",
};

export default function Home() {
  const featured = PRODUCTS.filter((p) => p.badge === "bestseller" || p.badge === "new").slice(0, 8);

  return (
    <>
      <Hero />
      <ValueProps />
      <CategoryTiles />
      <FeaturedProducts products={featured} />
      <PairingSection />
      <Lookbook />
      <Testimonials />
      <NewsletterSection />
    </>
  );
}
