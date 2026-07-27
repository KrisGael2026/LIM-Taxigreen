"use client";

import { DISTRICT_RATES } from "@/config/rates";
import { Clock, CheckCircle2, DollarSign } from "lucide-react";
import { generateWhatsAppUrl } from "@/lib/whatsapp/generator";
import { trackEvent } from "@/lib/analytics/events";
import { useLanguage } from "@/context/LanguageContext";
import { TRANSLATIONS } from "@/config/i18n";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

export function RatesTableSection() {
  const { language, formatPrice, currency, usdDisclaimer } = useLanguage();
  const t = TRANSLATIONS[language].ratesTable;

  return (
    <section id="tarifas" className="py-20 lg:py-28 bg-[#0b132b] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-950/80 border border-emerald-500/30 text-emerald-400 text-xs font-semibold uppercase tracking-wider">
            {t.tag}
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            {t.title}
          </h2>
          <p className="text-sm sm:text-base text-slate-300">
            {t.subtitle}
          </p>
        </div>

        {/* Desktop Table View */}
        <div className="hidden lg:block glass-card rounded-3xl border border-slate-800 overflow-hidden shadow-2xl">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-slate-900/90 text-slate-300 uppercase tracking-wider border-b border-slate-800">
                <th className="py-4 px-6 font-bold">{t.colRoute}</th>
                <th className="py-4 px-4 font-bold">{t.colTime}</th>
                <th className="py-4 px-4 font-bold text-center">{t.colSedan}</th>
                <th className="py-4 px-4 font-bold text-center">{t.colSuv}</th>
                <th className="py-4 px-4 font-bold text-center">{t.colVan}</th>
                <th className="py-4 px-6 text-right font-bold">{t.colAction}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 text-slate-200">
              {DISTRICT_RATES.map((rate) => (
                <tr key={rate.id} className="hover:bg-slate-900/40 transition-colors">
                  <td className="py-4 px-6">
                    <div className="font-bold text-white text-sm">{rate.district}</div>
                    <div className="text-[11px] text-slate-400">{rate.zone}</div>
                  </td>
                  <td className="py-4 px-4 text-slate-300">
                    <div className="flex items-center gap-1.5 font-medium">
                      <Clock className="w-3.5 h-3.5 text-emerald-400" />
                      <span>{rate.travelTimeMinutes}</span>
                    </div>
                  </td>
                  <td className="py-4 px-4 text-center font-bold text-emerald-400 text-sm tabular-numbers">
                    {formatPrice(rate.estimatedPriceSedan)}
                  </td>
                  <td className="py-4 px-4 text-center font-bold text-emerald-400 text-sm tabular-numbers">
                    {formatPrice(rate.estimatedPriceSuv)}
                  </td>
                  <td className="py-4 px-4 text-center font-bold text-emerald-400 text-sm tabular-numbers">
                    {formatPrice(rate.estimatedPriceVan)}
                  </td>
                  <td className="py-4 px-6 text-right">
                    <a
                      href={generateWhatsAppUrl({
                        tripType: "airport_dropoff",
                        origin: rate.district,
                        destination: "Aeropuerto Jorge Chávez",
                      })}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => trackEvent("view_rates", { districtId: rate.id })}
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-emerald-600/90 hover:bg-emerald-500 text-white font-semibold text-[11px] transition-colors"
                    >
                      <WhatsAppIcon className="w-3 h-3 fill-white" />
                      <span>{t.quoteBtn}</span>
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Cards View */}
        <div className="lg:hidden grid grid-cols-1 sm:grid-cols-2 gap-4">
          {DISTRICT_RATES.map((rate) => (
            <div key={rate.id} className="glass-card rounded-2xl p-5 border border-slate-800 space-y-3">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-bold text-white text-base">{rate.district}</h3>
                  <span className="text-[11px] text-slate-400">{rate.zone}</span>
                </div>
                <div className="flex items-center gap-1 text-xs text-emerald-400 font-medium">
                  <Clock className="w-3.5 h-3.5" />
                  <span>{rate.travelTimeMinutes}</span>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2 py-2 border-y border-slate-800/80 text-center">
                <div>
                  <span className="text-[10px] text-slate-400 block">Sedán</span>
                  <span className="text-xs font-bold text-emerald-400">{formatPrice(rate.estimatedPriceSedan)}</span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 block">SUV</span>
                  <span className="text-xs font-bold text-emerald-400">{formatPrice(rate.estimatedPriceSuv)}</span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 block">Van</span>
                  <span className="text-xs font-bold text-emerald-400">{formatPrice(rate.estimatedPriceVan)}</span>
                </div>
              </div>

              <a
                href={generateWhatsAppUrl({
                  tripType: "airport_dropoff",
                  origin: rate.district,
                  destination: "Aeropuerto Jorge Chávez",
                })}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 rounded-xl bg-emerald-600 text-white text-xs font-bold flex items-center justify-center gap-2"
              >
                <WhatsAppIcon className="w-4 h-4 fill-white" />
                <span>{t.quoteBtn} WhatsApp</span>
              </a>
            </div>
          ))}
        </div>

        {/* Conditions & Currency Disclaimer Footnote */}
        <div className="mt-8 p-4 rounded-2xl bg-slate-900/60 border border-slate-800 text-xs text-slate-400 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>{t.footnote}</span>
          </div>
          {currency === "USD" && (
            <div className="flex items-center gap-1.5 text-amber-300 font-medium">
              <DollarSign className="w-3.5 h-3.5 shrink-0" />
              <span>{usdDisclaimer}</span>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
