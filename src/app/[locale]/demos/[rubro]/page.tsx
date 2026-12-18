import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ArrowLeft, Check, Clock, MapPin, MessageCircle, Phone, Star } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { alternatesFor } from "@/i18n/metadata";
import { demos, getDemo, whatsappLink } from "@/lib/negocios";
import type { Locale } from "@/lib/projects";
import DemoIcon from "@/components/DemoIcon";
import { DemoAction, DemoToast } from "@/components/DemoAction";
import { demoExtras } from "@/lib/demoExtras";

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
  const x = demoExtras[d.slug];
  // Lo que haría un botón de WhatsApp en la web real del cliente.
  const waMsg = (text: string) => t("actionWa", { text: `Hola! ${text}` });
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
      <div className="px-6 bg-white sticky top-16 z-30 shadow-sm" style={{ borderBottom: `4px solid ${d.color}` }}>
        <div className="max-w-6xl mx-auto h-16 flex items-center justify-between gap-4">
          <span className="flex items-center gap-2 font-extrabold text-lg min-w-0" style={{ color: d.color }}>
            <DemoIcon name={d.icon} size={22} />
            <span className="truncate" style={{ color: "#111" }}>{name}</span>
          </span>
          <nav className="hidden md:flex gap-6 text-sm font-medium text-neutral-600">
            <a href="#servicios">Servicios</a>
            <a href="#opiniones">Opiniones</a>
            <a href="#preguntas">Preguntas</a>
            <a href="#ubicacion">Dónde estamos</a>
          </nav>
          <DemoAction
            message={waMsg(d.cta)}
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold text-white"
            style={{ background: "#22c55e" }}
          >
            <MessageCircle size={16} /> WhatsApp
          </DemoAction>
        </div>
      </div>

      {/* Hero */}
      <section className="px-6 relative overflow-hidden" style={{ background: d.color, color: "#fff" }}>
        <div
          aria-hidden
          className="absolute -right-24 -top-24 w-96 h-96 rounded-full"
          style={{ background: "rgba(255,255,255,0.12)" }}
        />
        <div className="relative max-w-6xl mx-auto py-14 md:py-24 grid grid-cols-1 md:grid-cols-[1.2fr_1fr] gap-10 items-center">
          <div>
            <p className="inline-flex items-center gap-2 text-sm font-semibold px-3 py-1 rounded-full mb-5" style={{ background: "rgba(0,0,0,0.18)" }}>
              <Star size={14} fill="currentColor" /> {x.rating} · {x.reviewCount} reseñas en Google
            </p>
            <h1 className="text-4xl md:text-6xl font-extrabold leading-[1.02] mb-5">{d.tagline}</h1>
            <p className="text-lg md:text-xl opacity-95 mb-8 max-w-xl">{d.intro}</p>
            <div className="flex flex-wrap gap-3">
              <DemoAction
                message={waMsg(d.cta)}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-bold bg-white"
                style={{ color: "#111" }}
              >
                <MessageCircle size={18} /> {d.cta}
              </DemoAction>
              <DemoAction message={t("actionCall")} className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-bold border-2 border-white">
                <Phone size={18} /> Llamar
              </DemoAction>
            </div>
          </div>

          {/* Conversación de WhatsApp de ejemplo */}
          <div className="w-full max-w-sm justify-self-center md:justify-self-end rounded-[1.75rem] overflow-hidden shadow-2xl" style={{ background: "#e5ddd5" }}>
            <div className="flex items-center gap-3 px-4 py-3 text-white" style={{ background: "#075e54" }}>
              <span className="w-9 h-9 rounded-full flex items-center justify-center" style={{ background: d.color }}>
                <DemoIcon name={d.icon} size={18} />
              </span>
              <span className="min-w-0">
                <span className="block font-semibold text-sm truncate">{name}</span>
                <span className="block text-xs opacity-80">en línea</span>
              </span>
            </div>
            <div className="p-4 space-y-2 text-[0.92rem]" style={{ color: "#111" }}>
              {x.chat.map((m, i) => (
                <p
                  key={i}
                  className={`max-w-[85%] px-3 py-2 rounded-xl shadow-sm ${m.from === "c" ? "mr-auto bg-white" : "ml-auto"}`}
                  style={m.from === "n" ? { background: "#dcf8c6" } : undefined}
                >
                  {m.text}
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Números */}
      <section className="px-6 bg-white">
        <div className="max-w-6xl mx-auto py-8 grid grid-cols-3 gap-4 text-center">
          {x.stats.map((s) => (
            <div key={s.label}>
              <p className="text-2xl md:text-4xl font-extrabold" style={{ color: d.color }}>{s.n}</p>
              <p className="text-xs md:text-sm text-neutral-600 mt-1">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Ventajas */}
      <section className="px-6" style={{ background: "#f4f4f5" }}>
        <div className="max-w-6xl mx-auto py-6 grid grid-cols-1 sm:grid-cols-3 gap-3">
          {d.perks.map((p) => (
            <p key={p} className="flex items-center gap-2 font-semibold">
              <Check size={18} style={{ color: d.color }} className="shrink-0" /> {p}
            </p>
          ))}
        </div>
      </section>

      {/* Servicios */}
      <section id="servicios" className="px-6 py-16 scroll-mt-36">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-extrabold mb-2">Servicios y precios</h2>
          <p className="text-neutral-600 mb-8">Tocá un servicio y consultalo directo por WhatsApp.</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {d.services.map((s) => (
              <DemoAction
                key={s.name}
                message={waMsg(`Me interesa: ${s.name}`)}
                className="group flex items-center justify-between gap-4 p-5 rounded-2xl bg-white shadow-sm text-left border border-transparent hover:border-neutral-200 transition-colors"
              >
                <span>
                  <span className="block font-semibold">{s.name}</span>
                  <span className="block text-sm text-neutral-500 group-hover:text-neutral-700">Consultar por WhatsApp →</span>
                </span>
                <span className="font-bold whitespace-nowrap" style={{ color: d.color }}>{s.price}</span>
              </DemoAction>
            ))}
          </div>
          <p className="text-sm text-neutral-500 mt-4">{t("samplePrices")}</p>
        </div>
      </section>

      {/* Galería */}
      <section className="px-6 pb-16">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-extrabold mb-8">Nuestros trabajos</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {x.gallery.map((g, i) => (
              <div
                key={g}
                className="aspect-[4/5] rounded-2xl p-4 flex flex-col justify-between text-white"
                style={{
                  background: `linear-gradient(${135 + i * 40}deg, ${d.color}, #111 ${i % 2 ? "120%" : "160%"})`,
                }}
              >
                <DemoIcon name={d.icon} size={28} />
                <span className="font-bold leading-tight">{g}</span>
              </div>
            ))}
          </div>
          <p className="text-sm text-neutral-500 mt-4">{t("galleryNote")}</p>
        </div>
      </section>

      {/* Opiniones */}
      <section id="opiniones" className="px-6 py-16 bg-white scroll-mt-36">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-wrap items-end gap-x-6 gap-y-2 mb-8">
            <p className="text-6xl font-extrabold leading-none">{x.rating}</p>
            <div>
              <p className="flex gap-1" style={{ color: "#f59e0b" }} aria-label="5 estrellas">
                {[0, 1, 2, 3, 4].map((i) => <Star key={i} size={22} fill="currentColor" />)}
              </p>
              <p className="font-semibold mt-1">{x.reviewCount} opiniones en Google</p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {x.reviews.map((r) => (
              <figure key={r.name} className="p-5 rounded-2xl" style={{ background: "#f4f4f5" }}>
                <div className="flex items-center gap-3 mb-3">
                  <span className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-white" style={{ background: d.color }}>
                    {r.name.charAt(0)}
                  </span>
                  <figcaption>
                    <span className="block font-semibold">{r.name}</span>
                    <span className="block text-xs text-neutral-500">{r.when}</span>
                  </figcaption>
                </div>
                <p className="flex gap-0.5 mb-2" style={{ color: "#f59e0b" }} aria-hidden>
                  {[0, 1, 2, 3, 4].map((i) => <Star key={i} size={14} fill="currentColor" />)}
                </p>
                <blockquote className="text-neutral-700">{r.text}</blockquote>
              </figure>
            ))}
          </div>
          <p className="text-sm text-neutral-500 mt-4">{t("reviewsNote")}</p>
        </div>
      </section>

      {/* Preguntas frecuentes */}
      <section id="preguntas" className="px-6 py-16 scroll-mt-36">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-extrabold mb-8">Preguntas frecuentes</h2>
          <div className="space-y-3">
            {x.faqs.map((f) => (
              <details key={f.q} className="group p-5 rounded-2xl bg-white shadow-sm">
                <summary className="cursor-pointer font-semibold list-none flex justify-between gap-4">
                  {f.q}
                  <span className="transition-transform group-open:rotate-45" style={{ color: d.color }} aria-hidden>+</span>
                </summary>
                <p className="mt-3 text-neutral-600">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Ubicación */}
      <section id="ubicacion" className="px-6 py-16 bg-white scroll-mt-36">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-extrabold mb-5">Dónde estamos</h2>
            <p className="flex gap-2 mb-3"><MapPin size={20} style={{ color: d.color }} className="shrink-0" /> {d.area}</p>
            {d.hours.map((h) => (
              <p key={h} className="flex gap-2 mb-2"><Clock size={20} style={{ color: d.color }} className="shrink-0" /> {h}</p>
            ))}
            <DemoAction
              message={t("actionMap")}
              className="mt-4 inline-flex items-center gap-2 px-5 py-3 rounded-full font-bold text-white"
              style={{ background: d.color }}
            >
              <MapPin size={18} /> Cómo llegar
            </DemoAction>
          </div>
          <iframe
            title={`Mapa de ejemplo: ${x.city}`}
            src={`https://maps.google.com/maps?q=${encodeURIComponent(x.city)}&z=13&output=embed`}
            className="w-full h-64 md:h-72 rounded-2xl border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>

      {/* Pie del sitio de ejemplo */}
      <footer className="px-6 py-8 text-sm" style={{ background: "#f4f4f5" }}>
        <div className="max-w-6xl mx-auto flex flex-wrap justify-between gap-3 text-neutral-500">
          <span className="font-semibold text-neutral-700">{name}</span>
          <span>{d.hours[0]}</span>
        </div>
      </footer>

      {/* Cierre: vender la web */}
      <section className="px-6 py-16 pb-28 sm:pb-16" style={{ background: "#111", color: "#fff" }}>
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-extrabold mb-4">
            {custom ? t("sellTitleFor", { name: custom }) : t("sellTitle", { rubro: d.label[locale].toLowerCase() })}
          </h2>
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

      {/* Barra fija en celular, como en una web real */}
      <div className="sm:hidden fixed bottom-0 inset-x-0 z-40 grid grid-cols-2 gap-2 p-3 bg-white shadow-[0_-4px_16px_rgba(0,0,0,0.08)]">
        <DemoAction message={t("actionCall")} className="inline-flex items-center justify-center gap-2 py-3 rounded-xl font-bold border-2" style={{ borderColor: d.color, color: d.color }}>
          <Phone size={18} /> Llamar
        </DemoAction>
        <DemoAction message={waMsg(d.cta)} className="inline-flex items-center justify-center gap-2 py-3 rounded-xl font-bold text-white" style={{ background: "#22c55e" }}>
          <MessageCircle size={18} /> WhatsApp
        </DemoAction>
      </div>
      <DemoToast label={t("toastLabel")} />
    </main>
  );
}
