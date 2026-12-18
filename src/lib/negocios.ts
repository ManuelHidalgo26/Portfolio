// ─────────────────────────────────────────────────────────────
//  WEBS PARA NEGOCIOS — planes, proceso, preguntas y demos
//  Los planes son webs rápidas sobre plantilla para comercios
//  locales. Para proyectos a medida está el cotizador.
//  Las demos son sitios de ejemplo (datos ficticios) para
//  mostrarle a un cliente cómo quedaría su web.
// ─────────────────────────────────────────────────────────────

import type { Locale, Localized } from "./projects";
import { config } from "./pricing";

export type Plan = {
  id: string;
  name: Localized;
  price: number; // USD
  monthly?: boolean;
  highlight?: boolean;
  pitch: Localized;
  features: Localized[];
};

export const plans: Plan[] = [
  {
    id: "express",
    name: { es: "Express", en: "Express" },
    price: 120,
    pitch: {
      es: "Para estar en Google y recibir consultas por WhatsApp ya.",
      en: "To show up on Google and get WhatsApp enquiries right away.",
    },
    features: [
      { es: "Web de 1 página pensada para celular", en: "One-page site built for mobile" },
      { es: "Botón de WhatsApp y de llamada", en: "WhatsApp and call buttons" },
      { es: "Servicios, horarios y ubicación en el mapa", en: "Services, opening hours and map location" },
      { es: "Tus reseñas de Google a la vista", en: "Your Google reviews on display" },
      { es: "Hosting incluido · lista en 72 h", en: "Hosting included · ready in 72 h" },
    ],
  },
  {
    id: "negocio",
    name: { es: "Negocio", en: "Business" },
    price: 220,
    highlight: true,
    pitch: {
      es: "La web completa de tu comercio, con tu propio dominio.",
      en: "Your shop's complete website, on your own domain.",
    },
    features: [
      { es: "Todo lo del plan Express", en: "Everything in Express" },
      { es: "Hasta 5 secciones y galería de fotos", en: "Up to 5 sections and a photo gallery" },
      { es: "Dominio propio .com.ar por 1 año", en: "Your own .com.ar domain for 1 year" },
      { es: "Alta y ajuste de tu ficha de Google", en: "Google Business Profile setup and tuning" },
      { es: "Formulario de turnos o presupuesto", en: "Booking or quote request form" },
    ],
  },
  {
    id: "mantenimiento",
    name: { es: "Mantenimiento", en: "Maintenance" },
    price: 15,
    monthly: true,
    pitch: {
      es: "Te olvidás de la web: yo la mantengo al día.",
      en: "Forget about the site: I keep it up to date.",
    },
    features: [
      { es: "Cambios de precios, fotos y horarios", en: "Price, photo and hours updates" },
      { es: "Renovación de dominio y hosting", en: "Domain and hosting renewals" },
      { es: "Soporte directo por WhatsApp", en: "Direct support on WhatsApp" },
    ],
  },
];

export const steps: { title: Localized; detail: Localized }[] = [
  {
    title: { es: "Elegís un ejemplo", en: "Pick an example" },
    detail: {
      es: "Mirá las demos de abajo y decime cuál se parece a lo que querés.",
      en: "Browse the demos below and tell me which one feels right.",
    },
  },
  {
    title: { es: "Me pasás tus datos", en: "Send me your details" },
    detail: {
      es: "Fotos, servicios, horarios y WhatsApp. Todo por chat, sin reuniones.",
      en: "Photos, services, hours and WhatsApp. All by chat, no meetings.",
    },
  },
  {
    title: { es: "La ves en 72 horas", en: "See it in 72 hours" },
    detail: {
      es: "Te mando el link para que la revises. Incluye una ronda de cambios.",
      en: "I send you a link to review it. One round of changes included.",
    },
  },
  {
    title: { es: "Sale online", en: "It goes live" },
    detail: {
      es: "La publico en tu dominio y empezás a recibir consultas.",
      en: "I publish it on your domain and the enquiries start coming in.",
    },
  },
];

export const faqs: { q: Localized; a: Localized }[] = [
  {
    q: { es: "Ya tengo Instagram, ¿para qué quiero una web?", en: "I already have Instagram, why do I need a website?" },
    a: {
      es: "Instagram le habla a quien ya te sigue. La web te trae a quien todavía no te conoce: el que busca en Google “barbería cerca” no llega a tu Instagram. Y si te cierran o hackean la cuenta, la web sigue ahí.",
      en: "Instagram talks to people who already follow you. A website brings in people who don't know you yet: someone searching Google for “barber near me” won't land on your Instagram. And if your account gets locked or hacked, the website is still there.",
    },
  },
  {
    q: { es: "¿Cómo se paga?", en: "How do I pay?" },
    a: {
      es: "50 % para empezar y 50 % cuando la ves terminada y te gusta. Por transferencia o Mercado Pago, en dólares o en pesos al cambio del día.",
      en: "50% to start and 50% when you see it finished and you like it. Bank transfer or Mercado Pago, in USD or in pesos at the day's rate.",
    },
  },
  {
    q: { es: "¿Tengo que pagar todos los meses?", en: "Do I have to pay every month?" },
    a: {
      es: "No. La web se paga una vez. El mantenimiento mensual es opcional, para que yo me ocupe de los cambios y del dominio.",
      en: "No. The site is a one-time payment. Monthly maintenance is optional, so I handle changes and the domain for you.",
    },
  },
  {
    q: { es: "¿Puedo cambiar los precios o las fotos después?", en: "Can I change prices or photos later?" },
    a: {
      es: "Sí. Con el mantenimiento me mandás un mensaje y lo cambio en el día. Sin mantenimiento, cada cambio se cotiza aparte.",
      en: "Yes. With maintenance you send me a message and I change it the same day. Without it, each change is quoted separately.",
    },
  },
  {
    q: { es: "¿Y si necesito algo más grande, como una tienda online?", en: "What if I need something bigger, like an online store?" },
    a: {
      es: "También lo hago: tiendas con Mercado Pago, sistemas de turnos o paneles de administración. Armalo en el cotizador y mirá el precio al instante.",
      en: "I build those too: stores with Mercado Pago, booking systems or admin panels. Put it together in the quote builder and see the price instantly.",
    },
  },
];

// ── Demos ─────────────────────────────────────────────────────
// El contenido de cada demo está en español porque son ejemplos
// para comercios de Argentina. label/blurb se traducen para la
// galería del portfolio.

export type DemoIcon =
  | "scissors"
  | "key"
  | "paw"
  | "sparkles"
  | "party"
  | "wrench"
  | "truck"
  | "activity"
  | "smile"
  | "dumbbell"
  | "droplets"
  | "cake"
  | "disc"
  | "glasses"
  | "pen"
  | "sprout";

export type Demo = {
  slug: string;
  icon: DemoIcon;
  color: string;
  label: Localized;
  blurb: Localized;
  name: string;
  tagline: string;
  intro: string;
  cta: string;
  services: { name: string; price: string; note?: string }[];
  perks: string[];
  hours: string[];
  area: string;
};

export const demos: Demo[] = [
  {
    slug: "barberia",
    icon: "scissors",
    color: "#ef4444",
    label: { es: "Barbería", en: "Barbershop" },
    blurb: { es: "Turnos por WhatsApp, precios y estilo propio.", en: "WhatsApp bookings, prices and a strong look." },
    name: "Barbería Norte",
    tagline: "Cortes que se notan.",
    intro: "Turnos en el día y sin esperas. Elegí tu servicio y reservá en 10 segundos por WhatsApp.",
    cta: "Reservar turno",
    services: [
      { name: "Corte", price: "$ 9.000" },
      { name: "Corte + barba", price: "$ 13.000" },
      { name: "Perfilado de barba", price: "$ 6.000" },
      { name: "Color / decoloración", price: "Consultar" },
    ],
    perks: ["Turnos el mismo día", "Pago con QR y tarjeta", "Productos de barbería a la venta"],
    hours: ["Martes a sábado · 10 a 20 h", "Domingo y lunes · cerrado"],
    area: "Centro de la ciudad, a media cuadra de la plaza.",
  },
  {
    slug: "cerrajeria",
    icon: "key",
    color: "#eab308",
    label: { es: "Cerrajería", en: "Locksmith" },
    blurb: { es: "Urgencias 24 h con botón de llamada directa.", en: "24 h emergencies with a direct call button." },
    name: "Cerrajería 24 h",
    tagline: "Te abrimos en 30 minutos.",
    intro: "Urgencias las 24 horas para casas, comercios y autos. Llamá o escribinos y salimos ya.",
    cta: "Llamar ahora",
    services: [
      { name: "Apertura de puertas", price: "Urgencia 24 h" },
      { name: "Cambio de combinación", price: "Desde $ 25.000" },
      { name: "Llaves codificadas de auto", price: "Consultar" },
      { name: "Cerraduras de seguridad", price: "Desde $ 60.000" },
    ],
    perks: ["Llegamos en 30 minutos", "Presupuesto antes de trabajar", "Factura A y B"],
    hours: ["Todos los días · 24 horas"],
    area: "Cubrimos toda la zona oeste.",
  },
  {
    slug: "veterinaria",
    icon: "paw",
    color: "#10b981",
    label: { es: "Veterinaria", en: "Vet clinic" },
    blurb: { es: "Turnos, guardia y servicios para mascotas.", en: "Appointments, emergencies and pet services." },
    name: "Veterinaria del Barrio",
    tagline: "Cuidamos a tu familia.",
    intro: "Consultas, vacunas, cirugías y guardia. Sacá turno por WhatsApp sin hacer fila.",
    cta: "Pedir turno",
    services: [
      { name: "Consulta clínica", price: "$ 18.000" },
      { name: "Vacunación", price: "Desde $ 15.000" },
      { name: "Cirugías y castraciones", price: "Consultar" },
      { name: "Baño y peluquería", price: "Desde $ 14.000" },
    ],
    perks: ["Guardia para urgencias", "Pet shop y alimentos", "Recordatorio de vacunas por WhatsApp"],
    hours: ["Lunes a viernes · 9 a 20 h", "Sábados · 9 a 13 h"],
    area: "Barrio residencial, con estacionamiento en la puerta.",
  },
  {
    slug: "estetica",
    icon: "sparkles",
    color: "#ec4899",
    label: { es: "Estética y uñas", en: "Beauty & nails" },
    blurb: { es: "Tratamientos con fotos y reserva online.", en: "Treatments with photos and online booking." },
    name: "Estudio Bella",
    tagline: "Tu momento, tu ritual.",
    intro: "Depilación láser, faciales, uñas y masajes. Reservá tu turno online en un minuto.",
    cta: "Reservar turno",
    services: [
      { name: "Depilación láser (zona)", price: "Desde $ 12.000" },
      { name: "Limpieza facial profunda", price: "$ 22.000" },
      { name: "Uñas esculpidas", price: "$ 20.000" },
      { name: "Masaje descontracturante", price: "$ 25.000" },
    ],
    perks: ["Profesionales matriculadas", "Packs y giftcards", "Cuotas sin interés"],
    hours: ["Lunes a sábado · 10 a 20 h"],
    area: "Consultorio en planta baja, fácil acceso.",
  },
  {
    slug: "eventos",
    icon: "party",
    color: "#8b5cf6",
    label: { es: "Salón de eventos", en: "Event venue" },
    blurb: { es: "Capacidad, paquetes y fechas libres.", en: "Capacity, packages and available dates." },
    name: "Salón Las Palmas",
    tagline: "Tu fiesta, sin preocupaciones.",
    intro: "Cumpleaños, fiestas de 15, casamientos y eventos de empresa, hasta 200 personas.",
    cta: "Consultar fecha",
    services: [
      { name: "Cumpleaños infantiles", price: "Paquetes desde $ 450.000" },
      { name: "Fiestas de 15", price: "Paquete a medida" },
      { name: "Casamientos", price: "Paquete a medida" },
      { name: "Eventos de empresa", price: "Consultar" },
    ],
    perks: ["Capacidad para 200 personas", "Catering y DJ incluidos", "Parque y pileta"],
    hours: ["Visitas con cita previa", "Eventos todos los días"],
    area: "A 10 minutos del centro, con estacionamiento propio.",
  },
  {
    slug: "taller",
    icon: "wrench",
    color: "#3b82f6",
    label: { es: "Taller mecánico", en: "Car repair shop" },
    blurb: { es: "Servicios, presupuesto y turnos online.", en: "Services, quotes and online bookings." },
    name: "Taller El Pistón",
    tagline: "Tu auto en buenas manos.",
    intro: "Mecánica general, frenos, tren delantero y service. Pedí tu presupuesto sin cargo por WhatsApp.",
    cta: "Pedir presupuesto",
    services: [
      { name: "Service completo", price: "Desde $ 70.000" },
      { name: "Frenos", price: "Desde $ 55.000" },
      { name: "Tren delantero", price: "Consultar" },
      { name: "Diagnóstico computarizado", price: "$ 25.000" },
    ],
    perks: ["Presupuesto sin cargo", "Garantía escrita", "Repuestos originales"],
    hours: ["Lunes a viernes · 8 a 18 h", "Sábados · 8 a 12 h"],
    area: "Sobre avenida principal, fácil de encontrar.",
  },
  {
    slug: "fletes",
    icon: "truck",
    color: "#f97316",
    label: { es: "Fletes y mudanzas", en: "Moving & delivery" },
    blurb: { es: "Cotización rápida y zonas de cobertura.", en: "Quick quotes and coverage areas." },
    name: "Fletes Rápido",
    tagline: "Mudate sin estrés.",
    intro: "Fletes, mudanzas y traslados con peones. Contanos qué llevás y te cotizamos en minutos.",
    cta: "Cotizar mi flete",
    services: [
      { name: "Flete chico (hasta 1 m³)", price: "Desde $ 35.000" },
      { name: "Mudanza 1 ambiente", price: "Desde $ 120.000" },
      { name: "Mudanza 2–3 ambientes", price: "Consultar" },
      { name: "Peón adicional", price: "$ 20.000 / h" },
    ],
    perks: ["Seguro de carga", "Embalaje incluido", "Viajes al interior"],
    hours: ["Lunes a sábado · 7 a 20 h", "Domingos con reserva"],
    area: "Capital, conurbano y viajes al interior.",
  },
  {
    slug: "kinesiologia",
    icon: "activity",
    color: "#14b8a6",
    label: { es: "Kinesiología", en: "Physiotherapy" },
    blurb: { es: "Tratamientos, obras sociales y turnos.", en: "Treatments, insurance and appointments." },
    name: "Kinesio Movimiento",
    tagline: "Volvé a moverte sin dolor.",
    intro: "Rehabilitación, deportología y fisioterapia. Atendemos obras sociales y particulares.",
    cta: "Pedir turno",
    services: [
      { name: "Sesión de kinesiología", price: "$ 15.000" },
      { name: "Rehabilitación deportiva", price: "$ 18.000" },
      { name: "Drenaje linfático", price: "$ 16.000" },
      { name: "Pack 10 sesiones", price: "Consultar" },
    ],
    perks: ["Obras sociales y prepagas", "Turnos de 7 a 21 h", "Atención personalizada"],
    hours: ["Lunes a viernes · 7 a 21 h", "Sábados · 8 a 13 h"],
    area: "Consultorio céntrico, cerca del transporte público.",
  },
  {
    slug: "odontologia",
    icon: "smile",
    color: "#2563eb",
    label: { es: "Odontología", en: "Dental clinic" },
    blurb: { es: "Tratamientos, obras sociales y turnos online.", en: "Treatments, insurance and online booking." },
    name: "Sonrisa Dental",
    tagline: "Tu sonrisa, en buenas manos.",
    intro: "Odontología general, implantes, ortodoncia y blanqueamiento. Turnos rápidos y presupuesto sin compromiso.",
    cta: "Pedir turno",
    services: [
      { name: "Consulta y limpieza", price: "$ 25.000" },
      { name: "Blanqueamiento LED", price: "$ 120.000" },
      { name: "Ortodoncia invisible", price: "Consultar" },
      { name: "Implante completo", price: "Desde $ 650.000" },
    ],
    perks: ["Obras sociales y prepagas", "Cuotas sin interés", "Urgencias en el día"],
    hours: ["Lunes a viernes · 9 a 20 h", "Sábados · 9 a 13 h"],
    area: "Consultorio en el centro, con estacionamiento cerca.",
  },
  {
    slug: "gimnasio",
    icon: "dumbbell",
    color: "#65a30d",
    label: { es: "Gimnasio", en: "Gym" },
    blurb: { es: "Planes, grilla de clases y pase de prueba.", en: "Plans, class schedule and a free pass." },
    name: "Iron Club",
    tagline: "Entrená en serio.",
    intro: "Musculación, funcional y clases todos los días. Pedí tu clase de prueba gratis por WhatsApp.",
    cta: "Clase gratis",
    services: [
      { name: "Pase libre mensual", price: "$ 38.000" },
      { name: "3 veces por semana", price: "$ 30.000" },
      { name: "Plan trimestral", price: "$ 99.000" },
      { name: "Entrenador personal", price: "Consultar" },
    ],
    perks: ["Abierto de 6 a 23 h", "Profes en sala todo el día", "Rutina personalizada incluida"],
    hours: ["Lunes a viernes · 6 a 23 h", "Sábados · 8 a 20 h", "Domingos · 9 a 13 h"],
    area: "A dos cuadras de la estación, con bicicletero.",
  },
  {
    slug: "peluqueria",
    icon: "scissors",
    color: "#a16207",
    label: { es: "Peluquería", en: "Hair salon" },
    blurb: { es: "Cortes, color y turnos en un toque.", en: "Cuts, colour and one-tap booking." },
    name: "Studio Alma",
    tagline: "Tu pelo, tu mejor versión.",
    intro: "Corte, color, alisados y peinados para eventos. Reservá tu turno online y llegá sin esperar.",
    cta: "Reservar turno",
    services: [
      { name: "Corte y brushing", price: "$ 18.000" },
      { name: "Color completo", price: "Desde $ 35.000" },
      { name: "Balayage / mechas", price: "Desde $ 65.000" },
      { name: "Alisado orgánico", price: "Consultar" },
    ],
    perks: ["Productos profesionales", "Diagnóstico capilar gratis", "Pagá con QR o tarjeta"],
    hours: ["Martes a sábado · 10 a 20 h", "Domingo y lunes · cerrado"],
    area: "En pleno centro, frente a la plaza principal.",
  },
  {
    slug: "lavadero",
    icon: "droplets",
    color: "#0284c7",
    label: { es: "Lavadero de autos", en: "Car wash" },
    blurb: { es: "Precios por vehículo y reserva de horario.", en: "Prices by vehicle and time-slot booking." },
    name: "Lavadero Brillo",
    tagline: "Tu auto como nuevo.",
    intro: "Lavado a mano, interior y detailing. Reservá tu horario y no hagas fila.",
    cta: "Reservar lavado",
    services: [
      { name: "Lavado exterior", price: "$ 12.000" },
      { name: "Lavado completo", price: "$ 18.000" },
      { name: "Tapizados a fondo", price: "$ 45.000" },
      { name: "Pulido y encerado", price: "Desde $ 70.000" },
    ],
    perks: ["Lavado a mano, sin rodillos", "Productos que cuidan la pintura", "Sala de espera con wifi"],
    hours: ["Lunes a sábado · 8 a 19 h", "Domingos · 9 a 13 h"],
    area: "Sobre la avenida principal, entrada fácil para camionetas.",
  },
  {
    slug: "pasteleria",
    icon: "cake",
    color: "#db2777",
    label: { es: "Pastelería", en: "Bakery" },
    blurb: { es: "Catálogo de tortas y pedidos por WhatsApp.", en: "Cake catalogue and WhatsApp orders." },
    name: "Dulce Abril",
    tagline: "Tortas que se recuerdan.",
    intro: "Tortas por encargo, mesas dulces y tartas caseras. Elegí, encargá por WhatsApp y te lo llevamos.",
    cta: "Encargar",
    services: [
      { name: "Torta personalizada (20 porciones)", price: "Desde $ 48.000" },
      { name: "Mesa dulce para 30", price: "Desde $ 120.000" },
      { name: "Tarta del día", price: "$ 16.000" },
      { name: "Docena de alfajores", price: "$ 14.000" },
    ],
    perks: ["Hecho en el día", "Envíos a domicilio", "Opciones sin TACC"],
    hours: ["Martes a domingo · 9 a 20 h", "Pedidos con 48 h de anticipación"],
    area: "Local con retiro en el barrio y envíos a toda la ciudad.",
  },
  {
    slug: "gomeria",
    icon: "disc",
    color: "#dc2626",
    label: { es: "Gomería", en: "Tyre shop" },
    blurb: { es: "Auxilio con botón de llamada y precios.", en: "Roadside help with a call button and prices." },
    name: "Gomería El Rápido",
    tagline: "¿Pinchaste? Vamos ya.",
    intro: "Auxilio en la calle, reparación de cubiertas, alineación y balanceo. Llamá y salimos.",
    cta: "Llamar ahora",
    services: [
      { name: "Reparación de pinchadura", price: "$ 8.000" },
      { name: "Alineación y balanceo", price: "$ 30.000" },
      { name: "Cubiertas nuevas", price: "Consultar marca" },
      { name: "Auxilio en la calle", price: "Desde $ 15.000" },
    ],
    perks: ["Auxilio 24 h", "Todas las marcas de cubiertas", "Pagá en cuotas"],
    hours: ["Lunes a sábado · 7 a 21 h", "Auxilio · las 24 horas"],
    area: "Sobre la ruta, a la entrada de la ciudad.",
  },
  {
    slug: "optica",
    icon: "glasses",
    color: "#4f46e5",
    label: { es: "Óptica", en: "Optician" },
    blurb: { es: "Marcas, obras sociales y control visual.", en: "Brands, insurance and eye tests." },
    name: "Óptica Visión",
    tagline: "Mirá el mundo con otros ojos.",
    intro: "Anteojos recetados, de sol y lentes de contacto. Trabajamos con tu obra social y entregamos en 48 h.",
    cta: "Consultar",
    services: [
      { name: "Anteojos recetados", price: "Desde $ 85.000" },
      { name: "Lentes multifocales", price: "Consultar" },
      { name: "Anteojos de sol", price: "Desde $ 60.000" },
      { name: "Lentes de contacto", price: "Desde $ 35.000" },
    ],
    perks: ["Entrega en 48 h", "Obras sociales", "Hasta 6 cuotas sin interés"],
    hours: ["Lunes a viernes · 9 a 19:30 h", "Sábados · 9:30 a 13:30 h"],
    area: "En la peatonal, a media cuadra del banco.",
  },
  {
    slug: "tatuajes",
    icon: "pen",
    color: "#e11d48",
    label: { es: "Estudio de tatuajes", en: "Tattoo studio" },
    blurb: { es: "Portfolio de artistas y reserva con seña.", en: "Artist portfolio and booking with deposit." },
    name: "Tinta Negra",
    tagline: "Arte que se lleva puesto.",
    intro: "Diseños únicos, fine line, realismo y blackwork. Mandanos tu idea y te armamos el diseño.",
    cta: "Mandar mi idea",
    services: [
      { name: "Tatuaje chico (hasta 5 cm)", price: "Desde $ 35.000" },
      { name: "Fine line / minimalista", price: "Desde $ 45.000" },
      { name: "Sesión de 3 horas", price: "$ 150.000" },
      { name: "Diseño a medida", price: "Incluido" },
    ],
    perks: ["Material descartable", "Habilitación municipal", "Retoque gratis"],
    hours: ["Martes a sábado · 12 a 21 h", "Solo con turno"],
    area: "Estudio privado en el centro. La dirección se pasa al reservar.",
  },
  {
    slug: "vivero",
    icon: "sprout",
    color: "#4d7c0f",
    label: { es: "Vivero", en: "Plant nursery" },
    blurb: { es: "Catálogo de plantas, precios y envíos.", en: "Plant catalogue, prices and delivery." },
    name: "Vivero Raíces",
    tagline: "Llená tu casa de verde.",
    intro: "Plantas de interior y exterior, macetas, tierra y paisajismo. Te asesoramos y te lo llevamos a casa.",
    cta: "Consultar",
    services: [
      { name: "Plantas de interior", price: "Desde $ 6.500" },
      { name: "Árboles y frutales", price: "Desde $ 22.000" },
      { name: "Macetas y tierra", price: "Desde $ 4.000" },
      { name: "Diseño de jardín", price: "Consultar" },
    ],
    perks: ["Envíos a domicilio", "Asesoramiento gratis", "Garantía de 15 días"],
    hours: ["Todos los días · 9 a 19 h"],
    area: "Sobre la avenida de acceso, con estacionamiento propio.",
  },
];

export function getDemo(slug: string): Demo | undefined {
  return demos.find((d) => d.slug === slug);
}

export function whatsappLink(text: string): string {
  return `https://wa.me/${config.whatsappNumber}?text=${encodeURIComponent(text)}`;
}

export function l(v: Localized, locale: Locale): string {
  return v[locale];
}
