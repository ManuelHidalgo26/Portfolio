import { ArrowUpRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { demos } from "@/lib/negocios";
import type { Locale } from "@/lib/projects";
import DemoIcon from "./DemoIcon";

/** Galería de demos por rubro. Cada tarjeta abre el sitio de ejemplo. */
export default function DemoGrid({ locale, cta }: { locale: Locale; cta: string }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {demos.map((d) => (
        <Link
          key={d.slug}
          href={`/demos/${d.slug}`}
          className="group flex flex-col rounded-2xl overflow-hidden transition-transform duration-300 hover:-translate-y-1"
          style={{ background: "var(--bg-card)", border: "1px solid var(--bg-border)" }}
        >
          {/* Mini preview del sitio */}
          <div className="relative h-36 p-4 flex flex-col justify-end" style={{ background: d.color, color: "#fff" }}>
            <div className="absolute top-3 left-4 flex gap-1.5" aria-hidden>
              <span className="w-2 h-2 rounded-full bg-white/50" />
              <span className="w-2 h-2 rounded-full bg-white/50" />
              <span className="w-2 h-2 rounded-full bg-white/50" />
            </div>
            <div className="absolute top-4 right-4 opacity-80">
              <DemoIcon name={d.icon} size={36} />
            </div>
            <p className="text-xs font-semibold opacity-90">{d.name}</p>
            <p className="text-lg font-bold leading-tight">{d.tagline}</p>
          </div>
          <div className="p-4 flex flex-col gap-1 flex-1">
            <p className="font-semibold" style={{ color: "var(--text)" }}>
              {d.label[locale]}
            </p>
            <p className="text-sm flex-1" style={{ color: "var(--text-muted)" }}>
              {d.blurb[locale]}
            </p>
            <span className="mt-2 inline-flex items-center gap-1 text-sm font-medium" style={{ color: "var(--accent)" }}>
              {cta}
              <ArrowUpRight size={14} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </div>
        </Link>
      ))}
    </div>
  );
}
