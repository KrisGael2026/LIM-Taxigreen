"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Phone, Menu, X, Car, Globe, DollarSign } from "lucide-react";
import { CONTACT_CONFIG } from "@/config/contact";
import { generateSimpleWhatsAppLink } from "@/lib/whatsapp/generator";
import { trackEvent } from "@/lib/analytics/events";
import { useLanguage } from "@/context/LanguageContext";
import { TRANSLATIONS } from "@/config/i18n";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { language, setLanguage, currency, setCurrency } = useLanguage();
  const t = TRANSLATIONS[language].nav;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: t.services, href: "#servicios" },
    { name: t.fleet, href: "#flota" },
    { name: t.quote, href: "#cotizador" },
    { name: t.rates, href: "#tarifas" },
    { name: t.destinations, href: "#destinos" },
    { name: t.faq, href: "#faq" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-[#0b132b]/90 backdrop-blur-md border-b border-emerald-900/30 py-3 shadow-xl"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-600 to-teal-400 flex items-center justify-center shadow-lg shadow-emerald-900/40 group-hover:scale-105 transition-transform">
              <Car className="w-6 h-6 text-white" />
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-extrabold tracking-tight text-white flex items-center gap-1.5">
                TAXI<span className="text-emerald-400">GREEN</span>
              </span>
              <span className="text-[10px] text-emerald-400/90 font-medium tracking-wider uppercase">
                Traslados Privados 24/7
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-xs font-semibold text-slate-300 hover:text-emerald-400 transition-colors"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Actions & Selectors */}
          <div className="hidden sm:flex items-center gap-2.5">
            {/* Currency Switcher */}
            <div className="flex items-center p-1 rounded-xl bg-slate-900/90 border border-slate-800 text-[11px] font-bold">
              <button
                type="button"
                onClick={() => setCurrency("PEN")}
                className={`px-2 py-1 rounded-lg transition-all ${
                  currency === "PEN"
                    ? "bg-emerald-600 text-white shadow-sm"
                    : "text-slate-400 hover:text-white"
                }`}
                title="Soles (S/)"
              >
                S/
              </button>
              <button
                type="button"
                onClick={() => setCurrency("USD")}
                className={`px-2 py-1 rounded-lg transition-all ${
                  currency === "USD"
                    ? "bg-emerald-600 text-white shadow-sm"
                    : "text-slate-400 hover:text-white"
                }`}
                title="Dólares ($)"
              >
                $ USD
              </button>
            </div>

            {/* Language Switcher */}
            <div className="flex items-center p-1 rounded-xl bg-slate-900/90 border border-slate-800 text-[11px] font-bold">
              <button
                type="button"
                onClick={() => setLanguage("es")}
                className={`px-2.5 py-1 rounded-lg transition-all flex items-center gap-1 ${
                  language === "es"
                    ? "bg-emerald-600 text-white shadow-sm"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                <span>ES</span>
              </button>
              <button
                type="button"
                onClick={() => setLanguage("en")}
                className={`px-2.5 py-1 rounded-lg transition-all flex items-center gap-1 ${
                  language === "en"
                    ? "bg-emerald-600 text-white shadow-sm"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                <span>EN</span>
              </button>
            </div>

            <a
              href={`tel:${CONTACT_CONFIG.phonePrimary.replace(/\s+/g, "")}`}
              onClick={() => trackEvent("call_click", { source: "header" })}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold text-slate-200 bg-slate-800/80 border border-slate-700 hover:border-slate-600 transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-emerald-400" />
              <span>{CONTACT_CONFIG.phonePrimary}</span>
            </a>

            <a
              href={generateSimpleWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent("click_whatsapp_hero", { source: "header_btn" })}
              className="flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-emerald-500 hover:to-teal-400 shadow-md shadow-emerald-900/30 transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              <WhatsAppIcon className="w-4 h-4 fill-white" />
              <span>{t.quoteWhatsapp}</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg text-slate-300 hover:text-white bg-slate-800/50 border border-slate-700"
            aria-label="Abrir menú"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#0b132b] border-b border-slate-800 px-4 pt-4 pb-6 space-y-4">
          {/* Mobile Currency & Language Selectors */}
          <div className="flex items-center justify-between gap-3 pb-3 border-b border-slate-800">
            <div className="flex items-center gap-1.5 text-xs text-slate-300 font-semibold">
              <Globe className="w-4 h-4 text-emerald-400" />
              <span>Idioma:</span>
              <button
                onClick={() => setLanguage("es")}
                className={`px-2 py-0.5 rounded ${language === "es" ? "bg-emerald-600 text-white" : "text-slate-400"}`}
              >
                ES
              </button>
              <button
                onClick={() => setLanguage("en")}
                className={`px-2 py-0.5 rounded ${language === "en" ? "bg-emerald-600 text-white" : "text-slate-400"}`}
              >
                EN
              </button>
            </div>

            <div className="flex items-center gap-1.5 text-xs text-slate-300 font-semibold">
              <DollarSign className="w-4 h-4 text-emerald-400" />
              <span>Moneda:</span>
              <button
                onClick={() => setCurrency("PEN")}
                className={`px-2 py-0.5 rounded ${currency === "PEN" ? "bg-emerald-600 text-white" : "text-slate-400"}`}
              >
                S/
              </button>
              <button
                onClick={() => setCurrency("USD")}
                className={`px-2 py-0.5 rounded ${currency === "USD" ? "bg-emerald-600 text-white" : "text-slate-400"}`}
              >
                USD
              </button>
            </div>
          </div>

          <div className="flex flex-col space-y-3">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-base font-medium text-slate-200 hover:text-emerald-400 py-1"
              >
                {link.name}
              </a>
            ))}
          </div>

          <div className="pt-4 border-t border-slate-800/80 flex flex-col gap-3">
            <a
              href={`tel:${CONTACT_CONFIG.phonePrimary.replace(/\s+/g, "")}`}
              className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl text-sm font-semibold text-slate-200 bg-slate-800 border border-slate-700"
            >
              <Phone className="w-4 h-4 text-emerald-400" />
              <span>Llamar: {CONTACT_CONFIG.phonePrimary}</span>
            </a>

            <a
              href={generateSimpleWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full py-3 rounded-xl text-sm font-bold text-white bg-emerald-600"
            >
              <WhatsAppIcon className="w-4.5 h-4.5 fill-white" />
              <span>{t.quoteWhatsapp}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
