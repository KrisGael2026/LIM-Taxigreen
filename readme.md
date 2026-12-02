# Landing de Taxi Aeropuerto Lima

Landing de alto rendimiento para captar reservas privadas desde y hacia el Aeropuerto Internacional Jorge Chávez mediante SEO local, Google Ads y conversión directa a WhatsApp.

## Objetivo de negocio
Convertir búsquedas con intención alta —“taxi aeropuerto Lima”, “traslado aeropuerto Miraflores”, “Lima airport transfer”, “taxi Jorge Chávez 24 horas”— en conversaciones calificadas y reservas.

La web toma como referencia patrones exitosos del sector, pero mantiene identidad, contenido, activos y operación propios.

## Propuesta de valor
> Traslados privados al Aeropuerto Jorge Chávez, con tarifa confirmada, atención 24/7 y reserva rápida por WhatsApp.

Pilares:
- puntualidad;
- precio transparente;
- conductor identificado;
- seguimiento del vuelo;
- vehículos adecuados para pasajeros y equipaje;
- atención en español e inglés;
- pago por Yape, Plin, transferencia o efectivo, según disponibilidad real.

## Stack
- Next.js App Router
- TypeScript estricto
- Tailwind CSS
- shadcn/ui
- Zod
- React Hook Form
- Lucide Icons
- Vercel

## Inicio rápido
```bash
pnpm install
pnpm dev
```

Comandos esperados:
```bash
pnpm dev
pnpm build
pnpm start
pnpm lint
pnpm typecheck
pnpm test
```

## Variables de entorno
```env
NEXT_PUBLIC_SITE_URL=https://dominio.com
NEXT_PUBLIC_WHATSAPP_NUMBER=51XXXXXXXXX
NEXT_PUBLIC_PHONE=51XXXXXXXXX
NEXT_PUBLIC_GTM_ID=GTM-XXXXXXX
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
LEADS_WEBHOOK_URL=
LEADS_WEBHOOK_SECRET=
```

Nunca subir `.env*` al repositorio.

## Arquitectura funcional
### Home
1. Header compacto
2. Hero con propuesta, fondo aeroportuario propio y CTA
3. Barra de confianza
4. Servicios
5. Flota
6. Cotizador rápido
7. Beneficios y operación real
8. Tarifas por zonas
9. Destinos turísticos
10. Evidencia social
11. Proceso de reserva
12. FAQ
13. CTA final
14. Footer legal y comercial

### Landings SEO
- `/taxi-aeropuerto-lima`
- `/traslado-aeropuerto-miraflores`
- `/traslado-aeropuerto-san-isidro`
- `/traslado-aeropuerto-barranco`
- `/traslado-aeropuerto-surco`
- `/traslado-aeropuerto-la-molina`
- `/traslado-aeropuerto-magdalena`
- `/lima-airport-transfer`
- `/taxi-ejecutivo-lima`
- `/van-aeropuerto-lima`

No publicar una landing local hasta contar con contenido realmente distinto y útil.

## Modelo de datos sugerido
```ts
export type ServiceSlug =
  | "airport-transfer"
  | "executive-taxi"
  | "hourly-taxi"
  | "group-transfer"
  | "city-tour"
  | "corporate";

export interface Service {
  slug: ServiceSlug;
  name: string;
  shortDescription: string;
  description: string;
  benefits: readonly string[];
  icon: string;
  featured: boolean;
}

export interface Vehicle {
  id: string;
  name: string;
  category: "sedan" | "suv" | "van" | "vip";
  passengers: number;
  largeBags: number;
  smallBags: number;
  image: string;
  features: readonly string[];
}

export interface QuoteInput {
  origin: string;
  destination: string;
  pickupDate: string;
  pickupTime: string;
  passengers: number;
  luggage: number;
  service: ServiceSlug;
  flightNumber?: string;
  name?: string;
  phone?: string;
}
```

## Flujo de conversión
1. Usuario llega desde Google Ads o SEO.
2. Reconoce en menos de cinco segundos qué servicio se ofrece.
3. Visualiza seguridad, modalidad y tarifa.
4. Completa cotizador corto.
5. Se genera mensaje estructurado de WhatsApp.
6. Se registra evento de conversión.
7. El operador confirma precio y disponibilidad.

Mensaje sugerido:
```text
Hola, deseo cotizar un traslado.
Origen: {{origin}}
Destino: {{destination}}
Fecha: {{date}}
Hora: {{time}}
Pasajeros: {{passengers}}
Equipaje: {{luggage}}
Vuelo: {{flightNumber}}
Servicio: {{service}}
```

## SEO inicial
### Cluster principal
- taxi aeropuerto Lima
- taxi al aeropuerto Jorge Chávez
- traslado aeropuerto Lima
- transporte privado aeropuerto Lima
- taxi aeropuerto 24 horas
- Lima airport taxi
- Lima airport transfer

### Cluster por distrito
- taxi aeropuerto Miraflores
- taxi aeropuerto San Isidro
- taxi aeropuerto Barranco
- taxi aeropuerto Surco
- taxi aeropuerto La Molina
- taxi aeropuerto Magdalena

### Cluster de vehículo
- van aeropuerto Lima
- taxi para 6 pasajeros aeropuerto
- camioneta aeropuerto Lima
- taxi ejecutivo aeropuerto

### Cluster turístico
- traslado aeropuerto a Miraflores
- taxi aeropuerto a hotel
- transfer Lima Paracas
- tour Huacachina desde Lima

## Estrategia de Google Ads
Campañas iniciales:
1. Marca propia y dominio.
2. Taxi aeropuerto — intención alta.
3. Distritos prioritarios.
4. Inglés — turistas.
5. Van y grupos.

La coincidencia entre búsqueda, anuncio y landing es crítica para relevancia y experiencia de página.

Negativas iniciales:
```text
trabajo
empleo
alquiler de auto
bus
metropolitano
mapa
cómo llegar
logo
teléfono de taxi green
reclamos
app conductor
curso
```

Las negativas de marcas concretas deben decidirse según la estrategia legal y publicitaria.

## Medición
Configurar:
- Google Tag Manager
- GA4
- conversión de Google Ads
- Search Console
- Microsoft Clarity opcional

Conversión primaria: lead válido por WhatsApp o formulario.
Conversión secundaria: clic de llamada, inicio de cotización y consulta de tarifas.

## Seguridad y privacidad
- Política de privacidad.
- Términos del servicio.
- Consentimiento para tratamiento de datos.
- Rate limiting en `/api/leads`.
- Validación Zod en servidor.
- Sanitización de entradas.
- No exponer DNI, carnet, placas o datos personales en imágenes públicas.

## Despliegue
- Vercel con dominio propio.
- HTTPS obligatorio.
- Preview deployments por PR.
- Variables separadas por entorno.
- Search Console y sitemap tras producción.

## Criterio de éxito de 90 días
- tasa de clic a WhatsApp > 8 %;
- tasa de inicio de cotización > 12 %;
- lead válido > 5 % de sesiones pagadas;
- Core Web Vitals aprobados;
- páginas prioritarias indexadas;
- reducción semanal de términos irrelevantes;
- registro de origen real de cada reserva.
