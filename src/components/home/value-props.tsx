"use client";

import { Layers, Repeat, Tag } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { useLocale } from "@/lib/i18n/context";

const icons = [Layers, Repeat, Tag];

export function ValueProps() {
  const { t } = useLocale();

  return (
    <section className="py-16 sm:py-20">
      <Container>
        <Reveal>
          <h2 className="font-display text-2xl sm:text-3xl">{t("home.values.title")}</h2>
        </Reveal>
        <div className="mt-10 grid gap-8 sm:grid-cols-3 sm:gap-6">
          {[1, 2, 3].map((n, i) => {
            const Icon = icons[i];
            return (
              <Reveal key={n} delay={i * 0.1}>
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent-soft text-accent">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-display text-lg">{t(`home.values.${n}.title`)}</h3>
                <p className="mt-2 text-sm leading-relaxed text-fg-muted">{t(`home.values.${n}.body`)}</p>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
