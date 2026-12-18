import type { Metadata } from "next";
import type { CSSProperties, ReactNode } from "react";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Nunito, Oswald, Playfair_Display } from "next/font/google";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ArrowLeft, ArrowRight, Check, Clock, MapPin, MessageCircle, Phone, Siren, Star } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { alternatesFor } from "@/i18n/metadata";
import { demos, getDemo, whatsappLink } from "@/lib/negocios";
import type { Locale } from "@/lib/projects";
import DemoIcon from "@/components/DemoIcon";
import DemoReveal from "@/components/DemoReveal";
import { DemoAction, DemoToast } from "@/components/DemoAction";
import { demoExtras } from "@/lib/demoExtras";
import { demoThemes, type DemoTheme } from "@/lib/demoThemes";
import { demoLayouts, type SectionKey } from "@/lib/demoLayouts";
import { getMuestra } from "@/lib/muestras";

// Tipografías de las demos: cada rubro usa la que mejor le queda.
const serif = Playfair_Display({ subsets: ["latin"], weight: ["600", "700", "800"], style: ["normal", "italic"] });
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
const BLOB = "58% 42% 38% 62% / 52% 38% 62% 48%";

function headingFont(th: DemoTheme) {
  if (th.font === "serif") return serif.className;
  if (th.font === "condensed") return condensed.className;
  if (th.font === "rounded") return rounded.className;
  return "";
}

/**
 * Sitio de ejemplo para un rubro. Cada rubro tiene su propio estilo
 * (demoThemes), su propia estructura (demoLayouts) y su contenido
 * (demoExtras). Una barra superior aclara que es una demo y lleva al pedido.
 */
export default async function DemoPage({
  params,
  searchParams,
}: {
  params: Promise<Params>;
  searchParams: Promise<{ n?: string | string[]; c?: string }>;
}) {
  const { locale: raw, rubro } = await params;
  setRequestLocale(raw);
  const locale = raw as Locale;
  const base = getDemo(rubro);
  if (!base) notFound();
  const t = await getTranslations({ locale, namespace: "demo" });
  // ?n=Nombre del comercio: muestra la demo con el nombre del prospecto.
  // c: muestra armada para un comercio puntual (ver lib/muestras.ts).
  const { n, c } = await searchParams;
  const m = c ? getMuestra(c) : undefined;
  if (c && m?.rubro !== rubro) notFound();
  const d = m ? { ...base, ...m.demo } : base;
  const custom = m ? m.demo.name : typeof n === "string" ? n.trim().slice(0, 40) : "";
  const name = custom || d.name;
  const x = { ...demoExtras[d.slug], ...m?.extras };
  const th = { ...demoThemes[d.slug], ...m?.theme };
  const lay = { ...demoLayouts[d.slug], ...m?.layout };
  const order = whatsappLink(
    custom ? t("waTextFor", { name: custom }) : t("waText", { rubro: d.label[locale].toLowerCase() })
  );

  // Lo que haría un botón en la web real del cliente.
  const waMsg = (text: string) => t("actionWa", { text: `Hola! ${text}` });
  const callMsg = t("actionCall");

  const r = radiusClass[th.radius];
  const pill = th.radius === "none" ? "" : "rounded-full";
  const big = th.radius === "none" ? "" : "rounded-[2rem]";
  const hf = `${headingFont(th)} ${th.upper ? "uppercase tracking-tight" : "tracking-tight"}`;
  const img = (i: number) => `/demos/${d.slug}/${i}.jpg`;
  const accentBtn: CSSProperties = { background: th.accent, color: th.onAccent };
  const line = th.dark ? "rgba(255,255,255,0.09)" : "rgba(0,0,0,0.07)";
  const surface: CSSProperties = { background: th.surface, border: `1px solid ${line}` };
  const card = `${r} p-5 md:p-6`;
  const lift = "transition-all duration-300 hover:-translate-y-1 hover:shadow-xl";
  const alt0 = `${d.label.es}: ${name}`;
  const sp = th.special;

  // Textura suave de fondo (puntos o cuadrícula) según el rubro.
  const dotColor = th.dark ? "rgba(255,255,255,0.07)" : "rgba(0,0,0,0.07)";
  const texture: CSSProperties =
    lay.texture === "dots"
      ? { backgroundImage: `radial-gradient(${dotColor} 1.2px, transparent 1.2px)`, backgroundSize: "22px 22px" }
      : lay.texture === "grid"
        ? {
            backgroundImage: `linear-gradient(${dotColor} 1px, transparent 1px), linear-gradient(90deg, ${dotColor} 1px, transparent 1px)`,
            backgroundSize: "44px 44px",
          }
        : {};
  const plainBg: CSSProperties = { background: th.bg, ...texture };
  const altBg: CSSProperties = { background: th.surface };

  const heading = (eyebrow: string, title: ReactNode, center = lay.centerHeads) => (
    <div className={`mb-10 max-w-2xl ${center ? "text-center mx-auto" : ""}`}>
      <p className={`flex items-center gap-3 text-xs font-bold uppercase tracking-[0.22em] mb-3 ${center ? "justify-center" : ""}`} style={{ color: th.accent }}>
        <span className="h-px w-8" style={{ background: th.accent }} aria-hidden />
        {eyebrow}
        {center && <span className="h-px w-8" style={{ background: th.accent }} aria-hidden />}
      </p>
      <h2 className={`text-[2rem] leading-[1.05] md:text-5xl font-extrabold ${hf}`}>{title}</h2>
    </div>
  );

  const stars = (size: number) => (
    <span className="inline-flex gap-0.5" style={{ color: "#f5b301" }} aria-hidden>
      {[0, 1, 2, 3, 4].map((i) => (
        <Star key={i} size={size} fill="currentColor" />
      ))}
    </span>
  );

  // Tarjeta flotante de reseñas, para los encabezados con foto.
  const ratingCard = (
    <div className="inline-flex items-center gap-3 px-4 py-3 rounded-2xl shadow-2xl backdrop-blur-md" style={{ background: "rgba(255,255,255,0.94)", color: "#111" }}>
      <span className="flex -space-x-2" aria-hidden>
        {x.reviews.map((rv) => (
          <span key={rv.name} className="w-8 h-8 rounded-full border-2 border-white flex items-center justify-center text-xs font-bold" style={accentBtn}>
            {rv.name.charAt(0)}
          </span>
        ))}
      </span>
      <span className="leading-tight text-left">
        <span className="flex items-center gap-1.5 font-extrabold">
          {x.rating} {stars(12)}
        </span>
        <span className="block text-xs text-neutral-500">{x.reviewCount} reseñas en Google</span>
      </span>
    </div>
  );

  const openBadge = (
    <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-bold shadow-lg backdrop-blur-md" style={{ background: "rgba(255,255,255,0.94)", color: "#111" }}>
      <span className="relative flex w-2 h-2">
        <span className="absolute inline-flex w-full h-full rounded-full bg-green-500 opacity-75 animate-ping" />
        <span className="relative inline-flex w-2 h-2 rounded-full bg-green-500" />
      </span>
      Abierto ahora
    </span>
  );

  const ctaButtons = (light?: boolean, center = th.center) => (
    <div className={`flex flex-wrap gap-3 ${center ? "justify-center" : ""}`}>
      <DemoAction
        message={waMsg(d.cta)}
        className={`group inline-flex items-center gap-2 px-7 py-4 font-bold shadow-lg transition-transform hover:scale-[1.03] ${pill}`}
        style={accentBtn}
      >
        <MessageCircle size={18} /> {d.cta}
        <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
      </DemoAction>
      <DemoAction
        message={callMsg}
        className={`inline-flex items-center gap-2 px-7 py-4 font-bold border backdrop-blur-sm ${pill}`}
        style={{
          borderColor: light ? "rgba(255,255,255,0.5)" : line,
          color: light ? "#fff" : th.text,
          background: light ? "rgba(255,255,255,0.08)" : th.surface,
        }}
      >
        <Phone size={18} /> {th.phone}
      </DemoAction>
    </div>
  );

  const eyebrowLine = (center?: boolean) => (
    <p className={`flex items-center gap-3 text-xs md:text-sm font-bold uppercase tracking-[0.25em] mb-6 ${center ? "justify-center" : ""}`} style={{ color: th.accent }}>
      <span className="h-px w-10" style={{ background: th.accent }} aria-hidden />
      {th.eyebrow}
      {center && <span className="h-px w-10" style={{ background: th.accent }} aria-hidden />}
    </p>
  );

  const perksRow = (center?: boolean) => (
    <ul className={`mt-9 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold ${center ? "justify-center" : ""}`} style={{ color: th.muted }}>
      {d.perks.map((p) => (
        <li key={p} className="inline-flex items-center gap-1.5">
          <Check size={15} style={{ color: th.accent }} /> {p}
        </li>
      ))}
    </ul>
  );

  // ── Encabezados ────────────────────────────────────────────
  let hero: ReactNode;
  if (lay.hero === "image-full") {
    hero = (
      <section className="relative min-h-[82vh] flex items-end md:items-center px-6 overflow-hidden" style={{ color: "#fff" }}>
        <Image src={img(0)} alt={alt0} fill priority sizes="100vw" className="object-cover scale-105" />
        <div
          aria-hidden
          className="absolute inset-0"
          style={{
            background: th.center
              ? `radial-gradient(ellipse at center, rgba(0,0,0,0.45), ${th.bg}f2 85%)`
              : `linear-gradient(180deg, rgba(0,0,0,0.2) 0%, ${th.bg} 100%), linear-gradient(90deg, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0) 70%)`,
          }}
        />
        <div className={`relative max-w-6xl mx-auto w-full pt-24 pb-16 md:py-24 ${th.center ? "text-center" : ""}`}>
          {eyebrowLine(th.center)}
          <h1 className={`text-[2.8rem] sm:text-6xl md:text-8xl font-extrabold leading-[0.95] mb-6 max-w-4xl ${th.center ? "mx-auto" : ""} ${hf}`}>
            {d.tagline}
          </h1>
          <p className={`text-lg md:text-xl text-white/85 mb-10 max-w-xl ${th.center ? "mx-auto" : ""}`}>{d.intro}</p>
          {ctaButtons(true)}
          <div className={`mt-10 flex flex-wrap items-center gap-3 ${th.center ? "justify-center" : ""}`}>
            {ratingCard}
            {openBadge}
          </div>
        </div>
      </section>
    );
  } else if (lay.hero === "emergency" && th.urgent) {
    const u = th.urgent;
    hero = (
      <section className="relative px-6 overflow-hidden" style={{ background: "#0a0a0a", color: "#fff" }}>
        <Image src={img(0)} alt={alt0} fill priority sizes="100vw" className="object-cover opacity-30" />
        <div aria-hidden className="absolute inset-0" style={{ background: "linear-gradient(90deg, #0a0a0a 25%, rgba(10,10,10,0.4))" }} />
        <div className="relative max-w-6xl mx-auto py-16 md:py-28">
          <p className="inline-flex items-center gap-2 px-3 py-1.5 text-sm font-black uppercase mb-7 rounded-md" style={accentBtn}>
            <Siren size={16} /> {th.eyebrow}
          </p>
          <h1 className={`text-[3rem] sm:text-6xl md:text-8xl font-black leading-[0.92] mb-6 max-w-4xl ${hf}`}>
            {u.title[0]} <span style={{ color: th.accent }}>{u.title[1]}</span>
          </h1>
          <p className="text-lg md:text-xl text-neutral-300 mb-9 max-w-xl">{d.intro}</p>
          <DemoAction
            message={callMsg}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-9 py-5 text-2xl md:text-3xl font-black rounded-2xl transition-transform hover:scale-[1.02]"
            style={{ ...accentBtn, boxShadow: `0 0 60px -12px ${th.accent}` }}
          >
            <Phone size={28} /> {th.phone}
          </DemoAction>
          <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm text-neutral-300">
            <span className="inline-flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" /> {u.status}
            </span>
            <DemoAction message={waMsg(u.wa)} className="underline underline-offset-4 hover:text-white">
              o escribinos por WhatsApp
            </DemoAction>
          </div>
          <div className="mt-10 flex">{ratingCard}</div>
        </div>
      </section>
    );
  } else if (lay.hero === "quote" && th.quote) {
    const q = th.quote;
    hero = (
      <section className="relative px-6 overflow-hidden" style={{ color: "#fff" }}>
        <Image src={img(0)} alt={alt0} fill priority sizes="100vw" className="object-cover" />
        <div aria-hidden className="absolute inset-0" style={{ background: `linear-gradient(100deg, ${th.accent} 30%, ${th.accent}cc 55%, ${th.accent}33)` }} />
        <div className="relative max-w-6xl mx-auto py-14 md:py-24 grid md:grid-cols-[1.1fr_1fr] gap-10 items-center">
          <div>
            <p className="text-xs md:text-sm font-bold uppercase tracking-[0.3em] mb-5 text-white/85">{th.eyebrow}</p>
            <h1 className={`text-[2.8rem] sm:text-6xl md:text-7xl font-black leading-[0.95] mb-6 ${hf}`}>{d.tagline}</h1>
            <p className="text-lg md:text-xl text-white/90 mb-8 max-w-lg">{d.intro}</p>
            <div className="flex flex-wrap items-center gap-3">
              {ratingCard}
              {openBadge}
            </div>
          </div>
          {/* Cotizador de muestra */}
          <div className="rounded-3xl p-6 md:p-7 shadow-2xl" style={{ background: "#fff", color: th.text }}>
            <p className={`text-2xl font-black mb-1 ${hf}`}>{q.title}</p>
            <p className="text-sm mb-5" style={{ color: th.muted }}>{q.sub}</p>
            <p className="text-sm font-bold mb-2">{q.question}</p>
            <div className="grid grid-cols-2 gap-2 mb-4">
              {q.options.map((o, i) => (
                <DemoAction
                  key={o}
                  message={waMsg(`${q.question} ${o}`)}
                  className="px-3 py-3 rounded-xl text-sm font-semibold border-2 text-left"
                  style={i === q.selected ? { borderColor: th.accent, background: `${th.accent}14`, color: th.text } : { borderColor: "#e7e5e4" }}
                >
                  {i === q.selected && <Check size={14} className="inline mr-1" style={{ color: th.accent }} />}
                  {o}
                </DemoAction>
              ))}
            </div>
            <div className="grid grid-cols-2 gap-2 mb-5 text-sm">
              {q.fields.map((f) => (
                <p key={f} className="px-3 py-3 rounded-xl" style={{ background: "#f5f5f4", color: th.muted }}>
                  {f}
                </p>
              ))}
            </div>
            <DemoAction
              message={waMsg(q.wa)}
              className="w-full inline-flex items-center justify-center gap-2 py-4 rounded-xl font-black text-white transition-transform hover:scale-[1.02]"
              style={{ background: "#22c55e" }}
            >
              <MessageCircle size={18} /> {q.cta}
            </DemoAction>
            <p className="text-xs mt-3 text-center" style={{ color: th.muted }}>{q.note}</p>
          </div>
        </div>
      </section>
    );
  } else if (lay.hero === "collage") {
    hero = (
      <section className="relative px-6 overflow-hidden" style={plainBg}>
        <div className="relative max-w-6xl mx-auto py-14 md:py-24 grid md:grid-cols-2 gap-14 items-center">
          <div>
            {eyebrowLine()}
            <h1 className={`text-[2.8rem] sm:text-6xl md:text-7xl font-extrabold leading-[0.98] mb-6 ${hf}`}>{d.tagline}</h1>
            <p className="text-lg md:text-xl mb-9 max-w-lg" style={{ color: th.muted }}>{d.intro}</p>
            {ctaButtons()}
            {perksRow()}
          </div>
          <div className="relative h-[26rem] md:h-[36rem]">
            <div aria-hidden className="absolute right-4 top-1/3 w-56 h-56 rounded-full" style={{ background: th.accent, opacity: 0.18 }} />
            <div className={`absolute left-0 top-0 w-[62%] h-[76%] overflow-hidden shadow-2xl ${big}`}>
              <Image src={img(0)} alt={alt0} fill priority sizes="(min-width:768px) 30vw, 60vw" className="object-cover" />
            </div>
            <div className={`absolute right-0 top-[6%] w-[34%] h-[38%] overflow-hidden shadow-xl ${big}`}>
              <Image src={img(1)} alt="" fill sizes="20vw" className="object-cover" />
            </div>
            <div className={`absolute right-[4%] bottom-0 w-[48%] h-[46%] overflow-hidden shadow-2xl ${big}`} style={{ border: `6px solid ${th.bg}` }}>
              <Image src={img(2)} alt="" fill sizes="25vw" className="object-cover" />
            </div>
            <div className="absolute left-2 bottom-4 demo-float">{ratingCard}</div>
          </div>
        </div>
      </section>
    );
  } else if (lay.hero === "editorial") {
    hero = (
      <section className="px-6 overflow-hidden" style={plainBg}>
        <div className="max-w-6xl mx-auto pt-10 md:pt-16">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6 text-xs md:text-sm font-bold uppercase tracking-[0.25em]" style={{ color: th.accent }}>
            <span>{th.eyebrow}</span>
            {openBadge}
          </div>
          <h1 className={`text-[15vw] md:text-[8.5rem] font-extrabold leading-[0.86] ${hf}`}>{d.tagline}</h1>
        </div>
        <div className={`relative max-w-6xl mx-auto mt-8 md:mt-10 aspect-[4/3] md:aspect-[21/9] overflow-hidden ${r}`}>
          <Image src={img(0)} alt={alt0} fill priority sizes="100vw" className="object-cover" />
          <div className="absolute left-4 bottom-4">{ratingCard}</div>
        </div>
        <div className="max-w-6xl mx-auto grid md:grid-cols-[1.2fr_1fr] gap-8 py-10 md:py-14 items-center" style={{ borderBottom: `1px solid ${line}` }}>
          <p className={`text-xl md:text-3xl leading-snug ${th.font === "serif" ? `${serif.className} italic` : ""}`} style={{ color: th.muted }}>
            {d.intro}
          </p>
          <div className="md:justify-self-end">{ctaButtons(false, false)}</div>
        </div>
      </section>
    );
  } else if (lay.hero === "centered-card") {
    hero = (
      <section className="relative min-h-[84vh] flex items-center justify-center px-5 py-16 overflow-hidden">
        <Image src={img(0)} alt={alt0} fill priority sizes="100vw" className="object-cover" />
        <div aria-hidden className="absolute inset-0" style={{ background: `linear-gradient(180deg, ${th.accent}33, rgba(0,0,0,0.45))` }} />
        <div className="relative w-full max-w-2xl text-center rounded-[2rem] p-7 md:p-12 shadow-2xl backdrop-blur" style={{ background: `${th.surface}f2`, color: th.text }}>
          <span className="inline-flex mb-5">{openBadge}</span>
          {eyebrowLine(true)}
          <h1 className={`text-[2.5rem] sm:text-5xl md:text-6xl font-extrabold leading-[1] mb-5 ${hf}`}>{d.tagline}</h1>
          <p className="text-lg mb-8" style={{ color: th.muted }}>{d.intro}</p>
          {ctaButtons(false, true)}
          <div className="mt-8 pt-6 grid grid-cols-3 gap-2" style={{ borderTop: `1px solid ${line}` }}>
            {x.stats.map((s) => (
              <div key={s.label}>
                <p className={`text-xl md:text-2xl font-extrabold ${hf}`} style={{ color: th.accent }}>{s.n}</p>
                <p className="text-xs" style={{ color: th.muted }}>{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  } else if (lay.hero === "minimal") {
    hero = (
      <section className="px-6 pb-16" style={plainBg}>
        <div className="max-w-4xl mx-auto text-center pt-14 md:pt-24">
          <span className="inline-flex mb-6">{openBadge}</span>
          {eyebrowLine(true)}
          <h1 className={`text-[2.8rem] sm:text-6xl md:text-[5.5rem] font-extrabold leading-[0.98] mb-6 ${hf}`}>{d.tagline}</h1>
          <p className="text-lg md:text-xl mb-9 max-w-2xl mx-auto" style={{ color: th.muted }}>{d.intro}</p>
          {ctaButtons(false, true)}
          {perksRow(true)}
        </div>
        <div className="relative max-w-6xl mx-auto mt-14">
          <div className={`relative aspect-[4/3] md:aspect-[21/8] overflow-hidden shadow-2xl ${big}`}>
            <Image src={img(0)} alt={alt0} fill priority sizes="100vw" className="object-cover" />
          </div>
          <div className="absolute -bottom-7 left-1/2 -translate-x-1/2 whitespace-nowrap">{ratingCard}</div>
        </div>
      </section>
    );
  } else if (lay.shape === "slant") {
    hero = (
      <section className="relative overflow-hidden" style={plainBg}>
        <div className="hidden md:block absolute inset-y-0 right-0 w-[52%]" style={{ clipPath: "polygon(16% 0, 100% 0, 100% 100%, 0 100%)" }}>
          <Image src={img(0)} alt={alt0} fill priority sizes="52vw" className="object-cover" />
          <div aria-hidden className="absolute inset-0" style={{ background: `linear-gradient(90deg, ${th.bg}99, transparent 40%)` }} />
        </div>
        <div className="relative max-w-6xl mx-auto px-6 py-14 md:py-28">
          <div className="md:w-1/2">
            {eyebrowLine()}
            <h1 className={`text-[2.8rem] sm:text-6xl md:text-7xl font-extrabold leading-[0.95] mb-6 ${hf}`}>{d.tagline}</h1>
            <p className="text-lg md:text-xl mb-9 max-w-lg" style={{ color: th.muted }}>{d.intro}</p>
            {ctaButtons()}
            <div className="mt-9">{ratingCard}</div>
          </div>
        </div>
        <div className="md:hidden relative aspect-[4/3] mx-6 mb-12 overflow-hidden" style={{ clipPath: "polygon(0 8%, 100% 0, 100% 100%, 0 100%)" }}>
          <Image src={img(0)} alt={alt0} fill priority sizes="100vw" className="object-cover" />
        </div>
      </section>
    );
  } else {
    const shapeClass = lay.shape === "arch" ? "rounded-t-full rounded-b-3xl" : lay.shape === "blob" ? "" : r;
    const shapeStyle: CSSProperties = lay.shape === "blob" ? { borderRadius: BLOB } : {};
    hero = (
      <section className="relative px-6 overflow-hidden" style={plainBg}>
        <div aria-hidden className="absolute -top-40 -right-40 w-[36rem] h-[36rem] rounded-full blur-3xl" style={{ background: th.accent, opacity: th.dark ? 0.18 : 0.12 }} />
        <div className="relative max-w-6xl mx-auto py-14 md:py-24 grid md:grid-cols-[1.05fr_1fr] gap-14 items-center">
          <div>
            {eyebrowLine()}
            <h1 className={`text-[2.8rem] sm:text-6xl md:text-7xl font-extrabold leading-[0.98] mb-6 ${hf}`}>{d.tagline}</h1>
            <p className="text-lg md:text-xl mb-9 max-w-lg" style={{ color: th.muted }}>{d.intro}</p>
            {ctaButtons()}
            {perksRow()}
          </div>
          <div className="relative max-w-md w-full mx-auto md:max-w-none">
            <div aria-hidden className={`absolute -inset-4 ${shapeClass}`} style={{ ...shapeStyle, border: `1.5px solid ${th.accent}`, opacity: 0.5, transform: "rotate(-4deg)" }} />
            <div className={`relative aspect-[4/5] overflow-hidden shadow-2xl ${shapeClass}`} style={shapeStyle}>
              <Image src={img(0)} alt={alt0} fill priority sizes="(min-width:768px) 45vw, 100vw" className="object-cover" />
            </div>
            <div className="absolute -bottom-6 -left-2 md:-left-10 demo-float">{ratingCard}</div>
            <div className="absolute top-5 right-3 md:-right-4">{openBadge}</div>
          </div>
        </div>
      </section>
    );
  }

  // ── Sección especial de cada rubro ─────────────────────────
  let special: ReactNode;
  if (sp.kind === "team") {
    special = (
      <div className="grid sm:grid-cols-3 gap-4">
        {sp.items.map((it, i) => (
          <div key={it.title} className={`group relative aspect-[3/4] overflow-hidden ${r}`}>
            <Image
              src={img(it.img ?? i + 1)}
              alt={it.title}
              fill
              sizes="(min-width:640px) 33vw, 100vw"
              className={`object-cover transition-all duration-700 group-hover:scale-105 ${sp.gray ? "grayscale group-hover:grayscale-0" : ""}`}
            />
            <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, transparent 35%, rgba(0,0,0,0.92))" }} />
            <div className="absolute bottom-0 p-6 text-white">
              <p className="text-xs font-bold uppercase tracking-[0.2em] mb-1" style={{ color: th.accent }}>{it.tag}</p>
              <p className={`text-4xl font-bold ${hf}`}>{it.title}</p>
              <p className="text-sm text-neutral-300 mb-4">{it.text}</p>
              <DemoAction message={waMsg(`Quiero turno con ${it.title}`)} className={`text-sm font-bold px-5 py-2.5 ${pill}`} style={accentBtn}>
                {sp.cta ?? "Reservar con"} {it.title}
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
          <DemoAction
            key={it.title}
            message={callMsg}
            className={`${card} ${lift} group text-left border-l-[6px]`}
            style={{ ...surface, borderLeftColor: th.accent }}
          >
            <p className={`text-2xl font-black mb-1 ${hf}`}>{it.title}</p>
            <p style={{ color: th.muted }}>{it.text}</p>
            <p className="mt-4 text-sm font-bold inline-flex items-center gap-2">
              <Phone size={14} /> Llamar ahora <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
            </p>
          </DemoAction>
        ))}
      </div>
    );
  } else if (sp.kind === "checklist") {
    special = (
      <div className="relative">
        <div aria-hidden className="hidden lg:block absolute top-6 left-[12%] right-[12%] h-0.5" style={{ background: `${th.accent}55` }} />
        <div className="relative grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {sp.items.map((it, i) => (
            <div key={it.title} className={`${card} ${lift} text-center`} style={surface}>
              <span className="mx-auto w-12 h-12 rounded-full flex items-center justify-center font-black mb-4 shadow-lg" style={accentBtn}>{i + 1}</span>
              <p className={`text-2xl font-black ${hf}`}>{it.title}</p>
              <p style={{ color: th.muted }}>{it.text}</p>
            </div>
          ))}
        </div>
        <DemoAction
          message={waMsg("Quiero el recordatorio de vacunas para mi mascota")}
          className={`mt-4 w-full ${card} font-bold inline-flex items-center justify-center gap-2`}
          style={accentBtn}
        >
          <MessageCircle size={18} /> Te recordamos cada vacuna por WhatsApp: anotá a tu mascota
        </DemoAction>
      </div>
    );
  } else if (sp.kind === "packs" || sp.kind === "packages") {
    special = (
      <div className="grid md:grid-cols-3 gap-4 md:items-center">
        {sp.items.map((it, i) => {
          const hot = i === 1;
          return (
            <div key={it.title} className={`${r} p-7 flex flex-col ${lift} ${hot ? "md:py-10 shadow-2xl" : ""}`} style={hot ? { background: th.accent, color: th.onAccent } : surface}>
              <p className="text-xs font-bold uppercase tracking-[0.2em] mb-4 opacity-80">{it.tag}</p>
              <p className={`text-3xl md:text-4xl font-bold mb-3 ${hf}`}>{it.title}</p>
              <p className="mb-8 opacity-80 flex-1">{it.text}</p>
              <DemoAction message={waMsg(`Me interesa: ${it.title}`)} className={`py-3.5 font-bold ${pill}`} style={hot ? { background: th.onAccent, color: th.accent } : accentBtn}>
                {sp.cta ?? (sp.kind === "packages" ? "Consultar fecha" : "Lo quiero")}
              </DemoAction>
            </div>
          );
        })}
      </div>
    );
  } else if (sp.kind === "steps") {
    special = (
      <ol className={`grid sm:grid-cols-2 lg:grid-cols-4 gap-px overflow-hidden ${r}`} style={{ background: line, border: `1px solid ${line}` }}>
        {sp.items.map((it, i) => (
          <li key={it.title} className="p-7" style={{ background: th.surface }}>
            <p className={`text-6xl font-bold mb-5 ${hf}`} style={{ color: th.accent }}>0{i + 1}</p>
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
          <div key={it.title} className={`${card} flex flex-wrap items-center justify-between gap-2`} style={surface}>
            <span className="font-bold flex items-center gap-2">
              <MapPin size={16} style={{ color: th.accent }} /> {it.title}
            </span>
            <span className="text-xs font-bold px-2.5 py-1 rounded-full whitespace-nowrap" style={{ background: `${th.accent}1a`, color: th.accent }}>
              {it.tag}
            </span>
          </div>
        ))}
      </div>
    );
  } else if (sp.kind === "schedule") {
    special = (
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {sp.items.map((day) => (
          <div key={day.title} className={card} style={surface}>
            <p className={`text-2xl font-bold mb-4 ${hf}`} style={{ color: th.accent }}>{day.title}</p>
            <ul className="space-y-1.5">
              {(day.text ?? "").split(" · ").map((c) => {
                const [time, ...rest] = c.split(" ");
                const cls = rest.join(" ");
                return (
                  <li key={c}>
                    <DemoAction
                      message={waMsg(`Quiero reservar ${cls} del ${day.title.toLowerCase()} a las ${time}`)}
                      className="w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-lg text-left transition-colors hover:bg-white/5"
                      style={{ border: `1px solid ${line}` }}
                    >
                      <span>
                        <b className="tabular-nums">{time}</b> <span style={{ color: th.muted }}>·</span> {cls}
                      </span>
                      <span className="text-xs font-bold" style={{ color: th.accent }}>Reservar</span>
                    </DemoAction>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    );
  } else if (sp.kind === "menu") {
    special = (
      <div className="grid md:grid-cols-3 gap-5">
        {sp.items.map((it) => (
          <article key={it.title} className={`group ${r} overflow-hidden flex flex-col ${lift}`} style={surface}>
            <div className="relative aspect-[4/3] overflow-hidden">
              <Image src={img(it.img ?? 1)} alt={it.title} fill sizes="(min-width:768px) 33vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
              <span className="absolute top-3 right-3 px-3 py-1.5 rounded-full text-sm font-extrabold shadow-lg" style={accentBtn}>{it.tag}</span>
            </div>
            <div className="p-6 flex flex-col flex-1">
              <p className={`text-2xl font-bold mb-2 ${hf}`}>{it.title}</p>
              <p className="mb-6 flex-1" style={{ color: th.muted }}>{it.text}</p>
              <DemoAction message={waMsg(`Quiero encargar: ${it.title}`)} className={`py-3 font-bold inline-flex items-center justify-center gap-2 ${pill}`} style={accentBtn}>
                <MessageCircle size={16} /> {sp.cta ?? "Encargar"}
              </DemoAction>
            </div>
          </article>
        ))}
      </div>
    );
  } else {
    special = (
      <div className={lay.centerHeads ? "text-center" : ""}>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
          {sp.items.map((it) => (
            <span key={it.title} className={`${r} px-5 py-5 font-bold text-lg text-center ${lift}`} style={surface}>
              {it.title}
            </span>
          ))}
        </div>
        <DemoAction message={waMsg("¿Atienden mi obra social?")} className="inline-flex items-center gap-2 font-bold underline underline-offset-4" style={{ color: th.accent }}>
          ¿No ves la tuya? Consultanos por WhatsApp <ArrowRight size={16} />
        </DemoAction>
      </div>
    );
  }

  // ── Precios: cuatro formas distintas ───────────────────────
  const perkChips = (
    <div className={`flex flex-wrap gap-2 mb-8 ${lay.centerHeads ? "justify-center" : ""}`}>
      {d.perks.map((p) => (
        <span key={p} className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-sm font-semibold" style={{ background: `${th.accent}18`, color: th.dark ? th.text : th.text }}>
          <Check size={14} style={{ color: th.accent }} /> {p}
        </span>
      ))}
    </div>
  );
  let services: ReactNode;
  if (lay.services === "list") {
    services = (
      <div className="grid lg:grid-cols-[1fr_1.4fr] gap-12">
        <div>
          {heading("Servicios", "Precios claros, sin vueltas", false)}
          <p className="mb-7 -mt-4" style={{ color: th.muted }}>Tocá un servicio y consultalo directo por WhatsApp.</p>
          <ul className="space-y-3">
            {d.perks.map((p) => (
              <li key={p} className="flex items-center gap-3 font-semibold">
                <span className="w-7 h-7 rounded-full flex items-center justify-center shrink-0" style={accentBtn}>
                  <Check size={15} />
                </span>
                {p}
              </li>
            ))}
          </ul>
        </div>
        <div>
          {d.services.map((s, i) => (
            <DemoAction
              key={s.name}
              message={waMsg(`Me interesa: ${s.name}`)}
              className="w-full flex items-center justify-between gap-4 py-6 text-left group"
              style={{ borderTop: i ? `1px solid ${line}` : undefined }}
            >
              <span className="flex items-center gap-4">
                <span className={`text-sm font-bold tabular-nums ${hf}`} style={{ color: th.accent }}>0{i + 1}</span>
                <span>
                  <span className={`block text-xl md:text-2xl font-bold ${hf}`}>{s.name}</span>
                  <span className="inline-flex items-center gap-1 text-sm" style={{ color: th.muted }}>
                    Consultar por WhatsApp <ArrowRight size={13} className="transition-transform group-hover:translate-x-1" />
                  </span>
                </span>
              </span>
              <span className="font-extrabold whitespace-nowrap text-lg md:text-xl" style={{ color: th.accent }}>{s.price}</span>
            </DemoAction>
          ))}
        </div>
      </div>
    );
  } else if (lay.services === "cards") {
    services = (
      <>
        {heading("Servicios", "Todo lo que necesitás")}
        {perkChips}
        <div className="grid sm:grid-cols-2 gap-4">
          {d.services.map((s) => (
            <DemoAction key={s.name} message={waMsg(`Me interesa: ${s.name}`)} className={`${card} ${lift} group text-left flex items-start gap-5`} style={surface}>
              <span className={`shrink-0 w-14 h-14 flex items-center justify-center ${th.radius === "none" ? "" : "rounded-2xl"}`} style={accentBtn}>
                <DemoIcon name={d.icon} size={24} />
              </span>
              <span className="flex-1 min-w-0">
                <span className={`block text-xl font-bold mb-1 ${hf}`}>{s.name}</span>
                <span className="block text-2xl font-extrabold mb-2" style={{ color: th.accent }}>{s.price}</span>
                <span className="inline-flex items-center gap-1 text-sm font-semibold" style={{ color: th.muted }}>
                  Consultar <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                </span>
              </span>
            </DemoAction>
          ))}
        </div>
      </>
    );
  } else if (lay.services === "board") {
    services = (
      <>
        {heading("Lista de precios", "Nuestros servicios")}
        <div className={`max-w-3xl mx-auto p-6 md:p-12 shadow-xl ${r}`} style={{ background: th.dark ? th.bg : th.surface, outline: `1px solid ${th.accent}`, outlineOffset: "-10px" }}>
          <p className={`text-center text-sm uppercase tracking-[0.3em] mb-8 ${serif.className} italic`} style={{ color: th.accent }}>
            — {name} —
          </p>
          <ul className="space-y-6">
            {d.services.map((s) => (
              <li key={s.name}>
                <DemoAction message={waMsg(`Me interesa: ${s.name}`)} className="w-full flex items-end gap-3 text-left group">
                  <span className={`text-lg md:text-2xl font-bold ${hf} group-hover:opacity-70 transition-opacity`}>{s.name}</span>
                  <span aria-hidden className="flex-1 mb-2 border-b-2 border-dotted min-w-6" style={{ borderColor: `${th.muted}88` }} />
                  <span className="text-lg md:text-2xl font-extrabold whitespace-nowrap" style={{ color: th.accent }}>{s.price}</span>
                </DemoAction>
              </li>
            ))}
          </ul>
          <p className="text-center text-sm mt-10" style={{ color: th.muted }}>{d.perks.join(" · ")}</p>
        </div>
      </>
    );
  } else {
    services = (
      <>
        {heading("Precios", "Tarifas actualizadas")}
        {perkChips}
        <div className={`overflow-x-auto ${r}`} style={surface}>
          <table className="w-full text-left">
            <thead>
              <tr className="text-xs uppercase tracking-[0.18em]" style={{ ...accentBtn }}>
                <th className="px-3 md:px-6 py-4 font-bold">Servicio</th>
                <th className="px-3 md:px-6 py-4 font-bold">Precio</th>
                <th className="px-3 md:px-6 py-4" aria-label="Reservar" />
              </tr>
            </thead>
            <tbody>
              {d.services.map((s) => (
                <tr key={s.name} style={{ borderTop: `1px solid ${line}` }}>
                  <td className={`px-3 md:px-6 py-5 font-bold md:text-lg ${hf}`}>{s.name}</td>
                  <td className="px-3 md:px-6 py-5 font-extrabold whitespace-nowrap" style={{ color: th.accent }}>{s.price}</td>
                  <td className="px-3 md:px-6 py-5 text-right">
                    <DemoAction message={waMsg(`Me interesa: ${s.name}`)} className={`inline-flex items-center gap-1 px-3 md:px-4 py-2 text-xs md:text-sm font-bold ${pill || "rounded-md"}`} style={{ border: `1.5px solid ${th.accent}`, color: th.dark ? th.accent : th.text }}>
                      <MessageCircle size={14} /> <span className="hidden sm:inline">Consultar</span>
                    </DemoAction>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </>
    );
  }

  // ── Galería: cinco formas distintas ────────────────────────
  let gallery: ReactNode;
  const caption = (g: string) => (
    <figcaption className="absolute inset-x-0 bottom-0 p-4 text-sm font-bold text-white" style={{ background: "linear-gradient(180deg, transparent, rgba(0,0,0,0.75))" }}>
      {g}
    </figcaption>
  );
  if (lay.gallery === "bento") {
    gallery = (
      <>
        {heading("Galería", "Mirá nuestro trabajo")}
        <div className="grid grid-cols-2 md:grid-cols-4 auto-rows-[170px] md:auto-rows-[230px] gap-3">
          {x.gallery.map((g, i) => (
            <figure key={g} className={`group relative overflow-hidden ${r} ${i === 0 ? "col-span-2 row-span-2" : i === 3 ? "col-span-2 md:col-span-1" : ""}`}>
              <Image src={img(i + 1)} alt={g} fill sizes={i === 0 ? "(min-width:768px) 50vw, 100vw" : "(min-width:768px) 25vw, 50vw"} className="object-cover transition-transform duration-700 group-hover:scale-105" />
              {caption(g)}
            </figure>
          ))}
        </div>
      </>
    );
  } else if (lay.gallery === "strip") {
    gallery = (
      <>
        <div className="flex flex-wrap items-end justify-between gap-4">
          {heading("Galería", "Así trabajamos", false)}
          <p className="mb-10 text-sm font-semibold inline-flex items-center gap-2" style={{ color: th.muted }}>
            Deslizá <ArrowRight size={14} />
          </p>
        </div>
        <div className="-mx-6 px-6 flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4 [scrollbar-width:none]">
          {x.gallery.map((g, i) => (
            <figure key={g} className={`group relative shrink-0 w-[78%] sm:w-[46%] md:w-[31%] aspect-[3/4] overflow-hidden snap-start ${r}`}>
              <Image src={img(i + 1)} alt={g} fill sizes="(min-width:768px) 31vw, 78vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
              <span className={`absolute top-4 left-4 text-5xl font-bold text-white/90 ${hf}`}>0{i + 1}</span>
              {caption(g)}
            </figure>
          ))}
        </div>
      </>
    );
  } else if (lay.gallery === "polaroid") {
    const tilt = ["-3deg", "2deg", "-1.5deg", "3deg"];
    gallery = (
      <>
        {heading("Galería", "Momentos lindos")}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5 md:gap-8 px-1">
          {x.gallery.map((g, i) => (
            <figure key={g} className="bg-white p-2.5 pb-3 shadow-xl transition-transform duration-300 hover:rotate-0 hover:scale-105" style={{ transform: `rotate(${tilt[i]})` }}>
              <div className="relative aspect-square overflow-hidden">
                <Image src={img(i + 1)} alt={g} fill sizes="(min-width:768px) 25vw, 50vw" className="object-cover" />
              </div>
              <figcaption className={`text-center pt-3 text-sm md:text-base text-neutral-700 ${serif.className} italic`}>{g}</figcaption>
            </figure>
          ))}
        </div>
      </>
    );
  } else if (lay.gallery === "masonry") {
    const asp = ["aspect-[3/4]", "aspect-[4/5]", "aspect-[3/4]", "aspect-[4/5]"];
    gallery = (
      <>
        {heading("Galería", "Nuestro trabajo")}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 items-start">
          {x.gallery.map((g, i) => (
            <figure key={g} className={`group relative overflow-hidden ${asp[i]} ${r} ${i % 2 ? "mt-10 md:mt-16" : ""}`}>
              <Image src={img(i + 1)} alt={g} fill sizes="(min-width:768px) 25vw, 50vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
              {caption(g)}
            </figure>
          ))}
        </div>
      </>
    );
  } else {
    gallery = (
      <div className="grid md:grid-cols-[1fr_1.6fr] gap-10 items-center">
        <div>
          {heading("Galería", "Conocé el lugar", false)}
          <p className="text-lg -mt-4 mb-6" style={{ color: th.muted }}>Así es por dentro. Vení cuando quieras o pedí tu turno por WhatsApp.</p>
          <DemoAction message={waMsg(d.cta)} className={`inline-flex items-center gap-2 px-6 py-3.5 font-bold ${pill}`} style={accentBtn}>
            <MessageCircle size={18} /> {d.cta}
          </DemoAction>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {x.gallery.map((g, i) => (
            <figure key={g} className={`group relative aspect-square overflow-hidden ${r}`}>
              <Image src={img(i + 1)} alt={g} fill sizes="(min-width:768px) 30vw, 50vw" className="object-cover transition-transform duration-700 group-hover:scale-110" />
              <figcaption className="absolute inset-0 flex items-center justify-center p-4 text-center font-bold text-white opacity-0 group-hover:opacity-100 transition-opacity" style={{ background: `${th.accent}cc` }}>
                {g}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    );
  }

  // ── Reseñas: tres formas distintas ─────────────────────────
  const reviewCard = (rv: (typeof x.reviews)[number], extra = "") => (
    <figure key={rv.name} className={`${card} flex flex-col ${extra}`} style={surface}>
      <span className={`text-6xl leading-none h-8 ${serif.className}`} style={{ color: th.accent }} aria-hidden>
        “
      </span>
      <blockquote className="mb-6 text-lg leading-relaxed flex-1">{rv.text}</blockquote>
      <figcaption className="flex items-center gap-3">
        <span className="w-10 h-10 rounded-full flex items-center justify-center font-bold" style={accentBtn}>{rv.name.charAt(0)}</span>
        <span className="flex-1">
          <span className="block font-semibold text-sm">{rv.name}</span>
          <span className="block text-xs" style={{ color: th.muted }}>{rv.when}</span>
        </span>
        {stars(12)}
      </figcaption>
    </figure>
  );
  const ratingBox = (
    <div className={`inline-flex items-center gap-4 px-5 py-4 ${r}`} style={surface}>
      <p className={`text-5xl font-extrabold leading-none ${hf}`}>{x.rating}</p>
      <div className="text-left">
        {stars(18)}
        <p className="text-sm mt-1" style={{ color: th.muted }}>{x.reviewCount} reseñas en Google</p>
      </div>
    </div>
  );
  let reviews: ReactNode;
  if (lay.reviews === "quote") {
    const [first, ...rest] = x.reviews;
    reviews = (
      <>
        <div className="text-center max-w-4xl mx-auto mb-14">
          <p className="text-xs font-bold uppercase tracking-[0.22em] mb-8" style={{ color: th.accent }}>Opiniones</p>
          <div className="flex justify-center mb-6">{stars(22)}</div>
          <blockquote className={`text-3xl md:text-5xl leading-[1.15] font-bold mb-8 ${th.font === "serif" ? `${serif.className} italic` : headingFont(th)}`}>“{first.text}”</blockquote>
          <p className="font-semibold">
            {first.name} <span style={{ color: th.muted }}>· {first.when}</span>
          </p>
        </div>
        <div className="grid md:grid-cols-[1fr_1fr_auto] gap-4 items-stretch">
          {rest.map((rv) => reviewCard(rv))}
          <div className="flex items-center justify-center">{ratingBox}</div>
        </div>
      </>
    );
  } else if (lay.reviews === "wall") {
    const wall = [...x.reviews, ...x.reviews];
    reviews = (
      <>
        <div className="flex flex-wrap items-end justify-between gap-x-6">
          {heading("Opiniones", "Lo que dicen de nosotros", false)}
          <div className="mb-10">{ratingBox}</div>
        </div>
        <div className="-mx-6 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
          <div className="demo-marquee flex w-max gap-4 px-6" style={{ animationDuration: "40s" }}>
            {[...wall, ...wall].map((rv, i) => (
              <div key={i} className="w-[19rem] shrink-0">
                {reviewCard(rv, "h-full")}
              </div>
            ))}
          </div>
        </div>
      </>
    );
  } else {
    reviews = (
      <>
        <div className="flex flex-wrap items-end justify-between gap-x-6">
          {heading("Opiniones", "Lo que dicen nuestros clientes", false)}
          <div className="mb-10">{ratingBox}</div>
        </div>
        <div className="grid md:grid-cols-3 gap-4">{x.reviews.map((rv) => reviewCard(rv, lift))}</div>
      </>
    );
  }

  // ── Todas las secciones; el orden lo decide cada rubro ─────
  const blocks: Record<SectionKey, (bg: CSSProperties) => ReactNode> = {
    stats: (bg) => (
      <section key="stats" className="px-6" style={{ ...bg, borderTop: `1px solid ${line}`, borderBottom: `1px solid ${line}` }}>
        <div className="max-w-6xl mx-auto py-10 md:py-14 grid grid-cols-3 text-center" data-reveal>
          {x.stats.map((s, i) => (
            <div key={s.label} className="px-2" style={i ? { borderLeft: `1px solid ${line}` } : undefined}>
              <p className={`text-2xl sm:text-3xl md:text-6xl font-extrabold ${hf}`} style={{ color: th.accent }}>{s.n}</p>
              <p className="text-xs md:text-sm mt-1.5" style={{ color: th.muted }}>{s.label}</p>
            </div>
          ))}
        </div>
      </section>
    ),
    special: (bg) => (
      <section key="special" className="px-6 py-20 md:py-28" style={bg}>
        <div className="max-w-6xl mx-auto" data-reveal>
          {heading(sp.eyebrow, sp.title)}
          {special}
        </div>
      </section>
    ),
    services: (bg) => (
      <section key="services" id="servicios" className="px-6 py-20 md:py-28 scroll-mt-36" style={bg}>
        <div className="max-w-6xl mx-auto" data-reveal>
          {services}
          <p className={`text-sm mt-5 ${lay.centerHeads ? "text-center" : ""}`} style={{ color: th.muted }}>{t("samplePrices")}</p>
        </div>
      </section>
    ),
    gallery: (bg) => (
      <section key="gallery" className="px-6 py-20 md:py-28 overflow-hidden" style={bg}>
        <div className="max-w-6xl mx-auto" data-reveal>
          {gallery}
          <p className="text-sm mt-6" style={{ color: th.muted }}>{t("galleryNote")}</p>
        </div>
      </section>
    ),
    chat: (bg) => (
      <section key="chat" className="px-6 py-20 md:py-28 overflow-hidden" style={bg}>
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center" data-reveal>
          <div>
            {heading("Por WhatsApp", "Reservá en 10 segundos", false)}
            <p className="text-lg mb-8 -mt-4" style={{ color: th.muted }}>Sin llamar ni esperar: escribís, te respondemos y listo.</p>
            <DemoAction message={waMsg(d.cta)} className={`inline-flex items-center gap-2 px-7 py-4 font-bold text-white shadow-lg ${pill}`} style={{ background: "#22c55e" }}>
              <MessageCircle size={18} /> Escribinos ahora
            </DemoAction>
          </div>
          <div className="relative justify-self-center w-full max-w-[22rem]">
            <div aria-hidden className="absolute -inset-10 rounded-full blur-3xl" style={{ background: th.accent, opacity: 0.18 }} />
            {/* Celular */}
            <div className="relative rounded-[2.6rem] p-2.5 shadow-2xl" style={{ background: "#111" }}>
              <div className="rounded-[2.1rem] overflow-hidden" style={{ background: "#efe7dd" }}>
                <div className="flex items-center gap-3 px-4 pt-6 pb-3 text-white" style={{ background: "#075e54" }}>
                  <span className="relative w-9 h-9 rounded-full overflow-hidden shrink-0">
                    <Image src={img(0)} alt="" fill sizes="36px" className="object-cover" />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-semibold text-sm truncate">{name}</span>
                    <span className="block text-xs opacity-80">en línea</span>
                  </span>
                </div>
                <div className="px-3 py-5 space-y-2 text-[0.92rem] min-h-[19rem]" style={{ color: "#111" }}>
                  {x.chat.map((m, i) => (
                    <p
                      key={i}
                      className={`max-w-[85%] px-3 py-2 rounded-xl shadow-sm ${m.from === "c" ? "mr-auto bg-white rounded-tl-none" : "ml-auto rounded-tr-none"}`}
                      style={m.from === "n" ? { background: "#d9fdd3" } : undefined}
                    >
                      {m.text}
                      <span className="block text-[0.65rem] text-right text-neutral-500 mt-0.5">
                        10:2{i}
                        {m.from === "n" ? " ✓✓" : ""}
                      </span>
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    ),
    reviews: (bg) => (
      <section key="reviews" id="opiniones" className="px-6 py-20 md:py-28 scroll-mt-36 overflow-hidden" style={bg}>
        <div className="max-w-6xl mx-auto" data-reveal>
          {reviews}
          <p className="text-sm mt-6" style={{ color: th.muted }}>{t("reviewsNote")}</p>
        </div>
      </section>
    ),
    faq: (bg) => (
      <section key="faq" id="preguntas" className="px-6 py-20 md:py-28 scroll-mt-36" style={bg}>
        <div className="max-w-3xl mx-auto" data-reveal>
          {heading("Dudas", "Preguntas frecuentes", true)}
          <div className="space-y-3">
            {x.faqs.map((f) => (
              <details key={f.q} className={`group ${card}`} style={{ background: bg.background === th.bg ? th.surface : th.bg, border: `1px solid ${line}` }}>
                <summary className="cursor-pointer font-bold text-lg list-none flex justify-between items-center gap-4">
                  {f.q}
                  <span className="w-8 h-8 shrink-0 rounded-full flex items-center justify-center text-xl leading-none transition-transform group-open:rotate-45" style={accentBtn} aria-hidden>
                    +
                  </span>
                </summary>
                <p className="mt-3" style={{ color: th.muted }}>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    ),
    cta: () => (
      <section key="cta" className="relative px-6 py-24 md:py-32 overflow-hidden text-white">
        <Image src={img(lay.hero === "editorial" ? 3 : 0)} alt="" fill sizes="100vw" className="object-cover" />
        <div aria-hidden className="absolute inset-0" style={{ background: `linear-gradient(120deg, ${th.dark ? th.bg : "#0a0a0a"}f0 20%, ${th.accent}b3)` }} />
        <div className="relative max-w-3xl mx-auto text-center" data-reveal>
          <p className="text-xs md:text-sm font-bold uppercase tracking-[0.3em] mb-5 text-white/80">{name}</p>
          <h2 className={`text-4xl md:text-6xl font-extrabold leading-[1.02] mb-8 ${hf}`}>¿Listo? Te esperamos.</h2>
          {ctaButtons(true, true)}
        </div>
      </section>
    ),
    map: (bg) => (
      <section key="map" id="ubicacion" className="px-6 py-20 md:py-28 scroll-mt-36" style={bg}>
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center" data-reveal>
          <div>
            {heading("Visitanos", "Dónde estamos", false)}
            <div className="space-y-4">
              <p className="flex gap-3">
                <MapPin size={20} style={{ color: th.accent }} className="shrink-0 mt-0.5" /> {d.area}
              </p>
              {d.hours.map((h) => (
                <p key={h} className="flex gap-3">
                  <Clock size={20} style={{ color: th.accent }} className="shrink-0 mt-0.5" /> {h}
                </p>
              ))}
              <p className="flex gap-3">
                <Phone size={20} style={{ color: th.accent }} className="shrink-0 mt-0.5" /> {th.phone}
              </p>
            </div>
            <DemoAction message={t("actionMap")} className={`mt-8 inline-flex items-center gap-2 px-6 py-3.5 font-bold ${pill}`} style={accentBtn}>
              <MapPin size={18} /> Cómo llegar
            </DemoAction>
          </div>
          <iframe
            title={`Mapa de ejemplo: ${x.city}`}
            src={`https://maps.google.com/maps?q=${encodeURIComponent(x.city)}&z=13&output=embed`}
            className={`w-full h-72 md:h-96 border-0 shadow-xl ${r}`}
            style={th.dark ? { filter: "invert(0.9) hue-rotate(180deg)" } : undefined}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>
    ),
  };

  // Fondos alternados: claro / superficie, sin importar el orden elegido.
  let alt = 0;
  const sections = lay.order.map((k) => {
    if (k === "cta") return blocks.cta({});
    const bg = alt++ % 2 === 0 ? altBg : plainBg;
    return blocks[k](bg);
  });

  // Cinta que se desliza: beneficios, reseñas y servicios.
  const ticker = [...d.perks, `${x.rating} ★ en Google`, ...d.services.map((s) => s.name)];
  const stripes = `repeating-linear-gradient(45deg, ${th.accent} 0 14px, #111 14px 28px)`;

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
        className="px-6 sticky top-16 z-30 backdrop-blur-xl"
        style={{ background: th.dark ? "rgba(10,10,12,0.85)" : "rgba(255,255,255,0.85)", borderBottom: `1px solid ${line}` }}
      >
        <div className="max-w-6xl mx-auto h-16 flex items-center justify-between gap-4">
          <span className={`flex items-center gap-2.5 font-extrabold text-lg min-w-0 ${hf}`}>
            <span className={`shrink-0 w-9 h-9 flex items-center justify-center ${th.radius === "none" ? "" : "rounded-xl"}`} style={accentBtn}>
              <DemoIcon name={d.icon} size={18} />
            </span>
            <span className="truncate">{name}</span>
          </span>
          <nav className="hidden md:flex gap-7 text-sm font-semibold" style={{ color: th.muted }}>
            <a href="#servicios" className="hover:opacity-70">Servicios</a>
            <a href="#opiniones" className="hover:opacity-70">Opiniones</a>
            <a href="#preguntas" className="hover:opacity-70">Preguntas</a>
            <a href="#ubicacion" className="hover:opacity-70">Dónde estamos</a>
          </nav>
          <DemoAction message={waMsg(d.cta)} className={`hidden sm:inline-flex items-center gap-2 px-5 py-2.5 text-sm font-bold ${pill}`} style={accentBtn}>
            <MessageCircle size={16} /> {d.cta}
          </DemoAction>
        </div>
      </div>

      {hero}

      {/* Cinta */}
      {lay.ribbon && (
        <div aria-hidden>
          {lay.ribbon === "stripes" && <div className="h-2.5" style={{ background: stripes }} />}
          <div className="overflow-hidden py-4" style={lay.ribbon === "stripes" ? { background: "#111", color: th.accent } : accentBtn}>
            <div className="demo-marquee flex w-max gap-10 whitespace-nowrap text-sm md:text-base font-bold uppercase tracking-widest">
              {[...ticker, ...ticker].map((item, i) => (
                <span key={i} className="inline-flex items-center gap-10">
                  {item} <span className="opacity-60">✦</span>
                </span>
              ))}
            </div>
          </div>
          {lay.ribbon === "stripes" && <div className="h-2.5" style={{ background: stripes }} />}
        </div>
      )}

      {sections}

      {/* Pie del sitio de ejemplo */}
      <footer className="px-6 py-10 text-sm" style={{ background: th.surface, color: th.muted, borderTop: `1px solid ${line}` }}>
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-4">
          <span className={`flex items-center gap-2 font-bold text-base ${hf}`} style={{ color: th.text }}>
            <span style={{ color: th.accent }}>
              <DemoIcon name={d.icon} size={18} />
            </span>
            {name}
          </span>
          <span>
            {th.phone} · {d.hours[0]}
          </span>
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
      <DemoReveal />
    </main>
  );
}
