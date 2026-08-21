"use client";

import { Star } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { useLocale } from "@/lib/i18n/context";

export function Testimonials() {
  const { t } = useLocale();

  return (
    <section className="py-16 sm:py-20">
      <Container>
        <Reveal>
          <h2 className="font-display text-2xl sm:text-3xl">{t("home.testimonials.title")}</h2>
        </Reveal>
        <div className="mt-10 grid gap-6 sm:grid-cols-3">
          {[1, 2, 3].map((n, i) => (
            <Reveal key={n} delay={i * 0.1} className="rounded-2xl border border-border bg-surface p-6">
              <div className="flex gap-0.5 text-accent">
                {Array.from({ length: 5 }).map((_, s) => (
                  <Star key={s} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <p className="mt-4 text-sm leading-relaxed">&ldquo;{t(`home.testimonials.${n}.quote`)}&rdquo;</p>
              <p className="mt-4 text-xs font-medium text-fg-muted">{t(`home.testimonials.${n}.author`)}</p>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
