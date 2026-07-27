import Image from "next/image";
import { ShieldCheck, UserCheck, Smartphone, CreditCard, Banknote, Building2, CheckCircle2 } from "lucide-react";
import { BRAND_CONFIG } from "@/config/brand";

export function TrustDetailsSection() {
  return (
    <section className="py-20 lg:py-28 bg-slate-950 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Editorial Info */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-950/80 border border-emerald-500/30 text-emerald-400 text-xs font-semibold uppercase tracking-wider">
              Seguridad & Protocolo Operativo
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
              ¿Por qué los viajeros eligen nuestro traslado privado?
            </h2>

            <p className="text-sm text-slate-300 leading-relaxed">
              En <strong className="text-white">{BRAND_CONFIG.name}</strong> eliminamos la incertidumbre de conseguir un transporte seguro a tu llegada o salida de Lima. Brindamos un servicio directo, personalizado y libre de intermediarios impersonales.
            </p>

            <div className="space-y-4 pt-2">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-emerald-950 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0 mt-0.5">
                  <UserCheck className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white">Recojo con Cartel y Conductor Identificado</h4>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Te recibimos en la puerta de salida de la sala de llegadas con un cartel con tu nombre o razón social. Datos completos del auto y chofer enviados con anticipación.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-emerald-950 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0 mt-0.5">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white">Monitoreo de Vuelo en Tiempo Real</h4>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Si tu vuelo se adelanta o retrasa, adecuamos nuestro horario sin penalizaciones ni cobros adicionales por esperas estándar.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-emerald-950 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0 mt-0.5">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white">Tarifa Acordada y Cerrada</h4>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    El precio que te brindamos por WhatsApp antes de abordar es el precio final que pagarás, con peajes y estacionamiento incluidos.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Driver Reception Photo & Payment Methods */}
          <div className="lg:col-span-6 space-y-6">
            {/* Realistic AI Driver Reception Image */}
            <div className="relative w-full h-72 sm:h-80 rounded-3xl overflow-hidden border border-slate-800 shadow-2xl group">
              <Image
                src="/images/trust/driver_welcome.png"
                alt="Conductor profesional con cartel de recepción en aeropuerto"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 p-3 rounded-2xl bg-slate-950/80 backdrop-blur-md border border-slate-800 flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold text-white block">Recojo Personalizado en Llegadas</span>
                  <span className="text-[10px] text-emerald-400">Cartel con Nombre + Seguimiento de Vuelo</span>
                </div>
                <span className="text-[10px] font-semibold text-slate-300 bg-emerald-950 px-2.5 py-1 rounded-full border border-emerald-500/30">
                  Incluido Sin Costo
                </span>
              </div>
            </div>

            {/* Payment Methods Card */}
            <div className="glass-card rounded-3xl p-6 border border-slate-800 space-y-4">
              <h3 className="text-sm font-bold text-white">Medios de Pago Flexibles</h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800 text-center">
                  <Smartphone className="w-5 h-5 text-purple-400 mx-auto mb-1" />
                  <span className="text-xs font-bold text-white block">Yape / Plin</span>
                </div>
                <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800 text-center">
                  <CreditCard className="w-5 h-5 text-blue-400 mx-auto mb-1" />
                  <span className="text-xs font-bold text-white block">POS / Tarjeta</span>
                </div>
                <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800 text-center">
                  <Banknote className="w-5 h-5 text-emerald-400 mx-auto mb-1" />
                  <span className="text-xs font-bold text-white block">Efectivo</span>
                </div>
                <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800 text-center">
                  <Building2 className="w-5 h-5 text-amber-400 mx-auto mb-1" />
                  <span className="text-xs font-bold text-white block">Factura</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
