"use client";

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  startTransition,
} from "react";
import { LANG_COOKIE } from "@/config/i18n";

export type Language = "es" | "en";
export type Currency = "PEN" | "USD";

export const EXCHANGE_RATE_USD = 3.40; // S/ 3.40 per $1 USD

interface LanguageContextProps {
  language: Language;
  currency: Currency;
  setLanguage: (lang: Language) => void;
  setCurrency: (curr: Currency) => void;
  formatPrice: (amountInPen: number) => string;
  usdDisclaimer: string;
}

const LanguageContext = createContext<LanguageContextProps | undefined>(undefined);

type StartViewTransition = (
  arg: (() => void) | { update: () => void; types?: string[] }
) => unknown;

/**
 * Ejecuta el update dentro de una View Transition cuando el navegador la soporta.
 *
 * El `type` marca la transición para que globals.css anime el snapshot `root`
 * sólo aquí. El resto de View Transitions de la página (carrusel) no deben
 * animar la página completa.
 */
function withViewTransition(update: () => void, type?: string) {
  const doc = typeof document !== "undefined" ? document : undefined;

  if (doc && "startViewTransition" in doc) {
    const start = (doc as Document & { startViewTransition: StartViewTransition })
      .startViewTransition;
    const run = () => startTransition(update);

    // La forma con objeto (types) requiere Chrome 125+; si no, se degrada al callback.
    try {
      start.call(doc, type ? { update: run, types: [type] } : run);
    } catch {
      start.call(doc, run);
    }
    return;
  }

  startTransition(update);
}

function readLangCookie(): Language | null {
  if (typeof document === "undefined") return null;
  const match = document.cookie.match(
    new RegExp(`(?:^|;\\s*)${LANG_COOKIE}=(es|en)`)
  );
  return (match?.[1] as Language) ?? null;
}

function writeLangCookie(lang: Language) {
  document.cookie = `${LANG_COOKIE}=${lang}; path=/; max-age=${60 * 60 * 24 * 365}; samesite=lax`;
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  // El render del servidor es siempre "es" (mercado principal + SEO en español).
  // El idioma real llega en la cookie que escribe src/proxy.ts a partir del país.
  const [language, setLangState] = useState<Language>("es");
  const [currency, setCurrencyState] = useState<Currency>("PEN");

  const changeLanguage = useCallback(
    (newLang: Language) => {
      if (newLang === language) return;
      writeLangCookie(newLang);
      withViewTransition(() => setLangState(newLang), "lang-switch");
    },
    [language]
  );

  const changeCurrency = useCallback(
    (newCurr: Currency) => {
      if (newCurr === currency) return;
      withViewTransition(() => setCurrencyState(newCurr), "lang-switch");
    },
    [currency]
  );

  // Al montar, aplicamos el idioma detectado por geolocalización.
  useEffect(() => {
    const detected = readLangCookie();
    if (!detected || detected === "es") return;

    withViewTransition(() => {
      setLangState(detected);
      // Fuera de LATAM mostramos el precio en dólares por defecto.
      setCurrencyState("USD");
    }, "lang-switch");
  }, []);

  // Mantenemos <html lang> sincronizado para lectores de pantalla y traductores.
  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const formatPrice = (amountInPen: number): string => {
    if (currency === "USD") {
      const amountInUsd = (amountInPen / EXCHANGE_RATE_USD).toFixed(2);
      return `$ ${amountInUsd} USD`;
    }
    return `S/ ${amountInPen} PEN`;
  };

  const usdDisclaimer =
    language === "es"
      ? "Tipo de cambio referencial S/ 3.40 por $1 USD, sujeto a la cotización del día."
      : "Referential exchange rate S/ 3.40 per $1 USD, subject to daily fluctuations.";

  return (
    <LanguageContext.Provider
      value={{
        language,
        currency,
        setLanguage: changeLanguage,
        setCurrency: changeCurrency,
        formatPrice,
        usdDisclaimer,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
