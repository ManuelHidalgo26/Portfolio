import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Nunito, Oswald, Playfair_Display } from "next/font/google";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ArrowLeft, Check, Clock, MapPin, MessageCircle, Phone, Siren, Star } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { alternatesFor } from "@/i18n/metadata";
import { demos, getDemo, whatsappLink } from "@/lib/negocios";
import type { Locale } from "@/lib/projects";
import DemoIcon from "@/components/DemoIcon";
import { DemoAction, DemoToast } from "@/components/DemoAction";
import { demoExtras } from "@/lib/demoExtras";
import { demoThemes, type DemoTheme } from "@/lib/demoThemes";

// Tipografías de las demos: cada rubro usa la que mejor le queda.
const serif = Playfair_Display({ subsets: ["latin"], weight: ["600", "700", "800"] });
const condensed = Oswald({ subsets: ["latin"], weight: ["500", "600", "700"] });
const rounded = Nunito({ subsets: ["latin"], weight: ["600", "700", "800", "900"] });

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

const radiusClass = { none: "rounded-none", md: "rounded-xl", xl: "rounded-3xl" } as const;

function headingFont(th: DemoTheme) {
  if (th.font === "serif") return serif.className;
  if (th.font === "condensed") return condensed.className;
  if (th.font === "rounded") return rounded.className;
  return "";
}

/**
 * Sitio de ejemplo para un rubro. Cada rubro tiene su propio estilo
 * (demoThemes) y contenido (demoExtras). Una barra superior aclara que
 * es una demo y lleva al pedido.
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
  const th = demoThemes[d.slug];
  const order = whatsappLink(
    custom ? t("waTextFor", { name: custom }) : t("waText", { rubro: d.label[locale].toLowerCase() })
  );

  // Lo que haría un botón en la web real del cliente.
  const waMsg = (text: string) => t("actionWa", { text: `Hola! ${text}` });
  const callMsg = t("actionCall");

  const r = radiusClass[th.radius];
  const hf = `${headingFont(th)} ${th.upper ? "uppercase tracking-tight" : ""}`;
  const img = (i: number) => `/demos/${d.slug}/${i}.jpg`;
  const accentBtn: CSSProperties = { background: th.accent, color: th.onAccent };
  const surface: CSSProperties = { background: th.surface };
  const card = `${r} p-5 md:p-6`;
  const alt = (i: number) => (i === 0 ? `${d.label.es}: ${name}` : x.gallery[i - 1]);

  const heading = (eyebrow: string, children: React.ReactNode) => (
    <div className="mb-8">
      {eyebrow && (
        <p className="text-sm font-bold uppercase tracking-widest mb-2" style={{ color: th.accent }}>
          {eyebrow}
        </p>
      )}
      <h2 className={`text-3xl md:text-5xl font-extrabold leading-tight ${hf}`}>{children}</h2>
    </div>
  );

  const ctaButtons = (light?: boolean) => (
    <div className={`flex flex-wrap gap-3 ${th.center ? "justify-center" : ""}`}>
      <DemoAction message={waMsg(d.cta)} className={`inline-flex items-center gap-2 px-6 py-3.5 font-bold ${r === "rounded-none" ? "" : "rounded-full"}`} style={accentBtn}>
        <MessageCircle size={18} /> {d.cta}
      </DemoAction>
      <DemoAction
        message={callMsg}
        className={`inline-flex items-center gap-2 px-6 py-3.5 font-bold border-2 ${r === "rounded-none" ? "" : "rounded-full"}`}
        style={{ borderColor: light ? "#fff" : th.text, color: light ? "#fff" : th.text }}
      >
        <Phone size={18} /> {th.phone}
      </DemoAction>
    </div>
  );

  // ── Encabezados ────────────────────────────────────────────
  let hero: React.ReactNode;
  if (th.hero === "image-full") {
    hero = (
      <section className="relative min-h-[78vh] flex items-center px-6 overflow-hidden" style={{ color: "#fff" }}>
        <Image src={img(0)} alt={alt(0)} fill priority sizes="100vw" className="object-cover" />
        <div aria-hidden className="absolute inset-0" style={{ background: th.center ? "rgba(10,6,18,0.62)" : "linear-gradient(90deg, rgba(0,0,0,0.85) 30%, rgba(0,0,0,0.35))" }} />
        <div className={`relative max-w-6xl mx-auto w-full py-20 ${th.center ? "text-center" : ""}`}>
          <p className="text-sm font-bold uppercase tracking-[0.25em] mb-5" style={{ color: th.accent }}>{th.eyebrow}</p>
          <h1 className={`text-[2.6rem] sm:text-5xl md:text-7xl font-extrabold leading-[1] mb-6 ${th.center ? "mx-auto" : ""} max-w-3xl ${hf}`}>{d.tagline}</h1>
          <p className={`text-lg md:text-xl opacity-90 mb-9 max-w-xl ${th.center ? "mx-auto" : ""}`}>{d.intro}</p>
          {ctaButtons(true)}
          <p className={`mt-8 inline-flex items-center gap-2 text-sm ${th.center ? "justify-center w-full" : ""}`}>
            <Star size={16} fill={th.accent} color={th.accent} /> {x.rating} · {x.reviewCount} reseñas en Google
          </p>
        </div>
      </section>
    );
  } else if (th.hero === "emergency") {
    hero = (
      <section className="relative px-6 overflow-hidden" style={{ background: "#0a0a0a", color: "#fff" }}>
        <Image src={img(0)} alt={alt(0)} fill priority sizes="100vw" className="object-cover opacity-25" />
        <div className="relative max-w-6xl mx-auto py-16 md:py-24">
          <p className="inline-flex items-center gap-2 px-3 py-1.5 text-sm font-black uppercase mb-6" style={accentBtn}>
            <Siren size={16} /> {th.eyebrow}
          </p>
          <h1 className={`text-5xl md:text-7xl font-black leading-[0.95] mb-5 max-w-3xl ${hf}`}>
            ¿Te quedaste <span style={{ color: th.accent }}>afuera?</span>
          </h1>
          <p className="text-lg md:text-xl text-neutral-300 mb-8 max-w-xl">{d.intro}</p>
          <DemoAction message={callMsg} className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-5 text-2xl md:text-3xl font-black rounded-xl" style={accentBtn}>
            <Phone size={28} /> {th.phone}
          </DemoAction>
          <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm text-neutral-300">
            <span className="inline-flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" /> Móvil disponible ahora</span>
            <DemoAction message={waMsg("Necesito un cerrajero urgente")} className="underline underline-offset-4">o escribinos por WhatsApp</DemoAction>
          </div>
        </div>
      </section>
    );
  } else if (th.hero === "quote") {
    hero = (
      <section className="px-6" style={{ background: th.accent, color: "#fff" }}>
        <div className="max-w-6xl mx-auto py-14 md:py-20 grid md:grid-cols-[1.1fr_1fr] gap-10 items-center">
          <div>
            <p className="text-sm font-bold uppercase tracking-widest mb-4 opacity-90">{th.eyebrow}</p>
            <h1 className={`text-5xl md:text-6xl font-black leading-[1] mb-5 ${hf}`}>{d.tagline}</h1>
            <p className="text-lg md:text-xl opacity-95 mb-8 max-w-lg">{d.intro}</p>
            <div className="relative aspect-[16/9] w-full max-w-lg rounded-xl overflow-hidden shadow-xl">
              <Image src={img(0)} alt={alt(0)} fill priority sizes="(min-width:768px) 40vw, 100vw" className="object-cover" />
            </div>
          </div>
          {/* Cotizador de muestra */}
          <div className="rounded-2xl p-6 shadow-2xl" style={{ background: "#fff", color: th.text }}>
            <p className="text-xl font-black mb-1">Cotizá tu flete en 1 minuto</p>
            <p className="text-sm mb-5" style={{ color: th.muted }}>Elegí qué necesitás y te respondemos al toque.</p>
            <p className="text-sm font-bold mb-2">¿Qué vas a llevar?</p>
            <div className="grid grid-cols-2 gap-2 mb-4">
              {["Algunas cosas", "1 ambiente", "2–3 ambientes", "Casa completa"].map((o, i) => (
                <DemoAction key={o} message={waMsg(`Quiero cotizar: ${o}`)} className="px-3 py-2.5 rounded-lg text-sm font-semibold border-2 text-left" style={i === 1 ? { borderColor: th.accent, background: "#fff7ed" } : { borderColor: "#e7e5e4" }}>
                  {o}
                </DemoAction>
              ))}
            </div>
            <div className="grid grid-cols-2 gap-2 mb-4 text-sm">
              <p className="px-3 py-2.5 rounded-lg" style={{ background: "#f5f5f4", color: th.muted }}>Desde: Caballito</p>
              <p className="px-3 py-2.5 rounded-lg" style={{ background: "#f5f5f4", color: th.muted }}>Hasta: Flores</p>
            </div>
            <DemoAction message={waMsg("Quiero cotizar una mudanza de 1 ambiente de Caballito a Flores")} className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-lg font-black text-white" style={{ background: "#22c55e" }}>
              <MessageCircle size={18} /> Pedir precio por WhatsApp
            </DemoAction>
            <p className="text-xs mt-3 text-center" style={{ color: th.muted }}>Respondemos en menos de 10 minutos</p>
          </div>
        </div>
      </section>
    );
  } else {
    hero = (
      <section className="px-6 overflow-hidden" style={{ background: th.bg }}>
        <div className="max-w-6xl mx-auto py-14 md:py-20 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <p className="text-sm font-bold uppercase tracking-widest mb-4" style={{ color: th.accent }}>{th.eyebrow}</p>
            <h1 className={`text-5xl md:text-6xl font-extrabold leading-[1.02] mb-5 ${hf}`}>{d.tagline}</h1>
            <p className="text-lg md:text-xl mb-8 max-w-lg" style={{ color: th.muted }}>{d.intro}</p>
            {ctaButtons()}
            <p className="mt-7 inline-flex items-center gap-2 text-sm" style={{ color: th.muted }}>
              <Star size={16} fill="#f59e0b" color="#f59e0b" /> <b style={{ color: th.text }}>{x.rating}</b> · {x.reviewCount} reseñas en Google
            </p>
          </div>
          <div className="relative">
            <div aria-hidden className={`absolute -inset-3 ${th.arch ? "rounded-t-full rounded-b-3xl" : r}`} style={{ background: th.accent, opacity: th.dark ? 0.25 : 0.15, transform: "rotate(-3deg)" }} />
            <div className={`relative aspect-[4/5] md:aspect-[5/6] overflow-hidden ${th.arch ? "rounded-t-full rounded-b-3xl" : r}`}>
              <Image src={img(0)} alt={alt(0)} fill priority sizes="(min-width:768px) 45vw, 100vw" className="object-cover" />
            </div>
          </div>
        </div>
      </section>
    );
  }

  // ── Sección especial de cada rubro ─────────────────────────
  const sp = th.special;
  let special: React.ReactNode;
  if (sp.kind === "team") {
    special = (
      <div className="grid sm:grid-cols-3 gap-4">
        {sp.items.map((it, i) => (
          <div key={it.title} className="relative aspect-[3/4] overflow-hidden">
            <Image src={img([4, 1, 3][i] ?? 1)} alt={`${it.title}, barbero`} fill sizes="(min-width:640px) 33vw, 100vw" className="object-cover grayscale" />
            <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, transparent 40%, rgba(0,0,0,0.9))" }} />
            <div className="absolute bottom-0 p-5">
              <p className="text-xs font-bold uppercase tracking-widest mb-1" style={{ color: th.accent }}>{it.tag}</p>
              <p className={`text-3xl font-bold ${hf}`}>{it.title}</p>
              <p className="text-sm text-neutral-300 mb-3">{it.text}</p>
              <DemoAction message={waMsg(`Quiero turno con ${it.title}`)} className="text-sm font-bold px-4 py-2" style={accentBtn}>
                Reservar con {it.title}
              </DemoAction>
            </div>
          </div>
        ))}
      </div>
    );
  } else if (sp.kind === "emergency") {
    special = (
      <div className="grid sm:grid-cols-2 gap-4">
        {sp.items.map((it) => (
          <DemoAction key={it.title} message={callMsg} className={`${card} text-left border-l-8`} style={{ ...surface, borderColor: th.accent }}>
            <p className={`text-xl font-black mb-1 ${hf}`}>{it.title}</p>
            <p style={{ color: th.muted }}>{it.text}</p>
            <p className="mt-3 text-sm font-bold inline-flex items-center gap-2"><Phone size={14} /> Llamar ahora</p>
          </DemoAction>
        ))}
      </div>
    );
  } else if (sp.kind === "checklist") {
    special = (
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {sp.items.map((it, i) => (
          <div key={it.title} className={card} style={surface}>
            <span className="w-10 h-10 rounded-full flex items-center justify-center font-black mb-3" style={accentBtn}>{i + 1}</span>
            <p className={`text-2xl font-black ${hf}`}>{it.title}</p>
            <p style={{ color: th.muted }}>{it.text}</p>
          </div>
        ))}
        <DemoAction message={waMsg("Quiero el recordatorio de vacunas para mi mascota")} className={`sm:col-span-2 lg:col-span-4 ${card} font-bold text-left inline-flex items-center gap-2`} style={accentBtn}>
          <MessageCircle size={18} /> Te recordamos cada vacuna por WhatsApp: anotá a tu mascota
        </DemoAction>
      </div>
    );
  } else if (sp.kind === "packs" || sp.kind === "packages") {
    special = (
      <div className="grid md:grid-cols-3 gap-4">
        {sp.items.map((it, i) => (
          <div
            key={it.title}
            className={`${card} flex flex-col ${i === 1 ? "md:-translate-y-3" : ""}`}
            style={i === 1 ? { background: th.accent, color: th.onAccent } : { ...surface, border: `1px solid ${th.dark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.06)"}` }}
          >
            <p className="text-xs font-bold uppercase tracking-widest mb-3 opacity-80">{it.tag}</p>
            <p className={`text-3xl font-bold mb-2 ${hf}`}>{it.title}</p>
            <p className="mb-6 opacity-80 flex-1">{it.text}</p>
            <DemoAction
              message={waMsg(`Quiero info del ${sp.kind === "packages" ? "paquete" : "pack"} ${it.title}`)}
              className="py-3 rounded-full font-bold"
              style={i === 1 ? { background: th.onAccent, color: th.accent } : accentBtn}
            >
              {sp.kind === "packages" ? "Consultar fecha" : "Lo quiero"}
            </DemoAction>
          </div>
        ))}
      </div>
    );
  } else if (sp.kind === "steps") {
    special = (
      <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px" style={{ background: th.dark ? "rgba(255,255,255,0.08)" : "#e5e5e5" }}>
        {sp.items.map((it, i) => (
          <li key={it.title} className="p-6" style={{ background: th.bg }}>
            <p className={`text-6xl font-bold mb-4 ${hf}`} style={{ color: th.accent }}>0{i + 1}</p>
            <p className={`text-xl font-bold mb-2 ${hf}`}>{it.title}</p>
            <p style={{ color: th.muted }}>{it.text}</p>
          </li>
        ))}
      </ol>
    );
  } else if (sp.kind === "quote-zones") {
    special = (
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
        {sp.items.map((it) => (
          <div key={it.title} className={`${card} flex items-center justify-between gap-2`} style={surface}>
            <span className="font-bold flex items-center gap-2"><MapPin size={16} style={{ color: th.accent }} /> {it.title}</span>
            <span className="text-xs font-bold px-2 py-1 rounded-full whitespace-nowrap" style={{ background: "#fff7ed", color: th.accent }}>{it.tag}</span>
          </div>
        ))}
      </div>
    );
  } else {
    special = (
      <div>
        <div className="flex flex-wrap gap-3 mb-6">
          {sp.items.map((it) => (
            <span key={it.title} className="px-5 py-3 rounded-full font-bold text-lg" style={{ ...surface, border: `2px solid ${th.accent}22` }}>
              {it.title}
            </span>
          ))}
        </div>
        <DemoAction message={waMsg("¿Atienden mi obra social?")} className="inline-flex items-center gap-2 font-bold underline underline-offset-4" style={{ color: th.accent }}>
          ¿No ves la tuya? Consultanos por WhatsApp
        </DemoAction>
      </div>
    );
  }

  return (
    <main className={th.font === "rounded" ? rounded.className : undefined} style={{ background: th.bg, color: th.text }}>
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
      <div
        className="px-6 sticky top-16 z-30 backdrop-blur"
        style={{ background: th.dark ? "rgba(10,10,14,0.92)" : "rgba(255,255,255,0.95)", borderBottom: `1px solid ${th.dark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.08)"}` }}
      >
        <div className="max-w-6xl mx-auto h-16 flex items-center justify-between gap-4">
          <span className={`flex items-center gap-2 font-extrabold text-lg min-w-0 ${hf}`}>
            <span className="shrink-0" style={{ color: th.accent }}><DemoIcon name={d.icon} size={22} /></span>
            <span className="truncate">{name}</span>
          </span>
          <nav className="hidden md:flex gap-6 text-sm font-semibold" style={{ color: th.muted }}>
            <a href="#servicios">Servicios</a>
            <a href="#opiniones">Opiniones</a>
            <a href="#preguntas">Preguntas</a>
            <a href="#ubicacion">Dónde estamos</a>
          </nav>
          <DemoAction message={waMsg(d.cta)} className={`hidden sm:inline-flex items-center gap-2 px-4 py-2 text-sm font-bold ${r === "rounded-none" ? "" : "rounded-full"}`} style={accentBtn}>
            <MessageCircle size={16} /> {d.cta}
          </DemoAction>
        </div>
      </div>

      {hero}

      {/* Números */}
      <section className="px-6" style={{ background: th.surface }}>
        <div className="max-w-6xl mx-auto py-8 grid grid-cols-3 gap-4 text-center">
          {x.stats.map((s) => (
            <div key={s.label}>
              <p className={`text-2xl md:text-4xl font-extrabold ${hf}`} style={{ color: th.accent }}>{s.n}</p>
              <p className="text-xs md:text-sm mt-1" style={{ color: th.muted }}>{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Sección especial del rubro */}
      <section className="px-6 py-16 md:py-20">
        <div className="max-w-6xl mx-auto">
          {heading(sp.eyebrow, sp.title)}
          {special}
        </div>
      </section>

      {/* Servicios */}
      <section id="servicios" className="px-6 py-16 md:py-20 scroll-mt-36" style={{ background: th.surface }}>
        <div className="max-w-6xl mx-auto grid lg:grid-cols-[1fr_1.4fr] gap-10">
          <div>
            {heading("Servicios", "Precios claros")}
            <p className="mb-6" style={{ color: th.muted }}>Tocá un servicio y consultalo directo por WhatsApp.</p>
            <ul className="space-y-2">
              {d.perks.map((p) => (
                <li key={p} className="flex items-center gap-2 font-semibold">
                  <Check size={18} style={{ color: th.accent }} className="shrink-0" /> {p}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <div className="divide-y" style={{ borderColor: th.dark ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.08)" }}>
              {d.services.map((s) => (
                <DemoAction
                  key={s.name}
                  message={waMsg(`Me interesa: ${s.name}`)}
                  className="w-full flex items-center justify-between gap-4 py-5 text-left group"
                  style={{ borderColor: th.dark ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.08)" }}
                >
                  <span>
                    <span className={`block text-lg font-bold ${hf}`}>{s.name}</span>
                    <span className="block text-sm" style={{ color: th.muted }}>Consultar por WhatsApp →</span>
                  </span>
                  <span className="font-extrabold whitespace-nowrap text-lg" style={{ color: th.accent }}>{s.price}</span>
                </DemoAction>
              ))}
            </div>
            <p className="text-sm mt-4" style={{ color: th.muted }}>{t("samplePrices")}</p>
          </div>
        </div>
      </section>

      {/* Galería */}
      <section className="px-6 py-16 md:py-20">
        <div className="max-w-6xl mx-auto">
          {heading("Galería", "Nuestros trabajos")}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {x.gallery.map((g, i) => (
              <figure key={g} className={`relative aspect-[4/5] overflow-hidden ${r}`}>
                <Image src={img(i + 1)} alt={g} fill sizes="(min-width:768px) 25vw, 50vw" className="object-cover transition-transform duration-500 hover:scale-105" />
                <figcaption className="absolute inset-x-0 bottom-0 p-3 text-sm font-bold text-white" style={{ background: "linear-gradient(180deg, transparent, rgba(0,0,0,0.75))" }}>
                  {g}
                </figcaption>
              </figure>
            ))}
          </div>
          <p className="text-sm mt-4" style={{ color: th.muted }}>{t("galleryNote")}</p>
        </div>
      </section>

      {/* Así te escriben */}
      <section className="px-6 py-16 md:py-20" style={{ background: th.surface }}>
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
          <div>
            {heading("Por WhatsApp", "Reservá en 10 segundos")}
            <p className="text-lg mb-6" style={{ color: th.muted }}>Sin llamar ni esperar: escribís, te respondemos y listo.</p>
            <DemoAction message={waMsg(d.cta)} className={`inline-flex items-center gap-2 px-6 py-3.5 font-bold ${r === "rounded-none" ? "" : "rounded-full"}`} style={{ background: "#22c55e", color: "#fff" }}>
              <MessageCircle size={18} /> Escribinos ahora
            </DemoAction>
          </div>
          <div className="w-full max-w-sm justify-self-center rounded-[1.75rem] overflow-hidden shadow-2xl" style={{ background: "#e5ddd5" }}>
            <div className="flex items-center gap-3 px-4 py-3 text-white" style={{ background: "#075e54" }}>
              <span className="relative w-9 h-9 rounded-full overflow-hidden shrink-0">
                <Image src={img(0)} alt="" fill sizes="36px" className="object-cover" />
              </span>
              <span className="min-w-0">
                <span className="block font-semibold text-sm truncate">{name}</span>
                <span className="block text-xs opacity-80">en línea</span>
              </span>
            </div>
            <div className="p-4 space-y-2 text-[0.92rem]" style={{ color: "#111" }}>
              {x.chat.map((m, i) => (
                <p key={i} className={`max-w-[85%] px-3 py-2 rounded-xl shadow-sm ${m.from === "c" ? "mr-auto bg-white" : "ml-auto"}`} style={m.from === "n" ? { background: "#dcf8c6" } : undefined}>
                  {m.text}
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Opiniones */}
      <section id="opiniones" className="px-6 py-16 md:py-20 scroll-mt-36">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-wrap items-end justify-between gap-6 mb-8">
            {heading("Opiniones", "Lo que dicen nuestros clientes")}
            <div className="flex items-center gap-3 mb-8">
              <p className={`text-5xl font-extrabold leading-none ${hf}`}>{x.rating}</p>
              <div>
                <p className="flex gap-0.5" style={{ color: "#f59e0b" }} aria-label="5 estrellas">
                  {[0, 1, 2, 3, 4].map((i) => <Star key={i} size={18} fill="currentColor" />)}
                </p>
                <p className="text-sm" style={{ color: th.muted }}>{x.reviewCount} reseñas en Google</p>
              </div>
            </div>
          </div>
          <div className="grid md:grid-cols-3 gap-4">
            {x.reviews.map((rv) => (
              <figure key={rv.name} className={card} style={surface}>
                <p className="flex gap-0.5 mb-3" style={{ color: "#f59e0b" }} aria-hidden>
                  {[0, 1, 2, 3, 4].map((i) => <Star key={i} size={14} fill="currentColor" />)}
                </p>
                <blockquote className="mb-4">“{rv.text}”</blockquote>
                <figcaption className="flex items-center gap-3">
                  <span className="w-9 h-9 rounded-full flex items-center justify-center font-bold" style={accentBtn}>{rv.name.charAt(0)}</span>
                  <span>
                    <span className="block font-semibold text-sm">{rv.name}</span>
                    <span className="block text-xs" style={{ color: th.muted }}>{rv.when}</span>
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
          <p className="text-sm mt-4" style={{ color: th.muted }}>{t("reviewsNote")}</p>
        </div>
      </section>

      {/* Preguntas frecuentes */}
      <section id="preguntas" className="px-6 py-16 md:py-20 scroll-mt-36" style={{ background: th.surface }}>
        <div className="max-w-3xl mx-auto">
          {heading("Dudas", "Preguntas frecuentes")}
          <div className="space-y-3">
            {x.faqs.map((f) => (
              <details key={f.q} className={`group ${card}`} style={{ background: th.bg }}>
                <summary className="cursor-pointer font-bold list-none flex justify-between gap-4">
                  {f.q}
                  <span className="text-xl leading-none transition-transform group-open:rotate-45" style={{ color: th.accent }} aria-hidden>+</span>
                </summary>
                <p className="mt-3" style={{ color: th.muted }}>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Ubicación */}
      <section id="ubicacion" className="px-6 py-16 md:py-20 scroll-mt-36">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8 items-center">
          <div>
            {heading("Visitanos", "Dónde estamos")}
            <p className="flex gap-2 mb-3"><MapPin size={20} style={{ color: th.accent }} className="shrink-0" /> {d.area}</p>
            {d.hours.map((h) => (
              <p key={h} className="flex gap-2 mb-2"><Clock size={20} style={{ color: th.accent }} className="shrink-0" /> {h}</p>
            ))}
            <p className="flex gap-2 mb-2"><Phone size={20} style={{ color: th.accent }} className="shrink-0" /> {th.phone}</p>
            <DemoAction message={t("actionMap")} className={`mt-4 inline-flex items-center gap-2 px-5 py-3 font-bold ${r === "rounded-none" ? "" : "rounded-full"}`} style={accentBtn}>
              <MapPin size={18} /> Cómo llegar
            </DemoAction>
          </div>
          <iframe
            title={`Mapa de ejemplo: ${x.city}`}
            src={`https://maps.google.com/maps?q=${encodeURIComponent(x.city)}&z=13&output=embed`}
            className={`w-full h-64 md:h-80 border-0 ${r}`}
            style={th.dark ? { filter: "invert(0.9) hue-rotate(180deg)" } : undefined}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>

      {/* Pie del sitio de ejemplo */}
      <footer className="px-6 py-8 text-sm" style={{ background: th.surface, color: th.muted }}>
        <div className="max-w-6xl mx-auto flex flex-wrap justify-between gap-3">
          <span className={`font-bold ${hf}`} style={{ color: th.text }}>{name}</span>
          <span>{th.phone} · {d.hours[0]}</span>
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
          <p className="text-xs text-neutral-500 mt-8">Fotos: Unsplash</p>
        </div>
      </section>

      {/* Barra fija en celular, como en una web real */}
      <div className="sm:hidden fixed bottom-0 inset-x-0 z-40 grid grid-cols-2 gap-2 p-3 shadow-[0_-4px_16px_rgba(0,0,0,0.12)]" style={{ background: th.dark ? "#0a0a0a" : "#fff" }}>
        <DemoAction message={callMsg} className="inline-flex items-center justify-center gap-2 py-3 rounded-xl font-bold border-2" style={{ borderColor: th.accent, color: th.dark ? th.accent : th.text }}>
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
