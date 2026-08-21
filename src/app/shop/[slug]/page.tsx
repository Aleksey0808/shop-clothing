import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/container";
import { ProductGallery } from "@/components/product/product-gallery";
import { AddToCartPanel } from "@/components/product/add-to-cart-panel";
import { ProductInfoAccordion } from "@/components/product/product-info-accordion";
import { RelatedProducts } from "@/components/product/related-products";
import { PRODUCTS, getProductBySlug, getRelatedProducts } from "@/lib/products";

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/shop/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return {};
  return {
    title: `${product.name.en} — COLT Supply Co.`,
    description: product.description.en,
  };
}

export default async function ProductPage({ params }: PageProps<"/shop/[slug]">) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const pairedProduct = product.pairsWith ? getProductBySlug(product.pairsWith) : undefined;
  const related = getRelatedProducts(product);

  return (
    <>
      <Container className="py-10 sm:py-14">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <ProductGallery images={product.images} />
          <div>
            <AddToCartPanel product={product} pairedProduct={pairedProduct} />
            <div className="mt-8">
              <ProductInfoAccordion product={product} />
            </div>
          </div>
        </div>
      </Container>
      <RelatedProducts products={related} />
    </>
  );
}
