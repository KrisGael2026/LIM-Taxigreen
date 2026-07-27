"use client";

import { ArrowRight, Plane, UserCheck, DollarSign } from "lucide-react";
import { generateSimpleWhatsAppLink } from "@/lib/whatsapp/generator";
import { trackEvent } from "@/lib/analytics/events";
import { QuickQuoteWidget } from "@/components/forms/QuickQuoteWidget";
import { useLanguage } from "@/context/LanguageContext";
import { TRANSLATIONS } from "@/config/i18n";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

export function HeroSection() {
  const { language } = useLanguage();
  const t = TRANSLATIONS[language].hero;

  return (
    <section className="relative pt-28 pb-16 lg:pt-36 lg:pb-24 overflow-hidden bg-gradient-to-b from-[#060c1d] via-[#0b132b] to-[#0f1a3a]">
      {/* Background Lighting accents */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-emerald-500/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[400px] h-[300px] bg-teal-600/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Copy */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            {/* Eyebrow Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-950/80 border border-emerald-500/30 text-emerald-400 text-xs font-semibold tracking-wide">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>{t.eyebrow}</span>
            </div>

            {/* H1 Headline */}
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.15]">
              {t.headline}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-emerald-200">
                {t.headlineHighlight}
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-normal">
              {t.subtitle}
            </p>

            {/* Main CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <a
                href={generateSimpleWhatsAppLink("Hola Taxi Green, requiero cotizar un traslado al aeropuerto.")}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent("click_whatsapp_hero", { source: "hero_primary" })}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-7 py-4 rounded-2xl text-base font-bold text-white bg-gradient-to-r from-emerald-600 via-emerald-500 to-teal-500 hover:from-emerald-500 hover:to-teal-400 shadow-xl shadow-emerald-950/60 transition-all hover:scale-[1.02] active:scale-[0.98]"
              >
                <WhatsAppIcon className="w-5 h-5 fill-white" />
                <span>{t.ctaPrimary}</span>
                <ArrowRight className="w-4 h-4 ml-1" />
              </a>

              <a
                href="#tarifas"
                onClick={() => trackEvent("view_rates", { source: "hero_secondary" })}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-4 rounded-2xl text-sm font-semibold text-slate-200 bg-slate-900/80 border border-slate-700/80 hover:bg-slate-800 transition-colors"
              >
                <span>{t.ctaSecondary}</span>
              </a>
            </div>

            {/* Microcopy Trust Badges */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-6 border-t border-slate-800/80 text-left">
              <div className="flex items-center gap-2.5 p-2.5 rounded-xl bg-slate-900/50 border border-slate-800/60">
                <Plane className="w-5 h-5 text-emerald-400 shrink-0" />
                <div className="text-xs">
                  <p className="font-semibold text-slate-200">{t.flightTracking}</p>
                  <p className="text-slate-400 text-[11px]">{t.flightTrackingSub}</p>
                </div>
              </div>

              <div className="flex items-center gap-2.5 p-2.5 rounded-xl bg-slate-900/50 border border-slate-800/60">
                <UserCheck className="w-5 h-5 text-emerald-400 shrink-0" />
                <div className="text-xs">
                  <p className="font-semibold text-slate-200">{t.driverIdentified}</p>
                  <p className="text-slate-400 text-[11px]">{t.driverIdentifiedSub}</p>
                </div>
              </div>

              <div className="flex items-center gap-2.5 p-2.5 rounded-xl bg-slate-900/50 border border-slate-800/60">
                <DollarSign className="w-5 h-5 text-emerald-400 shrink-0" />
                <div className="text-xs">
                  <p className="font-semibold text-slate-200">{t.priceConfirmed}</p>
                  <p className="text-slate-400 text-[11px]">{t.priceConfirmedSub}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Quick Quote Form Widget */}
          <div className="lg:col-span-5 w-full">
            <QuickQuoteWidget />
          </div>
        </div>
      </div>
    </section>
  );
}
