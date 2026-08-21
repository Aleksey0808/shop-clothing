/** Whether the visitor has accepted or declined the three preference cookies (theme/locale/currency). */
const CONSENT_KEY = "colt-cookie-consent";

export type ConsentStatus = "accepted" | "declined";

export function getConsent(): ConsentStatus | null {
  if (typeof window === "undefined") return null;
  try {
    const value = window.localStorage.getItem(CONSENT_KEY);
    return value === "accepted" || value === "declined" ? value : null;
  } catch {
    return null;
  }
}

export function setConsent(status: ConsentStatus) {
  try {
    window.localStorage.setItem(CONSENT_KEY, status);
  } catch {
    // localStorage unavailable — the choice just won't be remembered next visit
  }
}

export function hasCookieConsent(): boolean {
  return getConsent() === "accepted";
}
