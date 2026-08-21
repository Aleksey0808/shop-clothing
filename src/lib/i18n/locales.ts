export const LOCALES = ["en", "ru", "uk"] as const;
export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "en";

export const LOCALE_LABELS: Record<Locale, string> = {
  en: "English",
  ru: "Русский",
  uk: "Українська",
};

/** Text supplied in more than one language. `en` is the required fallback. */
export type LocalizedText = Partial<Record<Locale, string>> & { en: string };

export function pickLocale(text: LocalizedText, locale: Locale): string {
  return text[locale] ?? text.en;
}

export function isLocale(value: string | undefined | null): value is Locale {
  return !!value && (LOCALES as readonly string[]).includes(value);
}
