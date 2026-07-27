"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { quoteFormSchema, QuoteFormSchemaType } from "@/lib/validation/quoteSchema";
import { generateWhatsAppUrl } from "@/lib/whatsapp/generator";
import { ShieldCheck, Check, AlertCircle, Loader2 } from "lucide-react";
import { trackEvent } from "@/lib/analytics/events";
import { useLanguage } from "@/context/LanguageContext";
import { TRANSLATIONS } from "@/config/i18n";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

export function ReservationFormSection() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const { language } = useLanguage();
  const t = TRANSLATIONS[language].reservationForm;

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<QuoteFormSchemaType>({
    resolver: zodResolver(quoteFormSchema),
    defaultValues: {
      tripType: "airport_dropoff",
      passengers: 2,
      luggage: 2,
      vehicleType: "sedan",
    },
  });

  const onSubmit = async (data: QuoteFormSchemaType) => {
    setIsSubmitting(true);
    setErrorMessage("");
    trackEvent("submit_quote", { source: "reservation_form" });

    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        throw new Error("Ocurrió un inconveniente al enviar la solicitud.");
      }

      setIsSuccess(true);
      trackEvent("lead_success", { source: "reservation_form" });

      const waUrl = generateWhatsAppUrl(data);
      setTimeout(() => {
        window.open(waUrl, "_blank");
      }, 800);
    } catch (err: unknown) {
      console.error(err);
      setErrorMessage("No se pudo completar el envío en servidor. Te redirigiremos a WhatsApp directamente.");
      const waUrl = generateWhatsAppUrl(data);
      window.open(waUrl, "_blank");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="reserva" className="py-20 lg:py-28 bg-slate-950 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Benefits */}
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-950/80 border border-emerald-500/30 text-emerald-400 text-xs font-semibold uppercase tracking-wider">
              {t.tag}
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
              {t.title}
            </h2>

            <p className="text-sm text-slate-300 leading-relaxed">
              {t.desc}
            </p>

            <div className="space-y-4 pt-4 border-t border-slate-800">
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 rounded-full bg-emerald-600 text-white font-bold text-sm flex items-center justify-center shrink-0">
                  1
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white">{t.step1}</h4>
                  <p className="text-xs text-slate-400">{t.step1Sub}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-8 h-8 rounded-full bg-emerald-600 text-white font-bold text-sm flex items-center justify-center shrink-0">
                  2
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white">{t.step2}</h4>
                  <p className="text-xs text-slate-400">{t.step2Sub}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-8 h-8 rounded-full bg-emerald-600 text-white font-bold text-sm flex items-center justify-center shrink-0">
                  3
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white">{t.step3}</h4>
                  <p className="text-xs text-slate-400">{t.step3Sub}</p>
                </div>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 flex items-center gap-3 text-xs text-slate-300">
              <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0" />
              <span>{t.responseGuaranteed}</span>
            </div>
          </div>

          {/* Right Column: Form */}
          <div className="lg:col-span-7">
            <div className="glass-card rounded-3xl p-8 border border-slate-800 shadow-2xl">
              <h3 className="text-xl font-bold text-white mb-6">{t.formTitle}</h3>

              {isSuccess ? (
                <div className="p-6 rounded-2xl bg-emerald-950/80 border border-emerald-500/40 text-center space-y-4">
                  <div className="w-12 h-12 rounded-full bg-emerald-600 text-white flex items-center justify-center mx-auto">
                    <Check className="w-6 h-6" />
                  </div>
                  <h4 className="text-lg font-bold text-white">{t.successTitle}</h4>
                  <p className="text-xs text-slate-300">
                    {t.successDesc}
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                  {errorMessage && (
                    <div className="p-3 rounded-xl bg-red-950/80 border border-red-500/40 text-red-300 text-xs flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>{errorMessage}</span>
                    </div>
                  )}

                  {/* Trip Type */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">{t.tripType}</label>
                    <select
                      {...register("tripType")}
                      className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-emerald-500"
                    >
                      <option value="airport_dropoff">Traslado Hacia el Aeropuerto</option>
                      <option value="airport_pickup">Recojo Desde el Aeropuerto</option>
                      <option value="city_transfer">Traslado Urbano / Interdistrital</option>
                      <option value="hourly">Taxi por Horas</option>
                    </select>
                    {errors.tripType && <p className="text-[11px] text-red-400 mt-0.5">{errors.tripType.message}</p>}
                  </div>

                  {/* Origin & Destination */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1">{t.origin}</label>
                      <input
                        type="text"
                        placeholder="Ej. Av. Larco 456, Miraflores"
                        {...register("origin")}
                        className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-emerald-500 placeholder:text-slate-600"
                      />
                      {errors.origin && <p className="text-[11px] text-red-400 mt-0.5">{errors.origin.message}</p>}
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1">{t.dest}</label>
                      <input
                        type="text"
                        placeholder="Ej. Aeropuerto Jorge Chávez"
                        {...register("destination")}
                        className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-emerald-500 placeholder:text-slate-600"
                      />
                      {errors.destination && <p className="text-[11px] text-red-400 mt-0.5">{errors.destination.message}</p>}
                    </div>
                  </div>

                  {/* Date & Time */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1">{t.date}</label>
                      <input
                        type="date"
                        {...register("date")}
                        className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-emerald-500"
                      />
                      {errors.date && <p className="text-[11px] text-red-400 mt-0.5">{errors.date.message}</p>}
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1">{t.time}</label>
                      <input
                        type="time"
                        {...register("time")}
                        className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-emerald-500"
                      />
                      {errors.time && <p className="text-[11px] text-red-400 mt-0.5">{errors.time.message}</p>}
                    </div>
                  </div>

                  {/* Pax, Luggage & Vehicle */}
                  <div className="grid grid-cols-3 gap-3">
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-300 mb-1">{t.pax}</label>
                      <input
                        type="number"
                        min="1"
                        max="12"
                        {...register("passengers", { valueAsNumber: true })}
                        className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-semibold text-slate-300 mb-1">{t.bags}</label>
                      <input
                        type="number"
                        min="0"
                        max="12"
                        {...register("luggage", { valueAsNumber: true })}
                        className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-semibold text-slate-300 mb-1">{t.vehicle}</label>
                      <select
                        {...register("vehicleType")}
                        className="w-full bg-slate-900 border border-slate-700 rounded-xl px-2 py-2 text-[11px] text-white focus:outline-none focus:border-emerald-500"
                      >
                        <option value="sedan">Sedán</option>
                        <option value="suv">SUV</option>
                        <option value="van">Minivan</option>
                        <option value="vip">VIP</option>
                      </select>
                    </div>
                  </div>

                  {/* Contact Info */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1">{t.name}</label>
                      <input
                        type="text"
                        placeholder="Nombre completo"
                        {...register("passengerName")}
                        className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-emerald-500 placeholder:text-slate-600"
                      />
                      {errors.passengerName && <p className="text-[11px] text-red-400 mt-0.5">{errors.passengerName.message}</p>}
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1">{t.phone}</label>
                      <input
                        type="tel"
                        placeholder="+51 999 999 999"
                        {...register("passengerPhone")}
                        className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-emerald-500 placeholder:text-slate-600"
                      />
                      {errors.passengerPhone && <p className="text-[11px] text-red-400 mt-0.5">{errors.passengerPhone.message}</p>}
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-emerald-500 hover:to-teal-400 text-white text-xs font-bold shadow-lg flex items-center justify-center gap-2 transition-all disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Procesando...</span>
                      </>
                    ) : (
                      <>
                        <WhatsAppIcon className="w-4 h-4 fill-white" />
                        <span>{t.sendBtn}</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
