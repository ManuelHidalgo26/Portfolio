// ─────────────────────────────────────────────────────────────
//  MUESTRAS — webs de ejemplo armadas para un comercio puntual
//  Se ven en /muestra/{slug}. Toman la demo de su rubro y le
//  cambian lo que hace falta con los datos reales del negocio
//  (nombre, dirección, horarios, teléfono, puntaje en Google).
//  No se indexan en Google: son solo para mostrarle al dueño.
//  Nunca inventar reseñas con nombre de clientes reales.
// ─────────────────────────────────────────────────────────────

import type { Demo } from "./negocios";
import type { DemoExtra } from "./demoExtras";
import type { DemoTheme } from "./demoThemes";
import type { DemoLayout } from "./demoLayouts";

export type Muestra = {
  slug: string;
  rubro: string; // slug de la demo base
  demo: Partial<Demo> & { name: string };
  extras?: Partial<DemoExtra>;
  theme?: Partial<DemoTheme>;
  layout?: Partial<DemoLayout>;
};

export const muestras: Muestra[] = [
  {
    // Datos de su ficha de Google Maps del 18/12/2026.
    slug: "vivero-alberdi",
    rubro: "vivero",
    demo: {
      name: "Vivero Alberdi",
      tagline: "Llená tu casa de verde.",
      intro:
        "Plantas de interior y exterior, macetas, tierra y todo para tu jardín en barrio Alberdi. Venta por menor y por mayor. Te asesoramos para que elijas la planta justa.",
      services: [
        { name: "Plantas de interior", price: "Consultar" },
        { name: "Plantas de exterior y árboles", price: "Consultar" },
        { name: "Macetas, tierra y sustratos", price: "Consultar" },
        { name: "Venta por mayor", price: "Consultar" },
      ],
      perks: ["Abierto los 7 días", "4,8 ★ en Google", "Venta por menor y por mayor"],
      hours: ["Lunes a sábado · 10 a 19 h", "Domingos · 10 a 14 h"],
      area: "Paraguay 181, barrio Alberdi, Córdoba.",
    },
    extras: {
      city: "Paraguay 181, Córdoba, Argentina",
      chat: [
        { from: "c", text: "Hola! ¿Tienen plantas para interior con poca luz? 🌿" },
        { from: "n", text: "¡Hola! Sí, tenemos varias. Te mando fotos de las que hay hoy 📸" },
        { from: "c", text: "Genial, ¿hasta qué hora están?" },
        { from: "n", text: "Hoy hasta las 19 h. Te esperamos en Paraguay 181 😊" },
      ],
      stats: [
        { n: "4,8 ★", label: "puntaje en Google" },
        { n: "261", label: "reseñas de clientes" },
        { n: "7 días", label: "abierto toda la semana" },
      ],
      rating: "4,8",
      reviewCount: 261,
      // Lugar para sus reseñas reales: se cargan cuando el dueño confirma.
      reviews: [
        {
          name: "Tus clientes en Google",
          when: "261 reseñas · 4,8 ★",
          text: "Acá van tus mejores reseñas reales de Google, con el nombre de cada cliente.",
        },
      ],
      faqs: [
        { q: "¿Qué días abren?", a: "Todos los días: de lunes a sábado de 10 a 19 h y los domingos de 10 a 14 h." },
        { q: "¿Venden por mayor?", a: "Sí, vendemos por menor y por mayor. Escribinos por WhatsApp y te pasamos la lista." },
        { q: "¿Me ayudan a elegir?", a: "Sí, contanos dónde va la planta y cuánta luz tiene, y te recomendamos las ideales." },
      ],
    },
    theme: {
      phone: "351 325-4948",
      eyebrow: "Vivero en barrio Alberdi",
      special: {
        kind: "menu",
        eyebrow: "Destacadas",
        title: "Las plantas de la temporada",
        cta: "La quiero",
        items: [
          { title: "Plantas de interior", text: "Para living, oficina o balcón", tag: "Consultar", img: 1 },
          { title: "Suculentas y cactus", text: "Lindas y casi sin riego", tag: "Consultar", img: 2 },
          { title: "Flores de estación", text: "Para darle color al cantero", tag: "Consultar", img: 4 },
        ],
      },
    },
    layout: { reviews: "quote" },
  },
];

export function getMuestra(slug: string): Muestra | undefined {
  return muestras.find((m) => m.slug === slug);
}
