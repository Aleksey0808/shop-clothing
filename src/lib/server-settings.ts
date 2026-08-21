import { cookies } from "next/headers";
import { DEFAULT_LOCALE, isLocale, type Locale } from "@/lib/i18n/locales";
import { DEFAULT_CURRENCY, isCurrency, type Currency } from "@/lib/currency/rates";
import type { Theme } from "@/lib/theme/context";

export interface InitialSettings {
  theme: Theme;
  locale: Locale;
  currency: Currency;
}

/** Reads the theme/locale/currency cookies on the server so the first paint already matches the visitor's choice. */
export async function getInitialSettings(): Promise<InitialSettings> {
  const store = await cookies();

  const themeCookie = store.get("theme")?.value;
  const theme: Theme = themeCookie === "light" ? "light" : "dark";

  const localeCookie = store.get("locale")?.value;
  const locale: Locale = isLocale(localeCookie) ? localeCookie : DEFAULT_LOCALE;

  const currencyCookie = store.get("currency")?.value;
  const currency: Currency = isCurrency(currencyCookie) ? currencyCookie : DEFAULT_CURRENCY;

  return { theme, locale, currency };
}
