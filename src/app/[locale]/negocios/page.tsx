import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ArrowRight, Check, MessageCircle } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { alternatesFor } from "@/i18n/metadata";
import { faqs, plans, steps, whatsappLink } from "@/lib/negocios";
import { getUsdRate } from "@/lib/exchangeRate";
import type { Locale } from "@/lib/projects";
import DemoGrid from "@/components/DemoGrid";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "metadata" });
  return {
    title: t("negociosTitle"),
    description: t("negociosDescription"),
    alternates: alternatesFor("/negocios"),
    keywords:
      locale === "es"
        ? ["página web para negocios", "página web para comercios", "diseño web Argentina", "web con WhatsApp", "página web barata", "página web para pymes"]
        : ["website for small business", "local business website", "web design Argentina", "WhatsApp website"],
    openGraph: {
      title: t("negociosTitle"),
      description: t("negociosDescription"),
      type: "website",
      locale: locale === "es" ? "es_AR" : "en_US",
    },
  };
}

const eyebrow = "text-sm font-medium uppercase tracking-widest mb-3";

export default async function NegociosPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  setRequestLocale(raw);
  const locale = raw as Locale;
  const t = await getTranslations({ locale, namespace: "negocios" });
  const { rate } = await getUsdRate();
  const ars = (usd: number) => Math.round(usd * rate).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");

  return (
    <main className="min-h-screen pt-32 pb-24 px-6">
      {/* Preguntas frecuentes en formato que Google puede mostrar en los resultados */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.map((f) => ({
              "@type": "Question",
              name: f.q[locale],
              acceptedAnswer: { "@type": "Answer", text: f.a[locale] },
            })),
          }).replace(/</g, "\\u003c"),
        }}
      />
      <div className="max-w-6xl mx-auto">
        {/* Hero */}
        <section className="grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-10 items-center mb-24">
          <div>
            <p className={eyebrow} style={{ color: "var(--accent)" }}>{t("eyebrow")}</p>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight leading-[1.05] mb-6" style={{ color: "var(--text)" }}>
              {t("title")}
            </h1>
            <p className="text-lg leading-relaxed mb-8 max-w-xl" style={{ color: "var(--text-muted)" }}>
              {t("subtitle")}
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href={whatsappLink(t("waText"))}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-medium text-sm transition-transform hover:scale-105"
                style={{ background: "#22c55e", color: "#fff" }}
              >
                <MessageCircle size={18} />
                {t("ctaWhatsapp")}
              </a>
              <a
                href="#demos"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-medium text-sm"
                style={{ border: "1px solid var(--bg-border)", color: "var(--text)" }}
              >
                {t("ctaDemos")}
                <ArrowRight size={16} />
              </a>
            </div>
          </div>
          {/* Tres números que venden */}
          <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-3">
            {(t.raw("facts") as { n: string; label: string }[]).map((f) => (
              <div key={f.label} className="p-5 rounded-2xl" style={{ background: "var(--bg-card)", border: "1px solid var(--bg-border)" }}>
                <p className="text-3xl md:text-4xl font-bold font-mono" style={{ color: "var(--accent)" }}>{f.n}</p>
                <p className="text-sm mt-1" style={{ color: "var(--text-muted)" }}>{f.label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Demos */}
        <section id="demos" className="mb-24 scroll-mt-24">
          <p className={eyebrow} style={{ color: "var(--accent)" }}>{t("demosEyebrow")}</p>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-3" style={{ color: "var(--text)" }}>{t("demosTitle")}</h2>
          <p className="text-base mb-10 max-w-2xl" style={{ color: "var(--text-muted)" }}>{t("demosSubtitle")}</p>
          <DemoGrid locale={locale} cta={t("demoCta")} />
        </section>

        {/* Planes */}
        <section id="planes" className="mb-24 scroll-mt-24">
          <p className={eyebrow} style={{ color: "var(--accent)" }}>{t("plansEyebrow")}</p>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-3" style={{ color: "var(--text)" }}>{t("plansTitle")}</h2>
          <p className="text-base mb-10 max-w-2xl" style={{ color: "var(--text-muted)" }}>{t("plansSubtitle")}</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {plans.map((p) => (
              <div
                key={p.id}
                className="relative flex flex-col p-6 rounded-2xl"
                style={{
                  background: p.highlight ? "linear-gradient(160deg, rgba(99,102,241,0.18), var(--bg-card) 60%)" : "var(--bg-card)",
                  border: p.highlight ? "1px solid var(--accent-dim)" : "1px solid var(--bg-border)",
                }}
              >
                {p.highlight && (
                  <span className="absolute -top-3 left-6 text-xs font-semibold px-3 py-1 rounded-full" style={{ background: "var(--accent-dim)", color: "#fff" }}>
                    {t("popular")}
                  </span>
                )}
                <p className="font-semibold" style={{ color: "var(--text)" }}>{p.name[locale]}</p>
                <p className="mt-3 text-4xl font-bold" style={{ color: "var(--text)" }}>
                  USD {p.price}
                  {p.monthly && <span className="text-base font-medium" style={{ color: "var(--text-muted)" }}>{t("perMonth")}</span>}
                </p>
                <p className="text-xs mt-1 font-mono" style={{ color: "var(--text-muted)" }}>
                  ≈ ARS ${ars(p.price)}{p.monthly ? t("perMonth") : ""}
                </p>
                <p className="text-sm mt-4" style={{ color: "var(--text-muted)" }}>{p.pitch[locale]}</p>
                <ul className="mt-5 flex flex-col gap-2.5 flex-1">
                  {p.features.map((f) => (
                    <li key={f.es} className="flex gap-2 text-sm" style={{ color: "var(--text)" }}>
                      <Check size={16} className="shrink-0 mt-0.5" style={{ color: "#22c55e" }} />
                      {f[locale]}
                    </li>
                  ))}
                </ul>
                <a
                  href={whatsappLink(t("waPlan", { plan: p.name[locale] }))}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-medium"
                  style={p.highlight ? { background: "var(--accent-dim)", color: "#fff" } : { border: "1px solid var(--bg-border)", color: "var(--text)" }}
                >
                  {p.monthly ? t("planCtaMonthly") : t("planCta")}
                </a>
              </div>
            ))}
          </div>
          <p className="text-sm mt-6" style={{ color: "var(--text-muted)" }}>
            {t("customNote")}{" "}
            <Link href="/cotizador" className="link-accent font-medium">{t("customLink")}</Link>
          </p>
        </section>

        {/* Proceso */}
        <section className="mb-24">
          <p className={eyebrow} style={{ color: "var(--accent)" }}>{t("processEyebrow")}</p>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-10" style={{ color: "var(--text)" }}>{t("processTitle")}</h2>
          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {steps.map((s, i) => (
              <li key={s.title.es} className="p-6 rounded-2xl" style={{ background: "var(--bg-card)", border: "1px solid var(--bg-border)" }}>
                <p className="text-4xl font-bold font-mono mb-3" style={{ color: "var(--accent)" }}>{i + 1}</p>
                <p className="font-semibold mb-1" style={{ color: "var(--text)" }}>{s.title[locale]}</p>
                <p className="text-sm" style={{ color: "var(--text-muted)" }}>{s.detail[locale]}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* Prueba real */}
        <section className="mb-24 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center p-8 rounded-2xl" style={{ background: "var(--bg-card)", border: "1px solid var(--bg-border)" }}>
          <div>
            <p className={eyebrow} style={{ color: "#22c55e" }}>{t("proofEyebrow")}</p>
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight mb-3" style={{ color: "var(--text)" }}>{t("proofTitle")}</h2>
            <p className="text-base" style={{ color: "var(--text-muted)" }}>{t("proofText")}</p>
          </div>
          <div className="flex flex-col sm:flex-row lg:justify-end gap-3">
            <Link href="/projects/hyena-fuel" className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-sm font-medium" style={{ border: "1px solid var(--bg-border)", color: "var(--text)" }}>
              {t("proofCase")}
            </Link>
            <a href="https://www.hyenafuel.com/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-sm font-medium" style={{ background: "var(--accent-dim)", color: "#fff" }}>
              {t("proofLive")}
            </a>
          </div>
        </section>

        {/* FAQ */}
        <section className="mb-24 max-w-3xl">
          <p className={eyebrow} style={{ color: "var(--accent)" }}>{t("faqEyebrow")}</p>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-8" style={{ color: "var(--text)" }}>{t("faqTitle")}</h2>
          <div className="flex flex-col gap-3">
            {faqs.map((f) => (
              <details key={f.q.es} className="group p-5 rounded-2xl" style={{ background: "var(--bg-card)", border: "1px solid var(--bg-border)" }}>
                <summary className="cursor-pointer font-semibold list-none flex justify-between gap-4" style={{ color: "var(--text)" }}>
                  {f.q[locale]}
                  <span className="transition-transform group-open:rotate-45" style={{ color: "var(--accent)" }} aria-hidden>+</span>
                </summary>
                <p className="mt-3 text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>{f.a[locale]}</p>
              </details>
            ))}
          </div>
        </section>

        {/* CTA final */}
        <section className="text-center py-16 px-6 rounded-3xl" style={{ background: "linear-gradient(160deg, rgba(99,102,241,0.2), rgba(34,197,94,0.08))", border: "1px solid var(--bg-border)" }}>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4" style={{ color: "var(--text)" }}>{t("finalTitle")}</h2>
          <p className="text-lg mb-8 max-w-xl mx-auto" style={{ color: "var(--text-muted)" }}>{t("finalText")}</p>
          <a
            href={whatsappLink(t("waText"))}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl font-medium transition-transform hover:scale-105"
            style={{ background: "#22c55e", color: "#fff" }}
          >
            <MessageCircle size={18} />
            {t("ctaWhatsapp")}
          </a>
        </section>
      </div>
    </main>
  );
}
