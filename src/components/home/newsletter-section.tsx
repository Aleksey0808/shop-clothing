"use client";

import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { NewsletterForm } from "@/components/footer/newsletter-form";
import { useLocale } from "@/lib/i18n/context";

export function NewsletterSection() {
  const { t } = useLocale();

  return (
    <section className="border-y border-border bg-fg py-16 text-bg sm:py-20">
      <Container>
        <Reveal className="grid gap-8 lg:grid-cols-[1.2fr_1fr] lg:items-end">
          <div>
            <h2 className="font-display text-3xl sm:text-4xl">{t("home.newsletter.title")}</h2>
            <p className="mt-3 max-w-md text-sm text-bg/75">{t("home.newsletter.body")}</p>
          </div>
          <div>
            <NewsletterForm />
            <p className="mt-3 text-xs text-bg/60">{t("home.newsletter.disclaimer")}</p>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
