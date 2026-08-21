"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useLocale } from "@/lib/i18n/context";
import { LinkButton } from "@/components/ui/button";

export function Hero() {
  const { t } = useLocale();

  return (
    <section className="grid overflow-hidden lg:min-h-[88vh] lg:grid-cols-[0.95fr_1.15fr]">
      <div className="relative order-1 min-h-[46vh] lg:order-2 lg:min-h-0">
        <Image
          src="https://images.unsplash.com/photo-1516257984-b1b4d707412e?w=2000&q=80&auto=format&fit=crop"
          alt=""
          fill
          priority
          sizes="(min-width: 1024px) 55vw, 100vw"
          className="object-cover photo-grade object-[70%_20%]"
        />
      </div>

      <div className="order-2 flex flex-col justify-center px-5 py-14 sm:px-8 sm:py-20 lg:order-1 lg:px-14 xl:px-20">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-accent"
        >
          {t("home.hero.eyebrow")}
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-5xl leading-[1.02] sm:text-6xl lg:text-6xl xl:text-7xl"
        >
          {t("home.hero.title")}
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-6 max-w-md text-base leading-relaxed text-fg-muted sm:text-lg"
        >
          {t("home.hero.subtitle")}
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.45 }}
          className="mt-9 flex flex-wrap items-center gap-6"
        >
          <LinkButton href="/shop" size="lg">
            {t("home.hero.cta")}
          </LinkButton>
          <Link
            href="/shop?category=boys"
            className="group inline-flex items-center gap-2 text-sm font-medium underline decoration-1 underline-offset-4"
          >
            {t("home.hero.ctaSecondary")}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
