import type { MetadataRoute } from "next";
import { projects } from "@/lib/projects";
import { demos } from "@/lib/negocios";

const base = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://portfolio-silk-two-80.vercel.app").replace(/\/$/, "");

/** Mapa del sitio para Google: cada página en español (sin prefijo) y en inglés (/en). */
export default function sitemap(): MetadataRoute.Sitemap {
  const pages: { path: string; priority: number }[] = [
    { path: "/", priority: 1 },
    { path: "/negocios", priority: 0.9 },
    { path: "/cotizador", priority: 0.8 },
    { path: "/projects", priority: 0.7 },
    { path: "/about", priority: 0.6 },
    { path: "/contact", priority: 0.6 },
    ...demos.map((d) => ({ path: `/demos/${d.slug}`, priority: 0.7 })),
    ...projects.map((p) => ({ path: `/projects/${p.slug}`, priority: 0.5 })),
  ];

  return pages.map(({ path, priority }) => {
    const es = `${base}${path === "/" ? "" : path}`;
    const en = `${base}/en${path === "/" ? "" : path}`;
    return {
      url: es,
      changeFrequency: "monthly",
      priority,
      alternates: { languages: { es, en } },
    };
  });
}
