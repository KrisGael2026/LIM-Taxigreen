"use client";

import { Phone } from "lucide-react";
import { CONTACT_CONFIG } from "@/config/contact";
import { generateSimpleWhatsAppLink } from "@/lib/whatsapp/generator";
import { trackEvent } from "@/lib/analytics/events";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

export function StickyMobileCTA() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 lg:hidden bg-slate-950/95 backdrop-blur-lg border-t border-slate-800 p-3 shadow-2xl">
      <div className="grid grid-cols-2 gap-2">
        <a
          href={`tel:${CONTACT_CONFIG.phonePrimary.replace(/\s+/g, "")}`}
          onClick={() => trackEvent("call_click", { source: "sticky_mobile" })}
          className="flex items-center justify-center gap-2 py-3 px-3 rounded-xl bg-slate-800 text-slate-200 text-xs font-bold border border-slate-700 active:scale-[0.98]"
        >
          <Phone className="w-4 h-4 text-emerald-400" />
          <span>Llamada 24/7</span>
        </a>

        <a
          href={generateSimpleWhatsAppLink("Hola Taxi Green, requiero un taxi urgente al aeropuerto.")}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackEvent("click_whatsapp_sticky", { source: "sticky_mobile" })}
          className="flex items-center justify-center gap-2 py-3 px-3 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-500 text-white text-xs font-bold shadow-lg shadow-emerald-900/40 active:scale-[0.98]"
        >
          <WhatsAppIcon className="w-4 h-4 fill-white" />
          <span>Cotizar WhatsApp</span>
        </a>
      </div>
    </div>
  );
}
