import { DistrictRate, VehicleCategory } from "@/types";

export const DISTRICT_RATES: DistrictRate[] = [
  {
    id: "callao",
    district: "Callao / Bellavista",
    zone: "Zona Aeropuerto / Cercanías",
    estimatedPriceSedan: 45,
    estimatedPriceSuv: 60,
    estimatedPriceVan: 100,
    travelTimeMinutes: "25 - 40 min",
    distanceKm: "5 - 9 km",
    popularPoints: ["Av. Faucett", "Bellavista", "La Perla", "Puerto del Callao", "Mallplaza Bellavista"],
  },
  {
    id: "san-miguel-magdalena",
    district: "San Miguel / Magdalena del Mar",
    zone: "Zona Costa Oeste",
    estimatedPriceSedan: 55,
    estimatedPriceSuv: 65,
    estimatedPriceVan: 115,
    travelTimeMinutes: "30 - 45 min",
    distanceKm: "12 - 16 km",
    popularPoints: ["Plaza San Miguel", "Av. Brasil", "Costa Verde", "Av. La Marina", "Av. Sucre"],
  },
  {
    id: "miraflores",
    district: "Miraflores",
    zone: "Zona Turística Principal",
    estimatedPriceSedan: 75,
    estimatedPriceSuv: 85,
    estimatedPriceVan: 145,
    travelTimeMinutes: "40 - 65 min",
    distanceKm: "18 - 22 km",
    popularPoints: ["Parque Kennedy", "Larcomar", "Malecón de Miraflores", "Av. Larco", "JW Marriott"],
  },
  {
    id: "san-isidro",
    district: "San Isidro",
    zone: "Centro Financiero y Empresarial",
    estimatedPriceSedan: 75,
    estimatedPriceSuv: 85,
    estimatedPriceVan: 145,
    travelTimeMinutes: "45 - 70 min",
    distanceKm: "16 - 20 km",
    popularPoints: ["Begonias Financial Center", "Bosque El Olivar", "Hotel Westin", "Av. Rivera Navarrete"],
  },
  {
    id: "barranco",
    district: "Barranco",
    zone: "Zona Bohemia y Cultural",
    estimatedPriceSedan: 75,
    estimatedPriceSuv: 90,
    estimatedPriceVan: 145,
    travelTimeMinutes: "45 - 70 min",
    distanceKm: "22 - 26 km",
    popularPoints: ["Puente de los Suspiros", "Plaza de Barranco", "Av. Pedro de Osma", "MAC Lima"],
  },
  {
    id: "surco",
    district: "Santiago de Surco (Chacarilla / Monterrico)",
    zone: "Zona Residencial Sur",
    estimatedPriceSedan: 90,
    estimatedPriceSuv: 95,
    estimatedPriceVan: 160,
    travelTimeMinutes: "50 - 60 min",
    distanceKm: "22 - 28 km",
    popularPoints: ["Jockey Plaza", "Chacarilla", "Av. Caminos del Inca", "Universidad de Lima"],
  },
  {
    id: "la-molina",
    district: "La Molina",
    zone: "Zona Residencial Este",
    estimatedPriceSedan: 100,
    estimatedPriceSuv: 110,
    estimatedPriceVan: 170,
    travelTimeMinutes: "60 - 70 min",
    distanceKm: "28 - 35 km",
    popularPoints: ["Av. Raúl Ferrero", "La Molina Vieja", "Molina Plaza", "USIL"],
  },
  {
    id: "centro-lima",
    district: "Centro Histórico de Lima",
    zone: "Zona Histórica y Administrativa",
    estimatedPriceSedan: 55,
    estimatedPriceSuv: 65,
    estimatedPriceVan: 110,
    travelTimeMinutes: "30 - 45 min",
    distanceKm: "11 - 15 km",
    popularPoints: ["Plaza Mayor", "Plaza San Martín", "Congreso", "Av. Abancay"],
  },
  {
    id: "los-olivos-san-martin",
    district: "Los Olivos / San Martín de Porres",
    zone: "Lima Norte",
    estimatedPriceSedan: 45,
    estimatedPriceSuv: 60,
    estimatedPriceVan: 95,
    travelTimeMinutes: "30 - 45 min",
    distanceKm: "8 - 14 km",
    popularPoints: ["MegaPlaza", "Royal Plaza", "Av. Antunez de Mayolo", "Av. Tomas Valle"],
  },
  {
    id: "ate-santa-anita",
    district: "Ate Vitarte / Santa Anita",
    zone: "Lima Este",
    estimatedPriceSedan: 80,
    estimatedPriceSuv: 100,
    estimatedPriceVan: 150,
    travelTimeMinutes: "50 - 70 min",
    distanceKm: "25 - 30 km",
    popularPoints: ["Real Plaza Puruchuco", "Av. Nicolas Ayllon", "Ovalo Santa Anita"],
  },
];

/**
 * Calculador de tarifa según configuración de tarifas reales
 */
export function calculateFare({
  districtId,
  vehicleType,
  isNightSchedule = false,
}: {
  districtId: string;
  vehicleType: VehicleCategory;
  isNightSchedule?: boolean;
}): { price: number; rateData: DistrictRate } {
  const rateData = DISTRICT_RATES.find((r) => r.id === districtId) || DISTRICT_RATES[2];

  let basePrice = rateData.estimatedPriceSedan;
  if (vehicleType === "suv") basePrice = rateData.estimatedPriceSuv;
  if (vehicleType === "van") basePrice = rateData.estimatedPriceVan;
  if (vehicleType === "vip") basePrice = Math.round(rateData.estimatedPriceSedan * 1.65);

  // Recargo nocturno ligero si es entre 11 PM y 5 AM (ej. +10%)
  if (isNightSchedule) {
    basePrice = Math.round(basePrice * 1.1);
  }

  return {
    price: basePrice,
    rateData,
  };
}
