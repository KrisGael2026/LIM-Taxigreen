import { z } from "zod";

export const quoteFormSchema = z.object({
  tripType: z.enum(["airport_dropoff", "airport_pickup", "city_transfer", "hourly"]),
  origin: z.string().min(3, "Ingresa un lugar de origen válido"),
  destination: z.string().min(3, "Ingresa un lugar de destino válido"),
  date: z.string().min(1, "Selecciona la fecha del traslado"),
  time: z.string().min(1, "Ingresa la hora aproximada"),
  passengers: z.number({ message: "Ingresa el número de pasajeros" }).min(1, "Mínimo 1 pasajero").max(15, "Máximo 15 pasajeros"),
  luggage: z.number({ message: "Ingresa el número de maletas" }).min(0, "Número de maletas inválido").max(15, "Máximo 15 maletas"),
  vehicleType: z.enum(["sedan", "suv", "van", "vip"]),
  flightNumber: z.string().optional(),
  passengerName: z.string().min(2, "Ingresa tu nombre o contacto"),
  passengerPhone: z.string().min(7, "Ingresa un teléfono de contacto válido"),
  additionalNotes: z.string().optional(),
});

export type QuoteFormSchemaType = z.infer<typeof quoteFormSchema>;
