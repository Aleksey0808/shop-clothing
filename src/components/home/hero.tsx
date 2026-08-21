"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useLocale } from "@/lib/i18n/context";
import { LinkButton } from "@/components/ui/button";

export function Hero() {
  const { t } = useLocale();

  return (
    <section className="relative flex h-[92vh] min-h-[560px] items-end overflow-hidden">
      <Image
        src="https://images.unsplash.com/photo-1516257984-b1b4d707412e?w=2000&q=80&auto=format&fit=crop"
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover object-[70%_20%]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/10" />

      <div className="relative w-full px-5 pb-16 sm:px-8 sm:pb-24">
        <div className="mx-auto max-w-7xl">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-white/80"
          >
            {t("home.hero.eyebrow")}
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-2xl font-display text-5xl leading-[1.05] text-white sm:text-6xl lg:text-7xl"
          >
            {t("home.hero.title")}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-5 max-w-md text-base text-white/85 sm:text-lg"
          >
            {t("home.hero.subtitle")}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="mt-8 flex flex-wrap gap-3"
          >
            <LinkButton href="/shop" size="lg">
              {t("home.hero.cta")}
            </LinkButton>
            <LinkButton
              href="/shop?category=boys"
              variant="outline"
              size="lg"
              className="border-white/40 text-white hover:bg-white/10"
            >
              {t("home.hero.ctaSecondary")}
            </LinkButton>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
