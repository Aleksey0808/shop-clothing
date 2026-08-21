"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { clsx } from "clsx";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { useLocale } from "@/lib/i18n/context";
import { pickLocale } from "@/lib/i18n/locales";
import type { LegalPage } from "@/lib/legal-content";

const NAV = [
  { key: "legal.terms", href: "/legal/terms" },
  { key: "legal.privacy", href: "/legal/privacy" },
  { key: "legal.shipping", href: "/legal/shipping-returns" },
  { key: "legal.currency", href: "/legal/currency" },
  { key: "legal.cookies", href: "/legal/cookies" },
];

export function LegalLayout({ page }: { page: LegalPage }) {
  const { t, locale } = useLocale();
  const pathname = usePathname();

  return (
    <Container className="py-12 sm:py-16">
      <div className="grid gap-10 lg:grid-cols-[220px_1fr] lg:gap-16">
        <nav className="hidden flex-col gap-1 lg:flex">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.15em] text-fg-muted">
            {t("legal.moreDocuments")}
          </p>
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={clsx(
                "rounded-lg px-3 py-2 text-sm transition-colors",
                pathname === item.href ? "bg-surface-hover font-medium text-fg" : "text-fg-muted hover:text-fg"
              )}
            >
              {t(item.key)}
            </Link>
          ))}
        </nav>

        <Reveal className="max-w-2xl">
          <h1 className="font-display text-3xl sm:text-4xl">{pickLocale(page.title, locale)}</h1>
          <p className="mt-2 text-xs text-fg-muted">{t("legal.updated", { date: page.updated })}</p>
          <p className="mt-6 text-base leading-relaxed text-fg-muted">{pickLocale(page.intro, locale)}</p>

          <div className="mt-10 flex flex-col gap-8">
            {page.sections.map((section) => (
              <section key={section.heading.en}>
                <h2 className="font-display text-xl">{pickLocale(section.heading, locale)}</h2>
                <div className="mt-2.5 flex flex-col gap-3 text-sm leading-relaxed text-fg-muted">
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph.en}>{pickLocale(paragraph, locale)}</p>
                  ))}
                </div>
              </section>
            ))}
          </div>

          <nav className="mt-14 flex flex-col gap-1 border-t border-border pt-6 lg:hidden">
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.15em] text-fg-muted">
              {t("legal.moreDocuments")}
            </p>
            {NAV.filter((item) => item.href !== pathname).map((item) => (
              <Link key={item.href} href={item.href} className="rounded-lg px-1 py-1.5 text-sm text-fg-muted hover:text-fg">
                {t(item.key)}
              </Link>
            ))}
          </nav>
        </Reveal>
      </div>
    </Container>
  );
}
