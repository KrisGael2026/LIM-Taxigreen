import { Clock, UserCheck, ShieldCheck, MessageSquare } from "lucide-react";

export function TrustBar() {
  const items = [
    {
      icon: Clock,
      title: "Atención 24 Horas",
      description: "Operamos de día, tarde y madrugada todos los días del año.",
    },
    {
      icon: UserCheck,
      title: "Recojo con Cartel",
      description: "Esperamos en zona de llegadas con tu nombre o razón social.",
    },
    {
      icon: ShieldCheck,
      title: "Pagos 100% Locales",
      description: "Aceptamos Yape, Plin, Tarjeta Visa/Mastercard y Efectivo.",
    },
    {
      icon: MessageSquare,
      title: "Soporte Inmediato",
      description: "Atención directa por WhatsApp con confirmación previa.",
    },
  ];

  return (
    <section className="bg-slate-950 border-y border-slate-800/80 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {items.map((item, idx) => (
            <div
              key={idx}
              className="flex items-start gap-4 p-4 rounded-2xl bg-slate-900/60 border border-slate-800/80 hover:border-emerald-500/30 transition-colors"
            >
              <div className="w-10 h-10 rounded-xl bg-emerald-950/90 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0">
                <item.icon className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <h4 className="text-sm font-bold text-white tracking-tight">{item.title}</h4>
                <p className="text-xs text-slate-400 leading-relaxed">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
