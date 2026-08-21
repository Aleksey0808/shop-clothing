import { hasCookieConsent } from "@/lib/cookie-consent";

/** Client-side helper for the small set of preference cookies (theme/locale/currency). */
const MAX_AGE_DAYS = 365;
const PREFERENCE_COOKIE_NAMES = ["theme", "locale", "currency"];

export function setCookie(name: string, value: string) {
  if (typeof document === "undefined") return;
  if (!hasCookieConsent()) return; // no consent yet (or declined) — don't persist the choice across visits
  const maxAge = MAX_AGE_DAYS * 24 * 60 * 60;
  document.cookie = `${name}=${encodeURIComponent(value)}; path=/; max-age=${maxAge}; SameSite=Lax`;
}

function deleteCookie(name: string) {
  if (typeof document === "undefined") return;
  document.cookie = `${name}=; path=/; max-age=0; SameSite=Lax`;
}

/** Called when the visitor declines cookies, so any already-set preference cookies stop lingering. */
export function clearPreferenceCookies() {
  PREFERENCE_COOKIE_NAMES.forEach(deleteCookie);
}
