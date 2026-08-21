"use client";

import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { useLocale } from "@/lib/i18n/context";
import { pickLocale } from "@/lib/i18n/locales";
import { HERO_IMAGES, getProductBySlug } from "@/lib/products";

const boysTileImage = getProductBySlug("young-foreman-cardigan-set")!.images[0];
const accessoriesTileImage = getProductBySlug("ledger-silk-tie")!.images[0];

export function CategoryTiles() {
  const { t, locale } = useLocale();

  const tiles = [
    { key: "home.categories.men", href: "/shop?category=men", image: HERO_IMAGES.storeInterior },
    { key: "home.categories.boys", href: "/shop?category=boys", image: boysTileImage },
    { key: "home.categories.accessories", href: "/shop?category=accessories", image: accessoriesTileImage },
  ];

  return (
    <section className="py-8 sm:py-12">
      <Container>
        <Reveal>
          <h2 className="font-display text-2xl sm:text-3xl">{t("home.categories.title")}</h2>
        </Reveal>
        <div className="mt-8 grid gap-5 sm:grid-cols-3">
          {tiles.map((tile, i) => (
            <Reveal key={tile.href} delay={i * 0.08}>
              <Link href={tile.href} className="group relative block aspect-[4/5] overflow-hidden rounded-sm">
                <Image
                  src={tile.image.src}
                  alt={pickLocale(tile.image.alt, locale)}
                  fill
                  sizes="(min-width: 640px) 33vw, 100vw"
                  className="object-cover photo-grade transition-transform duration-700 ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                <span className="absolute bottom-5 left-5 font-display text-2xl text-white">{t(tile.key)}</span>
              </Link>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
