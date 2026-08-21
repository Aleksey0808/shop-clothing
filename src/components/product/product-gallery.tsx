"use client";

import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { clsx } from "clsx";
import type { ProductImage } from "@/lib/products";
import { pickLocale } from "@/lib/i18n/locales";
import { useLocale } from "@/lib/i18n/context";

export function ProductGallery({ images }: { images: ProductImage[] }) {
  const [active, setActive] = useState(0);
  const { locale } = useLocale();

  return (
    <div>
      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-sm bg-surface">
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="absolute inset-0"
          >
            <Image
              src={images[active].src}
              alt={pickLocale(images[active].alt, locale)}
              fill
              priority
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="object-cover photo-grade"
            />
          </motion.div>
        </AnimatePresence>
      </div>
      {images.length > 1 && (
        <div className="mt-4 flex gap-3">
          {images.map((image, i) => (
            <button
              key={image.src}
              type="button"
              onClick={() => setActive(i)}
              aria-label={`Image ${i + 1}`}
              className={clsx(
                "relative h-20 w-16 shrink-0 overflow-hidden rounded-lg border-2 transition-colors",
                active === i ? "border-accent" : "border-transparent"
              )}
            >
              <Image src={image.src} alt={pickLocale(image.alt, locale)} fill sizes="64px" className="object-cover photo-grade" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
