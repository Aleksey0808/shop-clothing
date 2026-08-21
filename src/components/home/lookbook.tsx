"use client";

import Image from "next/image";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { useLocale } from "@/lib/i18n/context";
import { pickLocale } from "@/lib/i18n/locales";
import { HERO_IMAGES } from "@/lib/products";

const images = [HERO_IMAGES.storefront, HERO_IMAGES.colorRack, HERO_IMAGES.neutralRack, HERO_IMAGES.coat];

export function Lookbook() {
  const { t, locale } = useLocale();

  return (
    <section className="py-16 sm:py-20">
      <Container className="mb-8">
        <Reveal>
          <h2 className="font-display text-2xl sm:text-3xl">{t("home.lookbook.title")}</h2>
          <p className="mt-2 text-sm text-fg-muted">{t("home.lookbook.subtitle")}</p>
        </Reveal>
      </Container>
      <div className="flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 sm:px-8 [&::-webkit-scrollbar]:hidden">
        {images.map((image, i) => (
          <div
            key={i}
            className="relative aspect-[3/4] w-[65vw] shrink-0 snap-start overflow-hidden rounded-sm sm:w-[32vw] lg:w-[22vw]"
          >
            <Image
              src={image.src}
              alt={pickLocale(image.alt, locale)}
              fill
              sizes="(min-width: 1024px) 22vw, (min-width: 640px) 32vw, 65vw"
              className="object-cover photo-grade"
            />
          </div>
        ))}
      </div>
    </section>
  );
}
