# RULES.md — Reglas no negociables del proyecto

## 1. Propósito
Construir una landing de alta conversión para servicios privados de taxi y traslado desde/hacia el Aeropuerto Internacional Jorge Chávez, orientada a clientes de Lima, Callao, turistas y empresas.

La implementación puede inspirarse en patrones de conversión del mercado —hero, servicios, flota, cotizador, confianza, destinos, testimonios, reserva y FAQ—, pero no debe copiar textos, fotografías, logotipos, código, identidad visual ni composición exacta de un competidor.

## 2. Identidad y transparencia
- No presentar el servicio como “oficial”, “autorizado por el aeropuerto”, “Taxi Green oficial” o afiliado a una empresa concreta salvo que exista autorización documental verificable.
- No reutilizar logotipos, isotipos, fotografías, testimonios, cifras, placas, uniformes o piezas visuales ajenas.
- El nombre comercial, dominio y anuncios deben identificar al operador real.
- Incluir en el footer: “Servicio privado e independiente de transporte. No mantenemos afiliación con operadores aeroportuarios ni marcas de terceros, salvo indicación expresa y verificable.”
- Toda afirmación como “más de X viajes”, “X años”, “conductores certificados”, “seguro incluido” o “flota propia” debe respaldarse con evidencia.

## 3. Stack obligatorio
- Next.js con App Router.
- TypeScript con `strict: true`.
- React Server Components por defecto.
- Client Components únicamente para interacción real.
- shadcn/ui para componentes base.
- Tailwind CSS.
- Zod para validación.
- React Hook Form para formularios complejos.
- Lucide para iconografía.
- `next/image` y `next/font`.
- Sin `any`, `as any`, `@ts-ignore` ni desactivación global de ESLint.
- Sin dependencias innecesarias.

## 4. Arquitectura
- Componentes pequeños, tipados y reutilizables.
- Separar contenido, lógica, presentación y analítica.
- Los textos comerciales y datos editables deben vivir en archivos de configuración tipados.
- No duplicar contenido entre páginas.
- No acoplar el formulario a WhatsApp: crear una función de dominio que genere el mensaje y permita cambiar luego a CRM/API.
- No almacenar secretos en el cliente.

## 5. Estructura mínima
```text
src/
  app/
    (marketing)/
      page.tsx
      servicios/
      tarifas/
      distritos/[slug]/
      destinos/[slug]/
      preguntas-frecuentes/
      contacto/
    api/leads/route.ts
    layout.tsx
    robots.ts
    sitemap.ts
    manifest.ts
    opengraph-image.tsx
  components/
    ui/
    layout/
    sections/
    forms/
    seo/
  config/
    brand.ts
    contact.ts
    navigation.ts
    services.ts
    vehicles.ts
    districts.ts
    destinations.ts
    faqs.ts
  lib/
    analytics/
    seo/
    whatsapp/
    validation/
  types/
  styles/
public/
  images/
```

## 6. Calidad del código
- Cada componente debe tener una sola responsabilidad.
- Props explícitas y exportadas cuando sean compartidas.
- Usar discriminated unions para variantes de vehículo, servicio o lead.
- Evitar estado global; usarlo solo si existe una necesidad real.
- Funciones puras para cálculo de tarifa referencial y generación de mensajes.
- Validar en servidor todos los datos recibidos.
- Manejar estados de carga, éxito y error.
- Formularios accesibles con `label`, mensajes de error y foco correcto.

## 7. Rendimiento
- Objetivo móvil: LCP < 2.5 s, CLS < 0.1, INP < 200 ms.
- Hero optimizado y sin video pesado por defecto.
- Imágenes AVIF/WebP, dimensiones declaradas y `priority` solo para la imagen principal.
- Evitar carruseles y animaciones costosas.
- Cargar mapas, reseñas externas y widgets bajo interacción o lazy load.
- No enviar librerías completas al cliente por una interacción menor.

## 8. SEO
- Una intención principal por URL.
- Un `h1` por página.
- Títulos y descripciones únicos.
- URLs cortas, legibles y permanentes.
- Canonical en todas las páginas indexables.
- `robots.ts`, `sitemap.ts`, Open Graph y Twitter Cards.
- JSON-LD tipado para `LocalBusiness` o `TaxiService`, `Service`, `FAQPage` y `BreadcrumbList` cuando corresponda.
- No usar datos estructurados falsos ni reseñas inventadas.
- No crear cientos de páginas de distrito con contenido casi idéntico.
- Cada landing local debe aportar tarifas, tiempos, rutas, puntos de referencia y preguntas propias.

## 9. Conversión
- CTA principal: “Cotizar por WhatsApp”.
- CTA secundario: “Ver tarifas”.
- CTA flotante en móvil sin tapar contenido.
- El usuario debe poder cotizar en menos de 30 segundos.
- Solicitar solo datos necesarios: origen, destino, fecha, hora, pasajeros, equipaje y contacto.
- Mostrar tarifa cerrada o explicar claramente cuándo es referencial.
- Repetir CTA tras hero, flota, confianza y FAQ.
- No usar urgencia falsa, contadores inventados ni disponibilidad ficticia.

## 10. Analítica
Eventos mínimos:
- `view_landing`
- `click_whatsapp_hero`
- `click_whatsapp_sticky`
- `view_rates`
- `select_service`
- `select_vehicle`
- `start_quote`
- `submit_quote`
- `lead_success`
- `call_click`
- `faq_open`

Cada evento debe incluir contexto útil: página, dispositivo, idioma, distrito, servicio, vehículo y campaña UTM cuando exista.

## 11. Contenido prohibido
- Copias literales del competidor.
- Uso de su marca o logotipo como identidad propia.
- Frases no demostrables: “líderes”, “número uno”, “100 % seguro”, “oficial”.
- Fotos de stock presentadas como flota propia.
- Testimonios falsos.
- Tarifas engañosas o sin condiciones.

## 12. Definition of Done
Una funcionalidad se considera terminada cuando:
- compila sin errores;
- pasa lint y typecheck;
- funciona en móvil y escritorio;
- cumple accesibilidad básica;
- tiene tracking;
- tiene contenido final o placeholder claramente marcado;
- no introduce duplicación;
- no contiene `any`;
- tiene estados de error;
- mantiene la transparencia comercial.
