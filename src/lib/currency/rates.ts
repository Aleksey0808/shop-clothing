export const CURRENCIES = ["USD", "EUR", "GBP", "UAH"] as const;
export type Currency = (typeof CURRENCIES)[number];

export const DEFAULT_CURRENCY: Currency = "USD";

/** Indicative, fixed demo rates against USD (the store's settlement currency). Not live market rates. */
export const RATES: Record<Currency, number> = {
  USD: 1,
  EUR: 0.92,
  GBP: 0.79,
  UAH: 41.5,
};

export const CURRENCY_LOCALE: Record<Currency, string> = {
  USD: "en-US",
  EUR: "de-DE",
  GBP: "en-GB",
  UAH: "uk-UA",
};

export function isCurrency(value: string | undefined | null): value is Currency {
  return !!value && (CURRENCIES as readonly string[]).includes(value);
}

export function convertFromUSD(amountUSD: number, currency: Currency): number {
  return amountUSD * RATES[currency];
}

export function formatMoney(amountUSD: number, currency: Currency): string {
  const converted = convertFromUSD(amountUSD, currency);
  return new Intl.NumberFormat(CURRENCY_LOCALE[currency], {
    style: "currency",
    currency,
    minimumFractionDigits: currency === "UAH" ? 0 : 2,
    maximumFractionDigits: currency === "UAH" ? 0 : 2,
  }).format(converted);
}
