"use client";

import Link from "next/link";
import { Camera, Mail, Globe } from "lucide-react";
import { Container } from "@/components/ui/container";
import { NewsletterForm } from "@/components/footer/newsletter-form";
import { useLocale } from "@/lib/i18n/context";
import { useCookieConsent } from "@/lib/cookie-consent-context";

export function Footer() {
  const { t } = useLocale();
  const { openPreferences } = useCookieConsent();
  const year = new Date().getFullYear();

  const shopLinks = [
    { label: t("nav.men"), href: "/shop?category=men" },
    { label: t("nav.boys"), href: "/shop?category=boys" },
    { label: t("nav.accessories"), href: "/shop?category=accessories" },
    { label: t("nav.shop"), href: "/shop" },
  ];
  const companyLinks = [
    { label: t("nav.about"), href: "/about" },
    { label: t("nav.contact"), href: "/contact" },
  ];
  const legalLinks = [
    { label: t("legal.terms"), href: "/legal/terms" },
    { label: t("legal.privacy"), href: "/legal/privacy" },
    { label: t("legal.shipping"), href: "/legal/shipping-returns" },
    { label: t("legal.currency"), href: "/legal/currency" },
    { label: t("legal.cookies"), href: "/legal/cookies" },
  ];

  return (
    <footer className="border-t border-border bg-bg-elevated">
      <Container className="grid grid-cols-2 gap-10 py-16 sm:grid-cols-2 lg:grid-cols-[1.3fr_0.8fr_0.8fr_1fr]">
        <div className="col-span-2 lg:col-span-1">
          <Link href="/" className="font-display text-2xl tracking-tight">
            COLT
          </Link>
          <p className="mt-3 max-w-xs text-sm text-fg-muted">{t("brand.tagline")}</p>
          <div className="mt-5 flex gap-3">
            {[Camera, Mail, Globe].map((Icon, i) => (
              <a
                key={i}
                href="#"
                aria-label="Social link"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-fg-muted transition-colors hover:border-accent hover:text-accent"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <FooterColumn title={t("footer.shop")} links={shopLinks} />
        <FooterColumn title={t("footer.company")} links={companyLinks} />

        <div>
          <h3 className="text-sm font-semibold">{t("home.newsletter.title")}</h3>
          <p className="mt-2 max-w-xs text-sm text-fg-muted">{t("home.newsletter.body")}</p>
          <div className="mt-4">
            <NewsletterForm />
          </div>
        </div>
      </Container>

      <div className="border-t border-border">
        <Container className="flex flex-col gap-4 py-6 text-xs text-fg-muted sm:flex-row sm:items-center sm:justify-between">
          <p>{t("footer.copyright", { year })}</p>
          <nav className="flex flex-wrap gap-x-5 gap-y-2">
            {legalLinks.map((link) => (
              <Link key={link.href} href={link.href} className="hover:text-fg">
                {link.label}
              </Link>
            ))}
            <button type="button" onClick={openPreferences} className="hover:text-fg">
              {t("cookieConsent.managePreferences")}
            </button>
          </nav>
        </Container>
        <Container className="pb-6 text-[0.7rem] text-fg-muted/80">{t("footer.madeFor")}</Container>
      </div>
    </footer>
  );
}

function FooterColumn({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <div>
      <h3 className="text-sm font-semibold">{title}</h3>
      <ul className="mt-3 flex flex-col gap-2.5">
        {links.map((link) => (
          <li key={link.href}>
            <Link href={link.href} className="text-sm text-fg-muted transition-colors hover:text-fg">
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
