# DESIGN.md — Sistema visual y UX

## Concepto
“Movilidad aeroportuaria premium, rápida y humana”.

La experiencia debe sentirse profesional y confiable, sin parecer una copia visual de otro operador. Se conserva la lógica de conversión conocida del sector, pero se redefine el lenguaje gráfico.

## Dirección visual
- Fondo principal: azul tinta profundo, no negro puro.
- Acento: verde esmeralda o turquesa, no el mismo verde exacto del competidor.
- Superficies claras: blanco cálido y gris azulado.
- Fotografía: escenas propias del nuevo Jorge Chávez, conductor real, vehículo real, maletas y recepción.
- Formas: radios amplios, bordes finos, sombras suaves.
- Movimiento: microinteracciones discretas, no animaciones decorativas permanentes.

## Tokens sugeridos
```css
:root {
  --background: 210 40% 98%;
  --foreground: 222 47% 11%;
  --primary: 164 84% 32%;
  --primary-foreground: 0 0% 100%;
  --secondary: 216 33% 17%;
  --secondary-foreground: 210 40% 98%;
  --muted: 210 32% 94%;
  --muted-foreground: 215 16% 47%;
  --border: 214 24% 88%;
  --ring: 164 84% 32%;
  --radius: 1rem;
}
```

## Tipografía
- Display: Geist Sans, Manrope o Plus Jakarta Sans.
- Cuerpo: Geist Sans.
- Numerales y tarifas: `font-variant-numeric: tabular-nums`.
- H1 móvil: 42–48 px.
- H1 escritorio: 64–76 px.
- Cuerpo: 16–18 px.

## Grid
- Contenedor máximo: 1,200–1,280 px.
- Padding móvil: 20 px.
- Padding escritorio: 32 px.
- Separación entre secciones: 80 px móvil, 120 px escritorio.
- Hero: mínimo 720 px escritorio, contenido centrado verticalmente.

## Header
- Logo propio a la izquierda.
- Navegación: Servicios, Flota, Tarifas, Destinos, Preguntas.
- Acciones: teléfono y botón “Reservar”.
- Fondo transparente sobre hero; cambia a superficie sólida al hacer scroll.
- En móvil: menú tipo sheet y CTA siempre visible.

## Hero
### Composición
- Copy a la izquierda, fotografía a la derecha o fondo completo con overlay.
- Eyebrow: “Traslados privados 24/7”.
- H1: “Taxi al Aeropuerto Jorge Chávez, puntual y con tarifa confirmada”.
- Subtítulo: máximo dos líneas.
- CTA primario: “Cotizar por WhatsApp”.
- CTA secundario: “Ver tarifas”.
- Microcopy: “Respuesta rápida · Sin pagos anticipados obligatorios”. Solo incluir si es verdad.

### Prueba rápida
Tres elementos verificables:
- seguimiento de vuelo;
- conductor identificado;
- precio confirmado antes del viaje.

No colocar métricas inventadas como “4,000+ clientes”.

## Barra de confianza
En vez de cuatro números genéricos, usar evidencias reales:
- atención 24/7;
- recojo con cartel;
- pagos locales;
- soporte por WhatsApp.

## Servicios
Grid de seis tarjetas:
1. Traslado aeropuerto
2. Taxi ejecutivo
3. Taxi por horas
4. Van para grupos
5. Tours privados
6. Convenios corporativos

Cada tarjeta incluye:
- icono;
- título;
- descripción de 18–28 palabras;
- link contextual;
- hover leve.

## Flota
No usar nombres ambiguos. Mostrar:
- Sedán — hasta 3 pasajeros + equipaje.
- SUV — hasta 4 pasajeros.
- Van — hasta 8 o 10 pasajeros según unidad real.
- Premium — bajo disponibilidad.

Cada tarjeta debe indicar pasajeros, maletas, aire acondicionado y tipo de servicio. Fotografías propias o autorizadas.

## Cotizador
Diseño de panel premium sobre fondo oscuro.

Campos iniciales:
- origen;
- destino;
- fecha;
- hora;
- pasajeros;
- equipaje.

Campos progresivos:
- vuelo;
- nombre;
- teléfono.

Resultado:
- rango o tarifa referencial;
- condiciones;
- CTA a WhatsApp.

No pedir todos los datos antes de mostrar valor.

## Sección de confianza
Composición editorial 50/50:
- foto real del conductor o recepción;
- texto con proceso operativo;
- credenciales verificables;
- áreas de cobertura;
- medios de pago.

Evitar decir “empresa” si en realidad es un conductor independiente; usar “servicio privado operado por…” y mostrar la identidad comercial real.

## Tarifas
Tabla o cards por zona:
- Aeropuerto ↔ Callao
- Aeropuerto ↔ Magdalena / San Miguel
- Aeropuerto ↔ Miraflores
- Aeropuerto ↔ San Isidro
- Aeropuerto ↔ Barranco
- Aeropuerto ↔ Surco / La Molina

Incluir:
- “desde” solo cuando existe una condición clara;
- horario nocturno;
- peajes;
- espera incluida;
- equipaje especial;
- capacidad.

## Destinos
Cards editoriales con fotografía:
- Miraflores
- Barranco
- Centro Histórico
- Paracas
- Huacachina
- Lunahuaná

Cada destino debe enlazar a contenido útil, no a una card sin información.

## Testimonios
- Solo testimonios reales.
- Inicial o nombre autorizado.
- Fecha y tipo de traslado.
- No usar estrellas sin fuente verificable.
- Posible integración con Google Business Profile una vez operativo.

## Reserva
Sección final con dos columnas:
- beneficios y pasos;
- formulario breve.

Estados:
- vacío;
- validación;
- enviando;
- éxito;
- error;
- fallback directo a WhatsApp.

## FAQ
Preguntas esenciales:
- ¿Cómo reconozco al conductor?
- ¿Esperan si mi vuelo se retrasa?
- ¿Cuánto tiempo de espera incluye?
- ¿Puedo pagar con Yape o tarjeta?
- ¿La tarifa incluye peajes?
- ¿Tienen silla para niños?
- ¿Qué vehículo necesito por equipaje?
- ¿Atienden vuelos de madrugada?
- ¿Emiten comprobante?

## Footer
- Nombre del operador.
- RUC si corresponde.
- Teléfono y WhatsApp.
- Horarios.
- Cobertura.
- Privacidad.
- Términos.
- Libro de Reclamaciones si legalmente corresponde.
- Declaración de independencia comercial.

## Componentes shadcn sugeridos
- Button
- Card
- Sheet
- NavigationMenu
- Dialog
- Accordion
- Form
- Input
- Select
- Calendar
- Popover
- Tabs
- Badge
- Separator
- Alert
- Skeleton
- Toast/Sonner

## Accesibilidad
- Contraste AA.
- Navegación por teclado.
- Foco visible.
- `aria-label` en botones de llamada y WhatsApp.
- Texto alternativo descriptivo.
- Respetar `prefers-reduced-motion`.
- No comunicar estados solo mediante color.

## Diferenciación respecto al referente
Mantener solo el patrón comercial de alto nivel:
- hero → confianza → servicios → flota → cotizador → prueba → destinos → testimonios → reserva.

Cambiar de forma sustancial:
- logo y nombre;
- paleta exacta;
- tipografía;
- copy;
- fotografías;
- geometría de componentes;
- orden interno de algunas secciones;
- estilo del cotizador;
- iconografía;
- fondos y recursos gráficos.
