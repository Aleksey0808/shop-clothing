"use client";

import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { useLocale } from "@/lib/i18n/context";

export function Testimonials() {
  const { t } = useLocale();

  return (
    <section className="py-16 sm:py-20">
      <Container className="max-w-4xl">
        <Reveal>
          <h2 className="font-display text-2xl sm:text-3xl">{t("home.testimonials.title")}</h2>
        </Reveal>
        <div className="mt-10 flex flex-col divide-y divide-border border-t border-border">
          {[1, 2, 3].map((n, i) => (
            <Reveal key={n} delay={i * 0.08} className="grid gap-2 py-8 sm:grid-cols-[auto_1fr] sm:gap-8">
              <span className="font-display text-3xl leading-none text-accent">&ldquo;</span>
              <div>
                <p className="font-display text-xl leading-snug sm:text-2xl">{t(`home.testimonials.${n}.quote`)}</p>
                <p className="mt-3 text-xs uppercase tracking-wider text-fg-muted">{t(`home.testimonials.${n}.author`)}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
