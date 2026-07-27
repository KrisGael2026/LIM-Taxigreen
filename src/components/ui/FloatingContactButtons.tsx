"use client";

import React from "react";
import { Phone } from "lucide-react";
import { CONTACT_CONFIG } from "@/config/contact";
import { generateSimpleWhatsAppLink } from "@/lib/whatsapp/generator";
import { trackEvent } from "@/lib/analytics/events";
import { useLanguage } from "@/context/LanguageContext";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

export function FloatingContactButtons() {
  const { language } = useLanguage();
  const isEs = language === "es";

  return (
    <div className="fixed bottom-20 lg:bottom-6 right-4 lg:right-6 z-50 flex flex-col gap-2.5 lg:gap-3.5 items-end pointer-events-auto">
      {/* WhatsApp Floating Button */}
      <a
        href={generateSimpleWhatsAppLink("Hola Taxi Green, deseo cotizar un servicio de traslado.")}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackEvent("click_whatsapp_floating", { source: "floating_button" })}
        aria-label={isEs ? "Cotizar por WhatsApp" : "Quote on WhatsApp"}
        className="relative group/btn flex items-center justify-center w-11 h-11 lg:w-14 lg:h-14 rounded-full bg-[#25D366] text-white shadow-lg shadow-[#25D366]/40 hover:bg-[#20bd5a] hover:scale-110 active:scale-95 transition-all duration-300"
      >
        <WhatsAppIcon className="w-5.5 h-5.5 lg:w-7 lg:h-7 fill-white" />

        {/* Tooltip Hover Badge */}
        <span className="hidden sm:inline-block absolute right-16 top-1/2 -translate-y-1/2 px-3 py-1.5 rounded-xl bg-slate-900/90 text-white text-xs font-semibold whitespace-nowrap border border-slate-700 opacity-0 group-hover/btn:opacity-100 transition-opacity duration-200 pointer-events-none shadow-lg">
          {isEs ? "Cotizar por WhatsApp 24/7" : "WhatsApp 24/7 Quote"}
        </span>
      </a>

      {/* Phone Call Floating Button */}
      <a
        href={`tel:${CONTACT_CONFIG.phonePrimary.replace(/\s+/g, "")}`}
        onClick={() => trackEvent("call_click_floating", { source: "floating_button" })}
        aria-label={isEs ? `Llamar al ${CONTACT_CONFIG.phonePrimary}` : `Call ${CONTACT_CONFIG.phonePrimary}`}
        className="relative group/btn flex items-center justify-center w-11 h-11 lg:w-14 lg:h-14 rounded-full bg-emerald-600 text-white shadow-lg shadow-emerald-950/60 hover:bg-emerald-500 hover:scale-110 active:scale-95 transition-all duration-300"
      >
        <Phone className="w-5 h-5 lg:w-6 lg:h-6 fill-white stroke-none" />

        {/* Tooltip Hover Badge */}
        <span className="hidden sm:inline-block absolute right-16 top-1/2 -translate-y-1/2 px-3 py-1.5 rounded-xl bg-slate-900/90 text-white text-xs font-semibold whitespace-nowrap border border-slate-700 opacity-0 group-hover/btn:opacity-100 transition-opacity duration-200 pointer-events-none shadow-lg">
          {isEs ? `Llamar: ${CONTACT_CONFIG.phonePrimary}` : `Call: ${CONTACT_CONFIG.phonePrimary}`}
        </span>
      </a>
    </div>
  );
}
