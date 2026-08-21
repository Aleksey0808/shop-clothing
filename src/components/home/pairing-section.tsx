"use client";

import Image from "next/image";
import { Reveal } from "@/components/ui/reveal";
import { Container } from "@/components/ui/container";
import { LinkButton } from "@/components/ui/button";
import { useLocale } from "@/lib/i18n/context";
import { pickLocale } from "@/lib/i18n/locales";
import { getProductBySlug } from "@/lib/products";

export function PairingSection() {
  const { t, locale } = useLocale();
  const men = getProductBySlug("signal-badge-tee")!;
  const boys = getProductBySlug("junior-signal-tee")!;

  return (
    <section className="py-16 sm:py-20">
      <Container className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <Reveal className="relative order-2 grid grid-cols-2 gap-4 lg:order-1">
          <div className="relative mt-8 aspect-[3/4] overflow-hidden rounded-sm">
            <Image
              src={men.images[0].src}
              alt={pickLocale(men.images[0].alt, locale)}
              fill
              sizes="(min-width: 1024px) 25vw, 45vw"
              className="object-cover photo-grade"
            />
          </div>
          <div className="relative aspect-[3/4] overflow-hidden rounded-sm">
            <Image
              src={boys.images[0].src}
              alt={pickLocale(boys.images[0].alt, locale)}
              fill
              sizes="(min-width: 1024px) 25vw, 45vw"
              className="object-cover photo-grade"
            />
          </div>
        </Reveal>

        <Reveal delay={0.1} className="order-1 lg:order-2">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">{t("home.pairing.eyebrow")}</p>
          <h2 className="mt-4 font-display text-3xl leading-tight sm:text-4xl">{t("home.pairing.title")}</h2>
          <p className="mt-4 max-w-md text-base leading-relaxed text-fg-muted">{t("home.pairing.body")}</p>
          <LinkButton href="/shop?category=boys" variant="secondary" size="lg" className="mt-7">
            {t("home.pairing.cta")}
          </LinkButton>
        </Reveal>
      </Container>
    </section>
  );
}
