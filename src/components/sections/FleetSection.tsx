"use client";

import { useState } from "react";
import Image from "next/image";
import { VEHICLES_CONFIG } from "@/config/vehicles";
import { Users, Briefcase, Wind, Check } from "lucide-react";
import { generateWhatsAppUrl } from "@/lib/whatsapp/generator";
import { trackEvent } from "@/lib/analytics/events";
import { useLanguage } from "@/context/LanguageContext";
import { TRANSLATIONS } from "@/config/i18n";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

export function FleetSection() {
  const [selectedId, setSelectedId] = useState("sedan");
  const { language } = useLanguage();
  const t = TRANSLATIONS[language].fleet;

  const currentVehicle = VEHICLES_CONFIG.find((v) => v.id === selectedId) || VEHICLES_CONFIG[0];

  return (
    <section id="flota" className="py-20 lg:py-28 bg-slate-950 border-t border-slate-800 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-14">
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

        {/* Fleet Navigation Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {VEHICLES_CONFIG.map((v) => (
            <button
              key={v.id}
              onClick={() => {
                setSelectedId(v.id);
                trackEvent("select_vehicle", { vehicleId: v.id });
              }}
              className={`px-6 py-3 rounded-2xl text-xs font-bold transition-all ${
                selectedId === v.id
                  ? "bg-gradient-to-r from-emerald-600 to-teal-500 text-white shadow-lg shadow-emerald-950/50 scale-105"
                  : "bg-slate-900 border border-slate-800 text-slate-300 hover:border-slate-700"
              }`}
            >
              {v.name}
            </button>
          ))}
        </div>

        {/* Active Vehicle Detail Card */}
        <div className="glass-card rounded-3xl p-6 sm:p-8 lg:p-10 border border-slate-800 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Full Cover Image Container - 100% width, aspect ratio cover-center */}
          <div className="lg:col-span-6 relative w-full h-72 sm:h-96 rounded-2xl overflow-hidden border border-slate-800/80 shadow-2xl group">
            <Image
              src={currentVehicle.image}
              alt={`${currentVehicle.name} en Aeropuerto Jorge Chávez`}
              fill
              className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent pointer-events-none" />
            <div className="absolute bottom-3 left-3 right-3 p-2.5 rounded-xl bg-slate-950/80 backdrop-blur-md border border-slate-800 text-xs text-slate-300 flex items-center justify-between">
              <span className="font-semibold text-emerald-400">{t.pickupTag}</span>
              <span className="text-[10px] text-slate-400">{currentVehicle.name}</span>
            </div>
          </div>

          {/* Vehicle Details */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <span className="text-xs font-bold text-emerald-400 uppercase tracking-widest block mb-1">
                {currentVehicle.tagline}
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                {currentVehicle.name}
              </h3>
            </div>

            <p className="text-sm text-slate-300 leading-relaxed">
              {currentVehicle.description}
            </p>

            {/* Features Specs Grid */}
            <div className="grid grid-cols-3 gap-3 pt-2">
              <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 text-center">
                <Users className="w-5 h-5 text-emerald-400 mx-auto mb-1" />
                <span className="text-xs font-bold text-white block">Hasta {currentVehicle.passengers}</span>
                <span className="text-[10px] text-slate-400">{t.passengers}</span>
              </div>

              <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 text-center">
                <Briefcase className="w-5 h-5 text-emerald-400 mx-auto mb-1" />
                <span className="text-xs font-bold text-white block">Hasta {currentVehicle.luggage}</span>
                <span className="text-[10px] text-slate-400">{t.luggage}</span>
              </div>

              <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 text-center">
                <Wind className="w-5 h-5 text-emerald-400 mx-auto mb-1" />
                <span className="text-xs font-bold text-white block">A/C Incluido</span>
                <span className="text-[10px] text-slate-400">{t.ac}</span>
              </div>
            </div>

            {/* Recommended Uses */}
            <div>
              <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">{t.recommended}</h4>
              <div className="flex flex-wrap gap-2">
                {currentVehicle.popularFor.map((item, idx) => (
                  <span key={idx} className="inline-flex items-center gap-1 text-xs text-slate-300 bg-slate-900 px-3 py-1.5 rounded-lg border border-slate-800">
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span>{item}</span>
                  </span>
                ))}
              </div>
            </div>

            {/* Action */}
            <div className="pt-4">
              <a
                href={generateWhatsAppUrl({ vehicleType: currentVehicle.id })}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow-lg shadow-emerald-950/40 transition-all"
              >
                <WhatsAppIcon className="w-4 h-4 fill-white" />
                <span>{t.reserveBtn} ({currentVehicle.name})</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
