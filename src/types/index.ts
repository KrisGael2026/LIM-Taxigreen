export type VehicleCategory = "sedan" | "suv" | "van" | "vip";

export interface Vehicle {
  id: VehicleCategory;
  name: string;
  tagline: string;
  passengers: number;
  luggage: number;
  airConditioning: boolean;
  description: string;
  popularFor: string[];
  image: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  iconName: string;
  badge?: string;
}

export interface DistrictRate {
  id: string;
  district: string;
  zone: string;
  estimatedPriceSedan: number;
  estimatedPriceSuv: number;
  estimatedPriceVan: number;
  travelTimeMinutes: string;
  distanceKm: string;
  popularPoints: string[];
}

export interface DestinationItem {
  id: string;
  name: string;
  department: string;
  description: string;
  travelTime: string;
  recommendedVehicle: string;
  image: string;
}

export interface FAQItem {
  question: string;
  answer: string;
  category: "reserva" | "servicio" | "pago" | "flota";
}

export interface TestimonialItem {
  id: string;
  author: string;
  role: string;
  origin: string;
  destination: string;
  comment: string;
  rating: number;
  date: string;
  vehicleType: string;
}

export interface QuoteFormData {
  tripType: "airport_dropoff" | "airport_pickup" | "city_transfer" | "hourly";
  origin: string;
  destination: string;
  date: string;
  time: string;
  passengers: number;
  luggage: number;
  vehicleType: VehicleCategory;
  flightNumber?: string;
  passengerName: string;
  passengerPhone: string;
  additionalNotes?: string;
}
