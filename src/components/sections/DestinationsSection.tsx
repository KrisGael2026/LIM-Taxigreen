"use client";

import { DESTINATIONS_CONFIG } from "@/config/destinations";
import { Clock, Car } from "lucide-react";
import { generateWhatsAppUrl } from "@/lib/whatsapp/generator";
import { trackEvent } from "@/lib/analytics/events";
import { Reveal } from "@/components/ui/Reveal";
import { useLanguage } from "@/context/LanguageContext";
import { TRANSLATIONS } from "@/config/i18n";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

export function DestinationsSection() {
  const { language } = useLanguage();
  const t = TRANSLATIONS[language].destinations;

  return (
    <section id="destinos" className="py-20 lg:py-28 bg-slate-950 border-t border-slate-800 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-950/80 border border-emerald-500/30 text-emerald-400 text-xs font-semibold uppercase tracking-wider">
            {t.tag}
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            {t.title}
          </h2>
          <p className="text-sm sm:text-base text-slate-400">
            {t.subtitle}
          </p>
        </div>

        {/* Destinations Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {DESTINATIONS_CONFIG.map((dest, i) => (
            <Reveal key={dest.id} delay={(i % 3) * 90} className="h-full">
            <div
              className="glass-card glass-card-hover rounded-3xl p-6 h-full flex flex-col justify-between border border-slate-800 relative overflow-hidden group"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-emerald-400 bg-emerald-950 px-2.5 py-1 rounded-md border border-emerald-500/30">
                    {dest.department}
                  </span>
                  <div className="flex items-center gap-1 text-xs text-slate-400">
                    <Clock className="w-3.5 h-3.5 text-emerald-400" />
                    <span>{dest.travelTime}</span>
                  </div>
                </div>

                <h3 className="text-xl font-bold text-white tracking-tight">{dest.name}</h3>

                <p className="text-xs text-slate-300 leading-relaxed">
                  {dest.description}
                </p>

                <div className="flex items-center gap-2 text-xs text-slate-400 pt-2 border-t border-slate-800/60">
                  <Car className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>{t.recommended} <strong className="text-slate-200 font-semibold">{dest.recommendedVehicle}</strong></span>
                </div>
              </div>

              <div className="pt-5 mt-5 border-t border-slate-800/80">
                <a
                  href={generateWhatsAppUrl({
                    tripType: "city_transfer",
                    origin: "Aeropuerto Jorge Chávez",
                    destination: dest.name,
                  })}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent("select_service", { destination: dest.id })}
                  className="w-full py-2.5 rounded-xl bg-slate-900 hover:bg-emerald-950 border border-slate-800 hover:border-emerald-500/40 text-emerald-400 hover:text-emerald-300 text-xs font-bold flex items-center justify-center gap-2 transition-all duration-300 hover:gap-3"
                >
                  <WhatsAppIcon className="w-3.5 h-3.5 fill-current shrink-0" />
                  <span>{t.quoteDest} {dest.name}</span>
                </a>
              </div>
            </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
