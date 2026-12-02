import Link from "next/link";
import Image from "next/image";
import { Phone, Mail, MapPin, ShieldCheck, Clock } from "lucide-react";
import { BRAND_CONFIG } from "@/config/brand";
import { CONTACT_CONFIG } from "@/config/contact";
import { DISTRICT_RATES } from "@/config/rates";

export function Footer() {
  return (
    <footer className="bg-slate-950 border-t border-slate-800 text-slate-400 pt-16 pb-24 md:pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-slate-800/80">
          {/* Col 1: Brand & Compliance */}
          <div className="space-y-4">
            <Link href="/" className="inline-block group focus:outline-none">
              <div className=" px-3 py-1.5 rounded-xl shadow-md  inline-flex items-center group-hover:bg-slate-50 transition-all">
                <Image
                  src="/logo_green.png"
                  alt="Taxi Green"
                  width={160}
                  height={50}
                  className="h-8 w-auto object-contain"
                />
              </div>
            </Link>
            <p className="text-xs leading-relaxed text-slate-400">
              {BRAND_CONFIG.shortDescription}
            </p>
            <div className="flex items-center gap-2 text-xs text-emerald-400 font-medium">
              <Clock className="w-4 h-4" />
              <span>{CONTACT_CONFIG.operatingHours}</span>
            </div>
          </div>

          {/* Col 2: Fast Navigation */}
          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Navegación
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <a href="#servicios" className="hover:text-emerald-400 transition-colors">
                  Servicios de Traslado
                </a>
              </li>
              <li>
                <a href="#flota" className="hover:text-emerald-400 transition-colors">
                  Nuestra Flota (Sedán, SUV, Van)
                </a>
              </li>
              <li>
                <a href="#cotizador" className="hover:text-emerald-400 transition-colors">
                  Cotizador en Línea
                </a>
              </li>
              <li>
                <a href="#tarifas" className="hover:text-emerald-400 transition-colors">
                  Tarifario por Distrito
                </a>
              </li>
              <li>
                <a href="#destinos" className="hover:text-emerald-400 transition-colors">
                  Destinos Turísticos (Paracas, Huacachina)
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-emerald-400 transition-colors">
                  Preguntas Frecuentes
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: District Coverage */}
          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Cobertura en Lima & Callao
            </h4>
            <ul className="space-y-2 text-xs">
              {DISTRICT_RATES.slice(0, 6).map((rate) => (
                <li key={rate.id} className="flex justify-between items-center text-slate-400">
                  <span>Aeropuerto ↔ {rate.district}</span>
                  <span className="text-emerald-400/90 font-mono">S/ {rate.estimatedPriceSedan}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Contact & Channels */}
          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Atención al Cliente
            </h4>
            <div className="space-y-2.5 text-xs">
              <a
                href={`tel:${CONTACT_CONFIG.phonePrimary.replace(/\s+/g, "")}`}
                className="flex items-center gap-2 text-slate-300 hover:text-emerald-400"
              >
                <Phone className="w-4 h-4 text-emerald-400" />
                <span>{CONTACT_CONFIG.phonePrimary}</span>
              </a>
              <div className="flex items-center gap-2 text-slate-300">
                <Mail className="w-4 h-4 text-emerald-400" />
                <span>{CONTACT_CONFIG.email}</span>
              </div>
              <div className="flex items-start gap-2 text-slate-400">
                <MapPin className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>{CONTACT_CONFIG.address}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Legal Disclaimer Box */}
        <div className="mt-8 p-4 rounded-xl bg-slate-900/90 border border-slate-800 text-xs text-slate-400 leading-relaxed flex items-start gap-3">
          <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
          <div>
            <span className="font-semibold text-slate-300">Aviso de Transparencia y Protección al Consumidor: </span>
            {BRAND_CONFIG.disclaimer}
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-8 pt-6 border-t border-slate-900 flex flex-col md:flex-row justify-between items-center text-xs text-slate-500 gap-4">
          <p>© {new Date().getFullYear()} {BRAND_CONFIG.legalName}. Todos los derechos reservados.</p>
          <p className="text-[11px] text-slate-500">
            Diseñado para máxima conversión y seguridad de traslados aeroportuarios.
          </p>
        </div>
      </div>
    </footer>
  );
}
