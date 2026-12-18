// ─────────────────────────────────────────────────────────────
//  ESTRUCTURA DE CADA DEMO
//  Además de colores y letra (demoThemes), cada rubro arma su
//  página distinto: tipo de encabezado, cómo muestra precios,
//  galería y reseñas, y en qué orden van las secciones.
// ─────────────────────────────────────────────────────────────

export type HeroKind =
  | "image-full" // foto a pantalla completa con el texto encima
  | "image-split" // texto a un lado y foto enmarcada al otro
  | "emergency" // urgencia: fondo negro, número grande y botón de llamar
  | "quote" // cotizador / reservador al lado del texto
  | "collage" // texto y tres fotos escalonadas
  | "editorial" // título gigante tipo revista y foto panorámica
  | "centered-card" // foto de fondo y tarjeta blanca centrada
  | "minimal"; // texto centrado y una banda de foto abajo

export type SectionKey = "stats" | "special" | "services" | "gallery" | "chat" | "reviews" | "faq" | "cta" | "map";

export type DemoLayout = {
  hero: HeroKind;
  /** Forma de la foto en image-split. */
  shape?: "rect" | "arch" | "blob" | "slant";
  /** Precios: lista numerada, tarjetas, pizarra con puntos o tabla. */
  services: "list" | "cards" | "board" | "table";
  gallery: "bento" | "strip" | "polaroid" | "masonry" | "grid";
  /** Reseñas: tarjetas, una cita grande o cinta que se mueve. */
  reviews: "cards" | "quote" | "wall";
  /** Fondo con puntos o cuadrícula suave. */
  texture?: "dots" | "grid";
  /** Cinta animada debajo del encabezado; "stripes" = estilo urgencia. */
  ribbon?: "plain" | "stripes";
  /** Títulos de sección centrados. */
  centerHeads?: boolean;
  order: SectionKey[];
};

export const demoLayouts: Record<string, DemoLayout> = {
  barberia: {
    hero: "image-full",
    services: "board",
    gallery: "strip",
    reviews: "quote",
    texture: "grid",
    ribbon: "plain",
    order: ["stats", "services", "special", "gallery", "reviews", "chat", "faq", "map", "cta"],
  },
  cerrajeria: {
    hero: "emergency",
    services: "cards",
    gallery: "bento",
    reviews: "cards",
    ribbon: "stripes",
    order: ["special", "services", "stats", "reviews", "gallery", "faq", "map", "cta"],
  },
  veterinaria: {
    hero: "collage",
    services: "cards",
    gallery: "polaroid",
    reviews: "wall",
    texture: "dots",
    ribbon: "plain",
    centerHeads: true,
    order: ["services", "stats", "special", "gallery", "chat", "reviews", "faq", "map", "cta"],
  },
  estetica: {
    hero: "image-split",
    shape: "arch",
    services: "board",
    gallery: "masonry",
    reviews: "quote",
    ribbon: "plain",
    centerHeads: true,
    order: ["special", "services", "gallery", "reviews", "chat", "faq", "cta", "map"],
  },
  eventos: {
    hero: "image-full",
    services: "list",
    gallery: "masonry",
    reviews: "quote",
    centerHeads: true,
    order: ["stats", "gallery", "special", "services", "reviews", "chat", "faq", "cta", "map"],
  },
  taller: {
    hero: "image-split",
    shape: "slant",
    services: "table",
    gallery: "strip",
    reviews: "cards",
    texture: "grid",
    ribbon: "plain",
    order: ["stats", "special", "services", "reviews", "gallery", "chat", "faq", "map", "cta"],
  },
  fletes: {
    hero: "quote",
    services: "cards",
    gallery: "bento",
    reviews: "wall",
    texture: "dots",
    ribbon: "plain",
    order: ["special", "services", "stats", "chat", "reviews", "gallery", "faq", "map", "cta"],
  },
  kinesiologia: {
    hero: "minimal",
    services: "list",
    gallery: "grid",
    reviews: "cards",
    texture: "grid",
    centerHeads: true,
    order: ["services", "special", "stats", "reviews", "gallery", "chat", "faq", "map", "cta"],
  },
  odontologia: {
    hero: "centered-card",
    services: "cards",
    gallery: "grid",
    reviews: "quote",
    texture: "dots",
    centerHeads: true,
    order: ["stats", "services", "special", "gallery", "reviews", "faq", "chat", "cta", "map"],
  },
  gimnasio: {
    hero: "editorial",
    services: "table",
    gallery: "strip",
    reviews: "wall",
    ribbon: "plain",
    order: ["stats", "special", "services", "gallery", "reviews", "chat", "faq", "cta", "map"],
  },
  peluqueria: {
    hero: "editorial",
    services: "board",
    gallery: "masonry",
    reviews: "cards",
    order: ["gallery", "services", "special", "reviews", "chat", "faq", "map", "cta"],
  },
  lavadero: {
    hero: "quote",
    services: "table",
    gallery: "grid",
    reviews: "quote",
    texture: "dots",
    ribbon: "plain",
    order: ["special", "services", "gallery", "stats", "reviews", "chat", "faq", "map", "cta"],
  },
  pasteleria: {
    hero: "image-split",
    shape: "blob",
    services: "board",
    gallery: "polaroid",
    reviews: "cards",
    texture: "dots",
    ribbon: "plain",
    centerHeads: true,
    order: ["special", "gallery", "services", "reviews", "chat", "faq", "cta", "map"],
  },
  gomeria: {
    hero: "emergency",
    services: "table",
    gallery: "strip",
    reviews: "quote",
    ribbon: "stripes",
    order: ["special", "services", "reviews", "stats", "gallery", "faq", "map", "cta"],
  },
  optica: {
    hero: "minimal",
    services: "cards",
    gallery: "masonry",
    reviews: "wall",
    texture: "grid",
    order: ["services", "special", "gallery", "reviews", "chat", "faq", "map", "cta"],
  },
  tatuajes: {
    hero: "editorial",
    services: "list",
    gallery: "masonry",
    reviews: "quote",
    ribbon: "plain",
    order: ["gallery", "special", "services", "reviews", "chat", "faq", "cta", "map"],
  },
  vivero: {
    hero: "collage",
    services: "board",
    gallery: "polaroid",
    reviews: "wall",
    order: ["special", "services", "gallery", "chat", "reviews", "faq", "map", "cta"],
  },
};
