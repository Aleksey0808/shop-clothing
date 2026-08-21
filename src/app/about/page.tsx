"use client";

import Image from "next/image";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { useLocale } from "@/lib/i18n/context";
import { pickLocale } from "@/lib/i18n/locales";
import { HERO_IMAGES } from "@/lib/products";

export default function AboutPage() {
  const { t, locale } = useLocale();

  return (
    <>
      <div className="relative flex h-[50vh] min-h-[360px] items-end">
        <Image
          src={HERO_IMAGES.storeInterior.src}
          alt={pickLocale(HERO_IMAGES.storeInterior.alt, locale)}
          fill
          priority
          sizes="100vw"
          className="object-cover photo-grade"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
        <Container className="relative pb-12 text-white">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/80">{t("about.eyebrow")}</p>
          <h1 className="mt-3 max-w-xl font-display text-4xl sm:text-5xl">{t("about.title")}</h1>
        </Container>
      </div>

      <Container className="grid gap-10 py-16 sm:py-20 lg:grid-cols-2 lg:gap-16">
        <Reveal className="flex flex-col gap-6 text-base leading-relaxed text-fg-muted">
          <p>{t("about.body1")}</p>
          <p>{t("about.body2")}</p>
          <p>{t("about.body3")}</p>
        </Reveal>
        <Reveal delay={0.1} className="grid grid-cols-2 gap-4">
          <div className="relative aspect-[3/4] overflow-hidden rounded-sm">
            <Image
              src={HERO_IMAGES.storefront.src}
              alt={pickLocale(HERO_IMAGES.storefront.alt, locale)}
              fill
              sizes="25vw"
              className="object-cover photo-grade"
            />
          </div>
          <div className="relative mt-8 aspect-[3/4] overflow-hidden rounded-sm">
            <Image
              src={HERO_IMAGES.coat.src}
              alt={pickLocale(HERO_IMAGES.coat.alt, locale)}
              fill
              sizes="25vw"
              className="object-cover photo-grade"
            />
          </div>
        </Reveal>
      </Container>
    </>
  );
}
