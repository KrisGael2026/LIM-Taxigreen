import { ServiceItem } from "@/types";

export const SERVICES_CONFIG: ServiceItem[] = [
  {
    id: "traslado-aeropuerto",
    title: "Traslado Aeropuerto Jorge Chávez",
    shortDescription: "Recojo y llevado directo entre el aeropuerto y cualquier distrito de Lima o Callao con monitoreo de vuelo.",
    fullDescription: "Servicio especializado de transporte de pasajeros 24/7 hacia y desde el Aeropuerto Jorge Chávez. Monitoreamos el horario real de llegada de tu vuelo para garantizar tu recojo a tiempo sin costo adicional por demoras de aerolínea.",
    iconName: "Plane",
    badge: "Más Solicitado",
  },
  {
    id: "taxi-ejecutivo",
    title: "Taxi Ejecutivo",
    shortDescription: "Unidades modernas de categoría superior para viajes corporativos, ejecutivos y traslados de negocios.",
    fullDescription: "Ideal para profesionales y directivos que requieren máxima comodidad, aire acondicionado, cargadores para dispositivos y privacidad durante su traslado.",
    iconName: "Briefcase",
    badge: "Premium",
  },
  {
    id: "taxi-por-horas",
    title: "Servicio por Horas",
    shortDescription: "Conductor a disposición por las horas que necesites para reuniones, compras o trámites en la ciudad.",
    fullDescription: "Disfruta de un vehículo privado con conductor a tu entera disposición por horas. Flexible, cómodo y optimizado para agendas con múltiples paradas en Lima.",
    iconName: "Clock",
  },
  {
    id: "van-grupos",
    title: "Van para Grupos y Familias",
    shortDescription: "Minivans de alta capacidad para familias numerosas o delegaciones con amplio equipaje.",
    fullDescription: "Unidades amplias de 8 a 10 pasajeros con maleteros espaciosos. Perfectas para viajes familiares, delaciones corporativas o equipos de trabajo con exceso de equipaje.",
    iconName: "Users",
    badge: "Familias & Grupos",
  },
  {
    id: "tours-privados",
    title: "Tours Privados y Excursiones",
    shortDescription: "Traslados a destinos turísticos fuera de Lima como Paracas, Huacachina, Lunahuaná y Cieneguilla.",
    fullDescription: "Viaja con total seguridad hacia los mejores destinos turísticos del sur chico y regiones cercanas a Lima. Tarifas cerradas por día o itinerario programado.",
    iconName: "Compass",
  },
  {
    id: "convenios-corporativos",
    title: "Convenios Corporativos",
    shortDescription: "Facturación electrónica, crédito corporativo y gestión centralizada para empresas y agencias.",
    fullDescription: "Solución integral de movilidad para empresas. Emisión de facturas detalladas, reportes de servicios y atención prioritaria para tus colaboradores y visitantes.",
    iconName: "Building2",
    badge: "Empresas",
  },
];
