"use client";

import { useState } from "react";
import { Calculator, MapPin, Calendar, Clock, Car, Sparkles } from "lucide-react";
import { DISTRICT_RATES, calculateFare } from "@/config/rates";
import { generateWhatsAppUrl } from "@/lib/whatsapp/generator";
import { VehicleCategory } from "@/types";
import { trackEvent } from "@/lib/analytics/events";
import { useLanguage } from "@/context/LanguageContext";
import { TRANSLATIONS } from "@/config/i18n";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

export function QuickQuoteWidget() {
  const [districtId, setDistrictId] = useState("miraflores");
  const [tripDirection, setTripDirection] = useState<"to_airport" | "from_airport">("to_airport");
  const [vehicle, setVehicle] = useState<VehicleCategory>("sedan");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");

  const { language, formatPrice, usdDisclaimer, currency } = useLanguage();
  const t = TRANSLATIONS[language].quickQuote;

  const { price: rawPricePen, rateData: selectedRate } = calculateFare({
    districtId,
    vehicleType: vehicle,
  });

  const handleWhatsAppRedirect = (e: React.FormEvent) => {
    e.preventDefault();
    trackEvent("start_quote", { districtId, vehicle, tripDirection });

    const originText = tripDirection === "to_airport" ? selectedRate.district : "Aeropuerto Jorge Chávez";
    const destText = tripDirection === "to_airport" ? "Aeropuerto Jorge Chávez" : selectedRate.district;

    const waUrl = generateWhatsAppUrl({
      tripType: tripDirection === "to_airport" ? "airport_dropoff" : "airport_pickup",
      origin: originText,
      destination: destText,
      vehicleType: vehicle,
      date: date || "Hoy",
      time: time || "Lo antes posible",
      passengers: vehicle === "van" ? 6 : 2,
      luggage: vehicle === "van" ? 6 : 2,
    });

    window.open(waUrl, "_blank");
  };

  return (
    <div className="glass-card rounded-3xl p-6 shadow-2xl border border-slate-700/60 relative overflow-hidden group hover:border-emerald-500/40 transition-all duration-300">
      <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-5">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
            <Calculator className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
              <span>{t.title}</span>
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            </h3>
            <p className="text-[11px] text-slate-400">{t.subtitle}</p>
          </div>
        </div>
        <span className="text-[11px] font-semibold text-emerald-400 bg-emerald-950/80 px-2.5 py-1 rounded-full border border-emerald-500/20">
          {t.noHidden}
        </span>
      </div>

      <form onSubmit={handleWhatsAppRedirect} className="space-y-4">
        {/* Direction Switch */}
        <div className="grid grid-cols-2 gap-2 p-1 bg-slate-900/90 rounded-xl border border-slate-800">
          <button
            type="button"
            onClick={() => setTripDirection("to_airport")}
            className={`py-2 text-xs font-semibold rounded-lg transition-all ${
              tripDirection === "to_airport"
                ? "bg-gradient-to-r from-emerald-600 to-teal-500 text-white shadow-md"
                : "text-slate-400 hover:text-white"
            }`}
          >
            {t.toAirport}
          </button>
          <button
            type="button"
            onClick={() => setTripDirection("from_airport")}
            className={`py-2 text-xs font-semibold rounded-lg transition-all ${
              tripDirection === "from_airport"
                ? "bg-gradient-to-r from-emerald-600 to-teal-500 text-white shadow-md"
                : "text-slate-400 hover:text-white"
            }`}
          >
            {t.fromAirport}
          </button>
        </div>

        {/* District Selector */}
        <div>
          <label className="block text-xs font-medium text-slate-300 mb-1 flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-emerald-400" />
            <span>{tripDirection === "to_airport" ? t.originLabel : t.destLabel}</span>
          </label>
          <select
            value={districtId}
            onChange={(e) => setDistrictId(e.target.value)}
            className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-emerald-500 transition-colors"
          >
            {DISTRICT_RATES.map((rate) => (
              <option key={rate.id} value={rate.id}>
                {rate.district} ({rate.travelTimeMinutes})
              </option>
            ))}
          </select>
        </div>

        {/* Vehicle Selector */}
        <div>
          <label className="block text-xs font-medium text-slate-300 mb-1 flex items-center gap-1.5">
            <Car className="w-3.5 h-3.5 text-emerald-400" />
            <span>{t.vehicleLabel}</span>
          </label>
          <div className="grid grid-cols-4 gap-1.5">
            {[
              { id: "sedan", label: "Sedán" },
              { id: "suv", label: "SUV" },
              { id: "van", label: "Van" },
              { id: "vip", label: "VIP" },
            ].map((v) => (
              <button
                key={v.id}
                type="button"
                onClick={() => setVehicle(v.id as VehicleCategory)}
                className={`py-2 px-1 text-[11px] font-semibold rounded-xl border text-center transition-all ${
                  vehicle === v.id
                    ? "bg-emerald-950 border-emerald-500 text-emerald-300"
                    : "bg-slate-900/60 border-slate-800 text-slate-400 hover:border-slate-700"
                }`}
              >
                {v.label}
              </button>
            ))}
          </div>
        </div>

        {/* Date & Time */}
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-[11px] font-medium text-slate-400 mb-1 flex items-center gap-1">
              <Calendar className="w-3 h-3 text-emerald-400" />
              <span>{t.dateLabel}</span>
            </label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-emerald-500"
            />
          </div>
          <div>
            <label className="block text-[11px] font-medium text-slate-400 mb-1 flex items-center gap-1">
              <Clock className="w-3 h-3 text-emerald-400" />
              <span>{t.timeLabel}</span>
            </label>
            <input
              type="time"
              value={time}
              onChange={(e) => setTime(e.target.value)}
              className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-emerald-500"
            />
          </div>
        </div>

        {/* Price Box Result */}
        <div className="p-4 rounded-2xl bg-gradient-to-r from-slate-900 to-slate-950 border border-emerald-500/30 space-y-2">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-[11px] font-medium text-slate-400 block">{t.priceLabel}</span>
              <span className="text-2xl font-extrabold text-emerald-400 tabular-numbers">
                {formatPrice(rawPricePen)}
              </span>
            </div>
            <div className="text-right text-[11px] text-slate-400">
              <p>{t.distance}: {selectedRate.distanceKm}</p>
              <p className="text-emerald-400 font-medium">{selectedRate.travelTimeMinutes}</p>
            </div>
          </div>

          {currency === "USD" && (
            <p className="text-[10px] text-amber-300/90 italic pt-1 border-t border-slate-800">
              * {usdDisclaimer}
            </p>
          )}
        </div>

        {/* Submit CTA */}
        <button
          type="submit"
          className="w-full py-3.5 px-4 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-emerald-500 hover:to-teal-400 text-white text-xs font-bold shadow-lg shadow-emerald-950/50 flex items-center justify-center gap-2 transition-all hover:scale-[1.01]"
        >
          <WhatsAppIcon className="w-4 h-4 fill-white" />
          <span>{t.confirmBtn}</span>
        </button>
      </form>
    </div>
  );
}
