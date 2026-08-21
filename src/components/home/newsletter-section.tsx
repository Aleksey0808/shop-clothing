"use client";

import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { NewsletterForm } from "@/components/footer/newsletter-form";
import { useLocale } from "@/lib/i18n/context";

export function NewsletterSection() {
  const { t } = useLocale();

  return (
    <section className="py-16 sm:py-20">
      <Container>
        <Reveal className="flex flex-col items-center gap-5 rounded-3xl bg-fg px-6 py-16 text-center text-bg sm:px-16">
          <h2 className="font-display text-3xl sm:text-4xl">{t("home.newsletter.title")}</h2>
          <p className="max-w-md text-sm text-bg/75">{t("home.newsletter.body")}</p>
          <div className="mt-2 [&_input]:text-fg [&_form]:bg-bg [&_form]:border-transparent">
            <NewsletterForm />
          </div>
          <p className="text-xs text-bg/60">{t("home.newsletter.disclaimer")}</p>
        </Reveal>
      </Container>
    </section>
  );
}
