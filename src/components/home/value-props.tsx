"use client";

import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { useLocale } from "@/lib/i18n/context";

export function ValueProps() {
  const { t } = useLocale();

  return (
    <section className="py-16 sm:py-20">
      <Container>
        <Reveal>
          <h2 className="font-display text-2xl sm:text-3xl">{t("home.values.title")}</h2>
        </Reveal>
        <div className="mt-10 grid divide-y divide-border sm:grid-cols-3 sm:divide-y-0 sm:divide-x">
          {[1, 2, 3].map((n, i) => (
            <Reveal key={n} delay={i * 0.1} className="flex gap-5 py-6 first:pt-0 sm:px-8 sm:py-0 sm:first:pl-0 sm:last:pr-0">
              <span className="font-display text-4xl leading-none text-border select-none sm:text-5xl">0{n}</span>
              <div>
                <h3 className="font-display text-lg">{t(`home.values.${n}.title`)}</h3>
                <p className="mt-2 text-sm leading-relaxed text-fg-muted">{t(`home.values.${n}.body`)}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
