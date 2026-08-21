"use client";

import { LegalLayout } from "@/components/legal/legal-layout";
import { COOKIES_PAGE } from "@/lib/legal-content";

export default function CookiesPage() {
  return <LegalLayout page={COOKIES_PAGE} />;
}
