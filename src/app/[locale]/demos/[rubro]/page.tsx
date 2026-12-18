import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ArrowLeft, Check, Clock, MapPin, MessageCircle, Phone, Star } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { alternatesFor } from "@/i18n/metadata";
import { demos, getDemo, whatsappLink } from "@/lib/negocios";
import type { Locale } from "@/lib/projects";
import DemoIcon from "@/components/DemoIcon";

type Params = { locale: string; rubro: string };

export function generateStaticParams() {
  return demos.map((d) => ({ rubro: d.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { locale, rubro } = await params;
  const d = getDemo(rubro);
  const t = await getTranslations({ locale, namespace: "demo" });
  if (!d) return { title: t("notFound") };
  return {
    title: `${t("metaTitle", { rubro: d.label[locale as Locale] })} | Manuel Hidalgo`,
    description: t("metaDescription", { rubro: d.label[locale as Locale].toLowerCase() }),
    alternates: alternatesFor(`/demos/${rubro}`),
    robots: { index: true, follow: true },
  };
}

/**
 * Sitio de ejemplo para un rubro. Se ve como la web real de un comercio,
 * con una barra superior que aclara que es una demo y lleva al pedido.
 */
export default async function DemoPage({
  params,
  searchParams,
}: {
  params: Promise<Params>;
  searchParams: Promise<{ n?: string | string[] }>;
}) {
  const { locale: raw, rubro } = await params;
  setRequestLocale(raw);
  const locale = raw as Locale;
  const d = getDemo(rubro);
  if (!d) notFound();
  const t = await getTranslations({ locale, namespace: "demo" });
  // ?n=Nombre del comercio: muestra la demo con el nombre del prospecto.
  const { n } = await searchParams;
  const custom = typeof n === "string" ? n.trim().slice(0, 40) : "";
  const name = custom || d.name;
  const order = whatsappLink(
    custom ? t("waTextFor", { name: custom }) : t("waText", { rubro: d.label[locale].toLowerCase() })
  );

  return (
    <main style={{ background: "#fafafa", color: "#111" }}>
      {/* Espacio oscuro bajo la navbar del portfolio (es transparente arriba de todo) */}
      <div className="h-16" style={{ background: "var(--bg)" }} aria-hidden />
      {/* Barra de demo */}
      <div className="px-6 py-3 text-sm" style={{ background: "#111", color: "#e5e5e5" }}>
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <Link href="/negocios#demos" className="inline-flex items-center gap-2 hover:text-white">
            <ArrowLeft size={14} />
            {t("back")}
          </Link>
          <span>{custom ? t("bannerFor", { name: custom }) : t("banner", { rubro: d.label[locale].toLowerCase() })}</span>
          <a href={order} target="_blank" rel="noopener noreferrer" className="font-semibold px-3 py-1.5 rounded-lg" style={{ background: "#22c55e", color: "#fff" }}>
            {t("orderShort")}
          </a>
        </div>
      </div>

      {/* Navegación del sitio de ejemplo */}
      <div className="px-6 bg-white" style={{ borderBottom: `4px solid ${d.color}` }}>
        <div className="max-w-6xl mx-auto h-16 flex items-center justify-between">
          <span className="flex items-center gap-2 font-extrabold text-lg" style={{ color: d.color }}>
            <DemoIcon name={d.icon} size={22} />
            <span style={{ color: "#111" }}>{name}</span>
          </span>
          <nav className="hidden sm:flex gap-6 text-sm font-medium text-neutral-600">
            <a href="#servicios">Servicios</a>
            <a href="#opiniones">Opiniones</a>
            <a href="#ubicacion">Dónde estamos</a>
          </nav>
        </div>
      </div>

      {/* Hero */}
      <section className="px-6" style={{ background: d.color, color: "#fff" }}>
        <div className="max-w-6xl mx-auto py-16 md:py-24 grid grid-cols-1 md:grid-cols-[1.3fr_1fr] gap-10 items-center">
          <div>
            <h1 className="text-4xl md:text-6xl font-extrabold leading-[1.02] mb-5">{d.tagline}</h1>
            <p className="text-lg md:text-xl opacity-95 mb-8 max-w-xl">{d.intro}</p>
            <div className="flex flex-wrap gap-3">
              <span className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-bold bg-white" style={{ color: "#111" }}>
                <MessageCircle size={18} /> {d.cta}
              </span>
              <span className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-bold border-2 border-white">
                <Phone size={18} /> Llamar
              </span>
            </div>
          </div>
          <div className="hidden md:flex aspect-square max-w-sm w-full justify-self-end rounded-[2rem] items-center justify-center" style={{ background: "rgba(255,255,255,0.15)" }}>
            <DemoIcon name={d.icon} size={160} />
          </div>
        </div>
      </section>

      {/* Ventajas */}
      <section className="px-6 bg-white">
        <div className="max-w-6xl mx-auto py-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
          {d.perks.map((p) => (
            <p key={p} className="flex items-center gap-2 font-semibold">
              <Check size={18} style={{ color: d.color }} /> {p}
            </p>
          ))}
        </div>
      </section>

      {/* Servicios */}
      <section id="servicios" className="px-6 py-16">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-extrabold mb-8">Servicios y precios</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {d.services.map((s) => (
              <div key={s.name} className="flex items-center justify-between gap-4 p-5 rounded-2xl bg-white shadow-sm">
                <span className="font-semibold">{s.name}</span>
                <span className="font-bold whitespace-nowrap" style={{ color: d.color }}>{s.price}</span>
              </div>
            ))}
          </div>
          <p className="text-sm text-neutral-500 mt-4">{t("samplePrices")}</p>
        </div>
      </section>

      {/* Opiniones */}
      <section id="opiniones" className="px-6 py-16 bg-white">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row md:items-center gap-6">
          <p className="text-7xl font-extrabold">4,9</p>
          <div>
            <p className="flex gap-1" style={{ color: d.color }} aria-label="5 estrellas">
              {[0, 1, 2, 3, 4].map((i) => <Star key={i} size={24} fill="currentColor" />)}
            </p>
            <p className="font-semibold mt-1">Opiniones de clientes en Google</p>
            <p className="text-sm text-neutral-500 mt-1">{t("reviewsNote")}</p>
          </div>
        </div>
      </section>

      {/* Ubicación */}
      <section id="ubicacion" className="px-6 py-16">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-extrabold mb-5">Dónde estamos</h2>
            <p className="flex gap-2 mb-3"><MapPin size={20} style={{ color: d.color }} className="shrink-0" /> {d.area}</p>
            {d.hours.map((h) => (
              <p key={h} className="flex gap-2 mb-2"><Clock size={20} style={{ color: d.color }} className="shrink-0" /> {h}</p>
            ))}
          </div>
          <div
            className="h-56 rounded-2xl flex items-center justify-center font-semibold text-neutral-500"
            style={{ background: "repeating-linear-gradient(45deg,#eee 0 14px,#f6f6f6 14px 28px)" }}
          >
            <MapPin size={20} className="mr-2" /> Mapa de Google
          </div>
        </div>
      </section>

      {/* Cierre: vender la web */}
      <section className="px-6 py-16" style={{ background: "#111", color: "#fff" }}>
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-extrabold mb-4">{t("sellTitle", { rubro: d.label[locale].toLowerCase() })}</h2>
          <p className="text-lg text-neutral-300 mb-8">{t("sellText")}</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a href={order} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl font-bold" style={{ background: "#22c55e" }}>
              <MessageCircle size={18} /> {t("order")}
            </a>
            <Link href="/negocios#planes" className="inline-flex items-center justify-center px-8 py-4 rounded-xl font-bold border border-neutral-600">
              {t("seePlans")}
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
