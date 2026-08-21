"use client";

import { LocaleProvider } from "@/lib/i18n/context";
import type { Locale } from "@/lib/i18n/locales";
import { CurrencyProvider } from "@/lib/currency/context";
import type { Currency } from "@/lib/currency/rates";
import { ThemeProvider, type Theme } from "@/lib/theme/context";
import { CartProvider } from "@/lib/cart/context";
import { CookieConsentProvider } from "@/lib/cookie-consent-context";

export function Providers({
  theme,
  locale,
  currency,
  children,
}: {
  theme: Theme;
  locale: Locale;
  currency: Currency;
  children: React.ReactNode;
}) {
  return (
    <ThemeProvider initialTheme={theme}>
      <LocaleProvider initialLocale={locale}>
        <CurrencyProvider initialCurrency={currency}>
          <CookieConsentProvider>
            <CartProvider>{children}</CartProvider>
          </CookieConsentProvider>
        </CurrencyProvider>
      </LocaleProvider>
    </ThemeProvider>
  );
}
