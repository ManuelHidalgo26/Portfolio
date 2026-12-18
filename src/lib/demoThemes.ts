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

export type SpecialKind = "team" | "emergency" | "checklist" | "packs" | "packages" | "steps" | "quote-zones" | "insurance";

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
  special: {
    kind: SpecialKind;
    eyebrow: string;
    title: string;
    items: { title: string; text?: string; tag?: string }[];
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
      items: [
        { title: "Nico", text: "Fades y diseños", tag: "10 años de oficio" },
        { title: "Fede", text: "Barba y navaja", tag: "Especialista en barba" },
        { title: "Juli", text: "Cortes clásicos y de chicos", tag: "El más pedido" },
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
};
