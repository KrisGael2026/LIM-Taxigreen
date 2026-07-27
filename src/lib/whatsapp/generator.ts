import { CONTACT_CONFIG } from "@/config/contact";
import { QuoteFormData } from "@/types";

export function generateWhatsAppUrl(data: Partial<QuoteFormData>): string {
  const phone = CONTACT_CONFIG.whatsappNumber;

  let tripTypeLabel = "Traslado Aeropuerto";
  if (data.tripType === "airport_dropoff") tripTypeLabel = "Traslado Hacia el Aeropuerto";
  if (data.tripType === "airport_pickup") tripTypeLabel = "Recojo Desde el Aeropuerto";
  if (data.tripType === "city_transfer") tripTypeLabel = "Traslado Urbano / Interdistrital";
  if (data.tripType === "hourly") tripTypeLabel = "Servicio de Taxi por Horas";

  let vehicleLabel = "Sedán Confort";
  if (data.vehicleType === "suv") vehicleLabel = "SUV Confort Plus";
  if (data.vehicleType === "van") vehicleLabel = "Minivan Grupal (10 pas.)";
  if (data.vehicleType === "vip") vehicleLabel = "Ejecutivo VIP";

  const lines = [
    `*¡Hola Taxi Green! Quisiera cotizar un traslado:*`,
    ``,
    `• *Tipo de Servicio:* ${tripTypeLabel}`,
    `• *Origen:* ${data.origin || "Por especificar"}`,
    `• *Destino:* ${data.destination || "Por especificar"}`,
    `• *Fecha:* ${data.date || "Hoy"}`,
    `• *Hora aprox:* ${data.time || "Lo antes posible"}`,
    `• *Pasajeros:* ${data.passengers || 1}`,
    `• *Maletas:* ${data.luggage || 1}`,
    `• *Vehículo preferido:* ${vehicleLabel}`,
  ];

  if (data.flightNumber) {
    lines.push(`• *Nro. de Vuelo:* ${data.flightNumber}`);
  }

  if (data.passengerName) {
    lines.push(`• *Nombre:* ${data.passengerName}`);
  }

  if (data.additionalNotes) {
    lines.push(`• *Notas adicionales:* ${data.additionalNotes}`);
  }

  lines.push(``);
  lines.push(`_Enviado desde el cotizador web de Taxi Green_`);

  const text = lines.join("\n");
  const encodedText = encodeURIComponent(text);

  return `https://wa.me/${phone}?text=${encodedText}`;
}

export function generateSimpleWhatsAppLink(message: string = "Hola Taxi Green, deseo información sobre sus servicios de taxi al aeropuerto."): string {
  const phone = CONTACT_CONFIG.whatsappNumber;
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}
