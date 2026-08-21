import type { Metadata } from "next";
import { Suspense } from "react";
import { ShopBrowser } from "@/components/shop/shop-browser";

export const metadata: Metadata = {
  title: "Shop all — COLT Supply Co.",
};

export default function ShopPage() {
  return (
    <Suspense>
      <ShopBrowser />
    </Suspense>
  );
}
