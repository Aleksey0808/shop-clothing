"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu } from "lucide-react";
import { Container } from "@/components/ui/container";
import { LocaleSwitcher } from "@/components/header/locale-switcher";
import { CurrencySwitcher } from "@/components/header/currency-switcher";
import { ThemeToggle } from "@/components/header/theme-toggle";
import { CartButton } from "@/components/cart/cart-button";
import { MobileMenu } from "@/components/header/mobile-menu";
import { useLocale } from "@/lib/i18n/context";

const links = [
  { key: "nav.men", href: "/shop?category=men" },
  { key: "nav.boys", href: "/shop?category=boys" },
  { key: "nav.accessories", href: "/shop?category=accessories" },
  { key: "nav.shop", href: "/shop" },
  { key: "nav.about", href: "/about" },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { t } = useLocale();

  return (
    <>
      <div className="overflow-hidden border-b border-border bg-fg py-2 text-bg">
        <div className="flex whitespace-nowrap text-xs tracking-wide">
          <span className="animate-marquee flex shrink-0 gap-16 pr-16">
            <span>{t("header.announcement")}</span>
            <span>{t("header.announcement")}</span>
          </span>
          <span aria-hidden className="animate-marquee flex shrink-0 gap-16 pr-16">
            <span>{t("header.announcement")}</span>
            <span>{t("header.announcement")}</span>
          </span>
        </div>
      </div>

      <header className="sticky top-0 z-50 border-b border-border bg-bg">
        <Container className="flex h-16 items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label={t("header.menu")}
            className="flex h-9 w-9 items-center justify-center rounded-sm text-fg-muted hover:bg-surface-hover md:hidden"
          >
            <Menu className="h-5 w-5" />
          </button>

          <Link href="/" className="font-display text-2xl tracking-tight">
            COLT
          </Link>

          <nav className="hidden items-center gap-6 md:flex">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="group relative py-2 text-sm font-medium text-fg-muted transition-colors hover:text-fg"
              >
                {t(link.key)}
                <span className="absolute inset-x-0 -bottom-px h-px origin-left scale-x-0 bg-fg transition-transform duration-300 group-hover:scale-x-100" />
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-1">
            <LocaleSwitcher />
            <CurrencySwitcher />
            <ThemeToggle />
            <CartButton />
          </div>
        </Container>
      </header>

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}
