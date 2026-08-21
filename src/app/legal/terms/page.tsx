"use client";

import { LegalLayout } from "@/components/legal/legal-layout";
import { TERMS_PAGE } from "@/lib/legal-content";

export default function TermsPage() {
  return <LegalLayout page={TERMS_PAGE} />;
}
