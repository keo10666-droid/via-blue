"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { usePathname } from "next/navigation";

export type SiteLocale = "en" | "de" | "fr" | "ro" | "ru" | "it" | "pl";
type LocaleContextValue = { locale: SiteLocale; setLocale: (locale: SiteLocale) => void };
const LocaleContext = createContext<LocaleContextValue | null>(null);

export function LocaleProvider({ initialLocale, children }: { initialLocale: SiteLocale; children: React.ReactNode }) {
  const pathname = usePathname();
  const [locale, setLocaleState] = useState<SiteLocale>(initialLocale);
  useEffect(() => {
    const pathLocale = pathname.match(/^\\/(de|fr|ro|ru|it|pl)(?:\\/|$)/)?.[1] as SiteLocale | undefined;
    if (pathLocale) setLocaleState(pathLocale);
  }, [pathname]);
  const value = useMemo(() => ({
    locale,
    setLocale(next: SiteLocale) {
      setLocaleState(next);
      try {
        window.localStorage.setItem("via-blue-language", next);
        const options = "Path=/; Max-Age=31536000; SameSite=Lax";
        document.cookie = "via-blue-language=" + next + "; " + options;
        document.cookie = "via-blue-language-selected=" + next + "; " + options;
      } catch {}
      window.dispatchEvent(new CustomEvent("via-blue-language-change", { detail: next }));
    },
  }), [locale]);
  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useSiteLocale() {
  const value = useContext(LocaleContext);
  if (!value) throw new Error("useSiteLocale must be used inside LocaleProvider");
  return value;
}
