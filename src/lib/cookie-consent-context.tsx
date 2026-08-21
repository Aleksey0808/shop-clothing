"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { getConsent, setConsent, type ConsentStatus } from "@/lib/cookie-consent";
import { clearPreferenceCookies } from "@/lib/cookies";

interface CookieConsentContextValue {
  status: ConsentStatus | null;
  visible: boolean;
  accept: () => void;
  decline: () => void;
  openPreferences: () => void;
}

const CookieConsentContext = createContext<CookieConsentContextValue | null>(null);

export function CookieConsentProvider({ children }: { children: React.ReactNode }) {
  const [status, setStatus] = useState<ConsentStatus | null>(null);
  const [visible, setVisible] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const stored = getConsent();
    // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time hydration from localStorage, must run after mount to avoid an SSR mismatch
    setStatus(stored);
    setVisible(stored === null);
    setReady(true);
  }, []);

  const accept = useCallback(() => {
    setConsent("accepted");
    setStatus("accepted");
    setVisible(false);
  }, []);

  const decline = useCallback(() => {
    setConsent("declined");
    clearPreferenceCookies();
    setStatus("declined");
    setVisible(false);
  }, []);

  const openPreferences = useCallback(() => setVisible(true), []);

  const value = useMemo(
    () => ({ status, visible: ready && visible, accept, decline, openPreferences }),
    [status, visible, ready, accept, decline, openPreferences]
  );

  return <CookieConsentContext.Provider value={value}>{children}</CookieConsentContext.Provider>;
}

export function useCookieConsent() {
  const ctx = useContext(CookieConsentContext);
  if (!ctx) throw new Error("useCookieConsent must be used within a CookieConsentProvider");
  return ctx;
}
