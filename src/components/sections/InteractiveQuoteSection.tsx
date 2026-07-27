"use client";

import { useState } from "react";
import { Calculator, MapPin, Calendar, Clock, Users, Briefcase, Plane, CheckCircle2 } from "lucide-react";
import { DISTRICT_RATES, calculateFare } from "@/config/rates";
import { generateWhatsAppUrl } from "@/lib/whatsapp/generator";
import { VehicleCategory } from "@/types";
import { trackEvent } from "@/lib/analytics/events";
import { useLanguage } from "@/context/LanguageContext";
import { TRANSLATIONS } from "@/config/i18n";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

export function InteractiveQuoteSection() {
  const [districtId, setDistrictId] = useState("miraflores");
  const [tripType, setTripType] = useState<"airport_dropoff" | "airport_pickup">("airport_dropoff");
  const [vehicle, setVehicle] = useState<VehicleCategory>("sedan");
  const [passengers, setPassengers] = useState(2);
  const [luggage, setLuggage] = useState(2);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [flightNumber, setFlightNumber] = useState("");
  const [passengerName, setPassengerName] = useState("");

  const { language, formatPrice, currency, usdDisclaimer } = useLanguage();
  const t = TRANSLATIONS[language].quoteSection;

  const { price: rawPricePen, rateData: selectedRate } = calculateFare({
    districtId,
    vehicleType: vehicle,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    trackEvent("submit_quote", { districtId, vehicle, tripType, passengers });

    const origin = tripType === "airport_dropoff" ? selectedRate.district : "Aeropuerto Jorge Chávez";
    const destination = tripType === "airport_dropoff" ? "Aeropuerto Jorge Chávez" : selectedRate.district;

    const waUrl = generateWhatsAppUrl({
      tripType,
      origin,
      destination,
      date,
      time,
      passengers,
      luggage,
      vehicleType: vehicle,
      flightNumber,
      passengerName,
    });

    window.open(waUrl, "_blank");
  };

  return (
    <section id="cotizador" className="py-20 lg:py-28 bg-[#0b132b] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto glass-card rounded-3xl p-6 sm:p-10 border border-slate-700/60 shadow-2xl">
          {/* Header */}
          <div className="text-center space-y-3 mb-8">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-950/80 border border-emerald-500/30 text-emerald-400 text-xs font-semibold uppercase tracking-wider">
              <Calculator className="w-3.5 h-3.5" />
              <span>{t.tag}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              {t.title}
            </h2>
            <p className="text-xs sm:text-sm text-slate-300">
              {t.subtitle}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Step 1: Trip Type Selector */}
            <div className="grid grid-cols-2 gap-3 p-1.5 bg-slate-950/80 rounded-2xl border border-slate-800">
              <button
                type="button"
                onClick={() => setTripType("airport_dropoff")}
                className={`py-3 px-4 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 ${
                  tripType === "airport_dropoff"
                    ? "bg-gradient-to-r from-emerald-600 to-teal-500 text-white shadow-md"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                <span>{t.outbound}</span>
              </button>
              <button
                type="button"
                onClick={() => setTripType("airport_pickup")}
                className={`py-3 px-4 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 ${
                  tripType === "airport_pickup"
                    ? "bg-gradient-to-r from-emerald-600 to-teal-500 text-white shadow-md"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                <span>{t.inbound}</span>
              </button>
            </div>

            {/* Form Fields Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {/* District */}
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5 flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-emerald-400" />
                  <span>{tripType === "airport_dropoff" ? t.origin : t.destination}</span>
                </label>
                <select
                  value={districtId}
                  onChange={(e) => setDistrictId(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-emerald-500 transition-colors"
                >
                  {DISTRICT_RATES.map((r) => (
                    <option key={r.id} value={r.id}>
                      {r.district} — Est. {r.travelTimeMinutes}
                    </option>
                  ))}
                </select>
              </div>

              {/* Vehicle */}
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5 flex items-center gap-1.5">
                  <Plane className="w-4 h-4 text-emerald-400" />
                  <span>{t.vehicleCategory}</span>
                </label>
                <select
                  value={vehicle}
                  onChange={(e) => setVehicle(e.target.value as VehicleCategory)}
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-emerald-500 transition-colors"
                >
                  <option value="sedan">Sedán Confort (1-3 Pax / 2 Maletas)</option>
                  <option value="suv">SUV Confort Plus (1-4 Pax / 4 Maletas)</option>
                  <option value="van">Minivan Grupal (1-10 Pax / 8 Maletas)</option>
                  <option value="vip">Ejecutivo VIP (Servicio Premium)</option>
                </select>
              </div>

              {/* Date */}
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5 flex items-center gap-1.5">
                  <Calendar className="w-4 h-4 text-emerald-400" />
                  <span>{t.travelDate}</span>
                </label>
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-emerald-500"
                />
              </div>

              {/* Time */}
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5 flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-emerald-400" />
                  <span>{t.approxTime}</span>
                </label>
                <input
                  type="time"
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-emerald-500"
                />
              </div>

              {/* Passengers & Luggage */}
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5 flex items-center gap-1.5">
                  <Users className="w-4 h-4 text-emerald-400" />
                  <span>{t.numPax}</span>
                </label>
                <input
                  type="number"
                  min="1"
                  max="12"
                  value={passengers}
                  onChange={(e) => setPassengers(parseInt(e.target.value) || 1)}
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5 flex items-center gap-1.5">
                  <Briefcase className="w-4 h-4 text-emerald-400" />
                  <span>{t.numBags}</span>
                </label>
                <input
                  type="number"
                  min="0"
                  max="12"
                  value={luggage}
                  onChange={(e) => setLuggage(parseInt(e.target.value) || 0)}
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-emerald-500"
                />
              </div>

              {/* Optional Flight & Name */}
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                  {t.flightNum}
                </label>
                <input
                  type="text"
                  placeholder="Ej. LA2034 / AV802"
                  value={flightNumber}
                  onChange={(e) => setFlightNumber(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-emerald-500 placeholder:text-slate-600"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                  {t.passengerName}
                </label>
                <input
                  type="text"
                  placeholder="Ej. Juan Pérez"
                  value={passengerName}
                  onChange={(e) => setPassengerName(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-emerald-500 placeholder:text-slate-600"
                />
              </div>
            </div>

            {/* Estimated Price Display Banner */}
            <div className="p-6 rounded-2xl bg-gradient-to-r from-slate-950 via-slate-900 to-emerald-950/60 border border-emerald-500/40 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <span className="text-xs font-medium text-slate-400 block">{t.calcTitle}</span>
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-extrabold text-emerald-400 tabular-numbers">
                    {formatPrice(rawPricePen)}
                  </span>
                </div>
                <p className="text-[11px] text-slate-400 mt-1 flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  <span>{t.tollIncluded}</span>
                </p>
                {currency === "USD" && (
                  <p className="text-[10px] text-amber-300/90 italic pt-1 border-t border-slate-800 mt-2">
                    * {usdDisclaimer}
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-emerald-500 hover:to-teal-400 text-white text-xs font-bold shadow-xl shadow-emerald-950/50 flex items-center justify-center gap-2 transition-all hover:scale-[1.02]"
              >
                <WhatsAppIcon className="w-4 h-4 fill-white" />
                <span>{t.submitBtn}</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
