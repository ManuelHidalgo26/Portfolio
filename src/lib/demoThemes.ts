// ─────────────────────────────────────────────────────────────
//  ESTILO PROPIO DE CADA DEMO
//  Cada rubro tiene sus colores, tipografía, forma del encabezado
//  y una sección especial, para que ninguna demo se parezca a otra.
// ─────────────────────────────────────────────────────────────

export type HeroKind =
  | "image-full" // foto a pantalla completa con el texto encima
  | "image-split" // texto a un lado y foto enmarcada al otro
  | "emergency" // urgencia: fondo negro, número grande y botón de llamar
  | "quote"; // cotizador rápido al lado del texto

export type SpecialKind =
  | "team" // personas con foto y botón de reservar con cada una
  | "emergency" // tarjetas por tipo de urgencia
  | "checklist" // pasos numerados (vacunas)
  | "packs" // promos
  | "packages" // paquetes con el del medio destacado
  | "steps" // proceso en pasos
  | "quote-zones" // zonas de cobertura
  | "insurance" // obras sociales o marcas
  | "schedule" // grilla de clases por día
  | "menu"; // catálogo con foto y precio

export type DemoTheme = {
  dark: boolean;
  bg: string;
  surface: string;
  text: string;
  muted: string;
  accent: string;
  /** Color del texto sobre el color de acento. */
  onAccent: string;
  font: "serif" | "condensed" | "rounded" | "sans";
  /** Títulos en mayúsculas. */
  upper?: boolean;
  radius: "none" | "md" | "xl";
  hero: HeroKind;
  /** Foto del encabezado con forma de arco (estética). */
  arch?: boolean;
  /** Texto centrado en el encabezado (eventos). */
  center?: boolean;
  eyebrow: string;
  /** Teléfono de muestra que se ve en la demo. */
  phone: string;
  /** Encabezado de urgencia: título (la 2.ª parte va resaltada), estado y mensaje de WhatsApp. */
  urgent?: { title: [string, string]; status: string; wa: string };
  /** Cotizador del encabezado "quote". */
  quote?: {
    title: string;
    sub: string;
    question: string;
    options: string[];
    selected: number;
    fields: string[];
    wa: string;
    cta: string;
    note: string;
  };
  special: {
    kind: SpecialKind;
    eyebrow: string;
    title: string;
    /** Texto del botón de cada ítem (team, menu, packs). */
    cta?: string;
    /** Fotos en blanco y negro (team). */
    gray?: boolean;
    /** img: número de foto de public/demos/{slug}/ (team, menu). */
    items: { title: string; text?: string; tag?: string; img?: number }[];
  };
};

export const demoThemes: Record<string, DemoTheme> = {
  barberia: {
    dark: true,
    bg: "#0d0d0d",
    surface: "#181818",
    text: "#f5f5f4",
    muted: "#a8a29e",
    accent: "#d4a24c",
    onAccent: "#111",
    font: "condensed",
    upper: true,
    radius: "none",
    hero: "image-full",
    eyebrow: "Barbería · Desde 2017",
    phone: "351 555-0182",
    special: {
      kind: "team",
      eyebrow: "El equipo",
      title: "Elegí a tu barbero",
      cta: "Reservar con",
      gray: true,
      items: [
        { title: "Nico", text: "Fades y diseños", tag: "10 años de oficio", img: 4 },
        { title: "Fede", text: "Barba y navaja", tag: "Especialista en barba", img: 1 },
        { title: "Juli", text: "Cortes clásicos y de chicos", tag: "El más pedido", img: 3 },
      ],
    },
  },
  cerrajeria: {
    dark: false,
    bg: "#ffffff",
    surface: "#f5f5f4",
    text: "#111111",
    muted: "#57534e",
    accent: "#facc15",
    onAccent: "#111",
    font: "sans",
    upper: true,
    radius: "md",
    hero: "emergency",
    eyebrow: "Urgencias 24 h · 365 días",
    phone: "341 555-0124",
    urgent: { title: ["¿Te quedaste", "afuera?"], status: "Móvil disponible ahora", wa: "Necesito un cerrajero urgente" },
    special: {
      kind: "emergency",
      eyebrow: "¿Qué te pasó?",
      title: "Resolvemos cualquier urgencia",
      items: [
        { title: "Me quedé afuera", text: "Apertura sin romper la puerta, en 30 minutos." },
        { title: "Me robaron las llaves", text: "Cambio de combinación en el momento." },
        { title: "Perdí la llave del auto", text: "Llaves codificadas para casi todas las marcas." },
        { title: "Quiero más seguridad", text: "Cerraduras multipunto y blindadas." },
      ],
    },
  },
  veterinaria: {
    dark: false,
    bg: "#f3faf6",
    surface: "#ffffff",
    text: "#123829",
    muted: "#4b6b5e",
    accent: "#10b981",
    onAccent: "#fff",
    font: "rounded",
    radius: "xl",
    hero: "image-split",
    eyebrow: "Clínica veterinaria de barrio",
    phone: "223 555-0167",
    special: {
      kind: "checklist",
      eyebrow: "Plan sanitario",
      title: "Calendario de vacunas para tu cachorro",
      items: [
        { title: "45 días", text: "Primera dosis: vacuna séxtuple" },
        { title: "2 meses", text: "Segunda dosis + desparasitación" },
        { title: "3 meses", text: "Refuerzo de la séxtuple" },
        { title: "4 meses", text: "Antirrábica obligatoria" },
      ],
    },
  },
  estetica: {
    dark: false,
    bg: "#fbf5f2",
    surface: "#ffffff",
    text: "#3a2a2a",
    muted: "#8b7470",
    accent: "#c45679",
    onAccent: "#fff",
    font: "serif",
    radius: "xl",
    hero: "image-split",
    arch: true,
    eyebrow: "Estudio de belleza",
    phone: "261 555-0139",
    special: {
      kind: "packs",
      eyebrow: "Promos del mes",
      title: "Packs pensados para vos",
      items: [
        { title: "Pack Láser", text: "6 sesiones de pierna entera", tag: "20 % off" },
        { title: "Manos perfectas", text: "Esculpidas + mantenimiento a los 21 días", tag: "Ahorrás $ 8.000" },
        { title: "Giftcard", text: "Regalá un momento. La enviamos por WhatsApp", tag: "Cualquier monto" },
      ],
    },
  },
  eventos: {
    dark: true,
    bg: "#120d1c",
    surface: "#1d1630",
    text: "#f5f1ff",
    muted: "#b9aed3",
    accent: "#e9c46a",
    onAccent: "#1a1325",
    font: "serif",
    radius: "md",
    hero: "image-full",
    center: true,
    eyebrow: "Salón de fiestas y eventos",
    phone: "221 555-0150",
    special: {
      kind: "packages",
      eyebrow: "Paquetes",
      title: "Elegí cómo querés tu fiesta",
      items: [
        { title: "Clásico", text: "Salón 5 h · DJ · Catering de finger food", tag: "Hasta 80 invitados" },
        { title: "Premium", text: "Salón 6 h · DJ e iluminación · Menú de 3 pasos · Mesa dulce", tag: "Hasta 150 invitados" },
        { title: "Gold", text: "Salón 7 h · Banda en vivo · Menú completo · Barra libre · Parque y pileta", tag: "Hasta 200 invitados" },
      ],
    },
  },
  taller: {
    dark: true,
    bg: "#0b1220",
    surface: "#152033",
    text: "#e2e8f0",
    muted: "#94a3b8",
    accent: "#38bdf8",
    onAccent: "#0b1220",
    font: "condensed",
    upper: true,
    radius: "none",
    hero: "image-split",
    eyebrow: "Taller mecánico integral",
    phone: "351 555-0175",
    special: {
      kind: "steps",
      eyebrow: "Cómo trabajamos",
      title: "Sin sorpresas, de principio a fin",
      items: [
        { title: "Diagnóstico", text: "Revisamos el auto con escáner y te decimos qué tiene." },
        { title: "Presupuesto por WhatsApp", text: "Te lo mandamos con fotos antes de tocar nada." },
        { title: "Reparación", text: "Con repuestos de calidad y te avisamos cada avance." },
        { title: "Garantía escrita", text: "6 meses de garantía en la mano de obra." },
      ],
    },
  },
  fletes: {
    dark: false,
    bg: "#fff7ed",
    surface: "#ffffff",
    text: "#1c1917",
    muted: "#78716c",
    accent: "#f97316",
    onAccent: "#fff",
    font: "sans",
    radius: "md",
    hero: "quote",
    eyebrow: "Fletes y mudanzas",
    phone: "11 5555-0193",
    quote: {
      title: "Cotizá tu flete en 1 minuto",
      sub: "Elegí qué necesitás y te respondemos al toque.",
      question: "¿Qué vas a llevar?",
      options: ["Algunas cosas", "1 ambiente", "2–3 ambientes", "Casa completa"],
      selected: 1,
      fields: ["Desde: Caballito", "Hasta: Flores"],
      wa: "Quiero cotizar una mudanza de 1 ambiente de Caballito a Flores",
      cta: "Pedir precio por WhatsApp",
      note: "Respondemos en menos de 10 minutos",
    },
    special: {
      kind: "quote-zones",
      eyebrow: "Cobertura",
      title: "¿Hasta dónde llegamos?",
      items: [
        { title: "Capital Federal", tag: "Mismo día" },
        { title: "Zona Norte", tag: "Mismo día" },
        { title: "Zona Oeste", tag: "Mismo día" },
        { title: "Zona Sur", tag: "Mismo día" },
        { title: "La Plata", tag: "24 h" },
        { title: "Interior del país", tag: "Con reserva" },
      ],
    },
  },
  kinesiologia: {
    dark: false,
    bg: "#f8fafc",
    surface: "#ffffff",
    text: "#0f172a",
    muted: "#475569",
    accent: "#0d9488",
    onAccent: "#fff",
    font: "sans",
    radius: "md",
    hero: "image-split",
    eyebrow: "Kinesiología y rehabilitación",
    phone: "299 555-0111",
    special: {
      kind: "insurance",
      eyebrow: "Obras sociales",
      title: "Atendemos tu obra social",
      items: [
        { title: "OSDE" },
        { title: "Swiss Medical" },
        { title: "Galeno" },
        { title: "Medifé" },
        { title: "IOSFA" },
        { title: "OSECAC" },
        { title: "Sancor Salud" },
        { title: "Particulares" },
      ],
    },
  },
  odontologia: {
    dark: false,
    bg: "#f5f9ff",
    surface: "#ffffff",
    text: "#0b1b3a",
    muted: "#52627f",
    accent: "#2563eb",
    onAccent: "#fff",
    font: "sans",
    radius: "xl",
    hero: "image-split",
    eyebrow: "Clínica odontológica",
    phone: "261 555-0148",
    special: {
      kind: "steps",
      eyebrow: "Tu primera consulta",
      title: "Así de simple es empezar",
      items: [
        { title: "Pedís turno", text: "Por WhatsApp, en menos de un minuto." },
        { title: "Te revisamos", text: "Diagnóstico completo con radiografía digital." },
        { title: "Presupuesto claro", text: "Sabés el precio antes de empezar, con cuotas." },
        { title: "Tratamiento sin dolor", text: "Con anestesia y a tu ritmo." },
      ],
    },
  },
  gimnasio: {
    dark: true,
    bg: "#0a0a0a",
    surface: "#151515",
    text: "#fafafa",
    muted: "#a3a3a3",
    accent: "#a3e635",
    onAccent: "#0a0a0a",
    font: "condensed",
    upper: true,
    radius: "md",
    hero: "image-full",
    eyebrow: "Gimnasio · Funcional · Clases",
    phone: "11 5555-0162",
    special: {
      kind: "schedule",
      eyebrow: "Grilla de clases",
      title: "Elegí tu horario",
      items: [
        { title: "Lunes", text: "07:00 Funcional · 18:30 Crossfit · 20:00 Spinning" },
        { title: "Martes", text: "08:00 Yoga · 19:00 Funcional · 20:30 Boxeo" },
        { title: "Miércoles", text: "07:00 Funcional · 18:30 Crossfit · 20:00 Spinning" },
        { title: "Jueves", text: "08:00 Yoga · 19:00 Funcional · 20:30 Boxeo" },
        { title: "Viernes", text: "07:00 Funcional · 18:30 HIIT · 20:00 Spinning" },
        { title: "Sábado", text: "10:00 Funcional al aire libre · 11:30 Stretching" },
      ],
    },
  },
  peluqueria: {
    dark: false,
    bg: "#f8f4ee",
    surface: "#fffdf9",
    text: "#2a211b",
    muted: "#7b6a5d",
    accent: "#9a6b3f",
    onAccent: "#fff",
    font: "serif",
    radius: "md",
    hero: "image-split",
    eyebrow: "Peluquería y color",
    phone: "221 555-0157",
    special: {
      kind: "packs",
      eyebrow: "Favoritos",
      title: "Los más pedidos",
      cta: "Reservar",
      items: [
        { title: "Corte + color", text: "Diagnóstico, color completo, corte y brushing", tag: "Ahorrás $ 6.000" },
        { title: "Balayage", text: "Iluminación a mano alzada con matiz y tratamiento", tag: "El más pedido" },
        { title: "Novias y fiestas", text: "Prueba de peinado + peinado el día del evento", tag: "A domicilio" },
      ],
    },
  },
  lavadero: {
    dark: false,
    bg: "#f0f8ff",
    surface: "#ffffff",
    text: "#0c1f33",
    muted: "#4f6478",
    accent: "#0284c7",
    onAccent: "#fff",
    font: "sans",
    upper: true,
    radius: "md",
    hero: "quote",
    eyebrow: "Lavadero y detailing",
    phone: "299 555-0186",
    quote: {
      title: "Reservá tu lavado",
      sub: "Elegí tu vehículo y el horario. Sin filas.",
      question: "¿Qué vehículo traés?",
      options: ["Auto", "SUV", "Pickup", "Moto"],
      selected: 1,
      fields: ["Día: sábado", "Hora: 10:30"],
      wa: "Quiero reservar un lavado completo para una SUV el sábado a las 10:30",
      cta: "Reservar por WhatsApp",
      note: "Te confirmamos el horario al instante",
    },
    special: {
      kind: "packages",
      eyebrow: "Lavados",
      title: "Elegí el lavado ideal",
      cta: "Reservar",
      items: [
        { title: "Express", text: "Exterior a mano · Llantas · Secado con microfibra", tag: "20 minutos" },
        { title: "Completo", text: "Exterior + aspirado · Tablero y vidrios · Aromatizante", tag: "45 minutos" },
        { title: "Detailing", text: "Completo + tapizados · Pulido · Encerado con protección", tag: "Medio día" },
      ],
    },
  },
  pasteleria: {
    dark: false,
    bg: "#fff6f8",
    surface: "#ffffff",
    text: "#3b1a26",
    muted: "#8a5d6b",
    accent: "#db2777",
    onAccent: "#fff",
    font: "rounded",
    radius: "xl",
    hero: "image-split",
    eyebrow: "Pastelería artesanal",
    phone: "342 555-0133",
    special: {
      kind: "menu",
      eyebrow: "Nuestro menú",
      title: "Lo más rico de la semana",
      cta: "Encargar",
      items: [
        { title: "Torta personalizada", text: "Bizcochuelo, relleno a elección y decoración temática", tag: "Desde $ 48.000", img: 1 },
        { title: "Tartas de fruta", text: "Masa sablée, crema pastelera y fruta fresca", tag: "$ 16.000", img: 2 },
        { title: "Box de croissants", text: "6 croissants de manteca recién horneados", tag: "$ 9.500", img: 3 },
      ],
    },
  },
  gomeria: {
    dark: false,
    bg: "#ffffff",
    surface: "#f4f4f5",
    text: "#18181b",
    muted: "#52525b",
    accent: "#ef4444",
    onAccent: "#fff",
    font: "condensed",
    upper: true,
    radius: "md",
    hero: "emergency",
    eyebrow: "Auxilio 24 h",
    phone: "291 555-0121",
    urgent: { title: ["¿Pinchaste una", "goma?"], status: "Auxilio disponible ahora", wa: "Pinché una goma, necesito auxilio" },
    special: {
      kind: "emergency",
      eyebrow: "¿Qué necesitás?",
      title: "Te sacamos del apuro",
      items: [
        { title: "Pinché en la calle", text: "Vamos con el auxilio y te cambiamos la rueda." },
        { title: "Tengo una goma baja", text: "Reparación en el momento, sin turno." },
        { title: "El auto tira para un lado", text: "Alineación y balanceo computarizado." },
        { title: "Quiero cubiertas nuevas", text: "Todas las medidas y marcas, en cuotas." },
      ],
    },
  },
  optica: {
    dark: false,
    bg: "#ffffff",
    surface: "#f6f6fb",
    text: "#14142b",
    muted: "#5b5b7a",
    accent: "#4f46e5",
    onAccent: "#fff",
    font: "sans",
    radius: "md",
    hero: "image-split",
    eyebrow: "Óptica y contactología",
    phone: "343 555-0119",
    special: {
      kind: "insurance",
      eyebrow: "Obras sociales",
      title: "Te cubrimos con tu obra social",
      items: [
        { title: "IOSPER" },
        { title: "OSDE" },
        { title: "Swiss Medical" },
        { title: "PAMI" },
        { title: "Galeno" },
        { title: "Sancor Salud" },
        { title: "OSECAC" },
        { title: "Particulares" },
      ],
    },
  },
  tatuajes: {
    dark: true,
    bg: "#0a0a0a",
    surface: "#161616",
    text: "#f5f5f5",
    muted: "#a3a3a3",
    accent: "#e11d48",
    onAccent: "#fff",
    font: "serif",
    radius: "none",
    hero: "image-full",
    eyebrow: "Estudio de tatuajes",
    phone: "264 555-0144",
    special: {
      kind: "team",
      eyebrow: "Artistas",
      title: "Elegí con quién tatuarte",
      cta: "Reservar con",
      items: [
        { title: "Lean", text: "Realismo y retratos", tag: "Realismo", img: 4 },
        { title: "Caro", text: "Fine line y botánica", tag: "Fine line", img: 3 },
        { title: "Tomi", text: "Blackwork y geométrico", tag: "Blackwork", img: 2 },
      ],
    },
  },
  vivero: {
    dark: false,
    bg: "#f3f1e7",
    surface: "#fbfaf4",
    text: "#1f2a17",
    muted: "#5c6b4f",
    accent: "#4d7c0f",
    onAccent: "#fff",
    font: "serif",
    radius: "xl",
    hero: "image-split",
    arch: true,
    eyebrow: "Vivero y paisajismo",
    phone: "379 555-0128",
    special: {
      kind: "menu",
      eyebrow: "Destacadas",
      title: "Las plantas de la temporada",
      cta: "La quiero",
      items: [
        { title: "Monstera deliciosa", text: "Ideal para interior luminoso. Maceta de 20 cm", tag: "$ 18.000", img: 1 },
        { title: "Mix de suculentas", text: "6 plantines distintos, casi sin riego", tag: "$ 9.000", img: 2 },
        { title: "Flores de estación", text: "Petunias, alegrías y copetes para tu cantero", tag: "Desde $ 2.500", img: 4 },
      ],
    },
  },
};
