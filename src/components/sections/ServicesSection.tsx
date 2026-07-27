"use client";

import { SERVICES_CONFIG } from "@/config/services";
import { Plane, Briefcase, Clock, Users, Compass, Building2, ArrowRight } from "lucide-react";
import { generateSimpleWhatsAppLink } from "@/lib/whatsapp/generator";
import { trackEvent } from "@/lib/analytics/events";
import { Reveal } from "@/components/ui/Reveal";
import { useLanguage } from "@/context/LanguageContext";
import { TRANSLATIONS } from "@/config/i18n";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

const iconMap = {
  Plane: Plane,
  Briefcase: Briefcase,
  Clock: Clock,
  Users: Users,
  Compass: Compass,
  Building2: Building2,
};

export function ServicesSection() {
  const { language } = useLanguage();
  const t = TRANSLATIONS[language].services;

  return (
    <section id="servicios" className="py-20 lg:py-28 bg-[#0b132b] relative">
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

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES_CONFIG.map((service, i) => {
            const IconComponent = iconMap[service.iconName as keyof typeof iconMap] || Plane;

            return (
              <Reveal key={service.id} delay={(i % 3) * 90} className="h-full">
              <div
                className="glass-card glass-card-hover rounded-3xl p-7 h-full flex flex-col justify-between relative group overflow-hidden"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 rounded-2xl bg-emerald-950 border border-emerald-500/30 flex items-center justify-center text-emerald-400 group-hover:scale-110 transition-transform">
                      <IconComponent className="w-6 h-6" />
                    </div>
                    {service.badge && (
                      <span className="text-[10px] font-bold text-emerald-300 bg-emerald-950/90 border border-emerald-500/40 px-3 py-1 rounded-full">
                        {service.badge}
                      </span>
                    )}
                  </div>

                  <h3 className="text-lg font-bold text-white mb-2 tracking-tight">
                    {service.title}
                  </h3>
                  <p className="text-xs text-slate-300 leading-relaxed mb-4">
                    {service.shortDescription}
                  </p>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    {service.fullDescription}
                  </p>
                </div>

                <div className="pt-6 mt-6 border-t border-slate-800/80">
                  <a
                    href={generateSimpleWhatsAppLink(`Hola Taxi Green, deseo cotizar el servicio: ${service.title}`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackEvent("select_service", { serviceId: service.id })}
                    className="group/cta inline-flex items-center gap-2 text-xs font-bold text-emerald-400 hover:text-emerald-300 transition-colors"
                  >
                    <WhatsAppIcon className="w-3.5 h-3.5 fill-current shrink-0" />
                    <span>{t.quoteService}</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover/cta:translate-x-1" />
                  </a>
                </div>
              </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
