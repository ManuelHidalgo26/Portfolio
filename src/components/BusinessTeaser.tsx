import { getTranslations } from "next-intl/server";
import { ArrowRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/lib/projects";
import DemoGrid from "./DemoGrid";

/** Bloque de la home que lleva a los comercios a las demos y los planes. */
export default async function BusinessTeaser({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "businessTeaser" });

  return (
    <section id="negocios" className="py-24 px-6" style={{ borderTop: "1px solid var(--bg-border)" }}>
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-sm font-medium uppercase tracking-widest mb-3" style={{ color: "#22c55e" }}>
              {t("eyebrow")}
            </p>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight" style={{ color: "var(--text)" }}>
              {t("title")}
            </h2>
            <p className="mt-4 text-base leading-relaxed" style={{ color: "var(--text-muted)" }}>
              {t("subtitle")}
            </p>
          </div>
          <Link
            href="/negocios"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-medium text-sm shrink-0 transition-transform hover:scale-105"
            style={{ background: "var(--accent-dim)", color: "#fff" }}
          >
            {t("cta")}
            <ArrowRight size={16} />
          </Link>
        </div>
        <DemoGrid locale={locale} cta={t("demoCta")} />
      </div>
    </section>
  );
}
