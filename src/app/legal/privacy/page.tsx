"use client";

import { LegalLayout } from "@/components/legal/legal-layout";
import { PRIVACY_PAGE } from "@/lib/legal-content";

export default function PrivacyPage() {
  return <LegalLayout page={PRIVACY_PAGE} />;
}
