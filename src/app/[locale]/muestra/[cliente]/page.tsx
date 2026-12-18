import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getMuestra, muestras } from "@/lib/muestras";
import DemoPage from "../../demos/[rubro]/page";

type Params = { locale: string; cliente: string };

export function generateStaticParams() {
  return muestras.map((m) => ({ cliente: m.slug }));
}

// Muestra armada para un comercio puntual: solo para mostrarle al dueño.
export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { cliente } = await params;
  const m = getMuestra(cliente);
  if (!m) return {};
  return {
    title: `Muestra de web para ${m.demo.name} | Manuel Hidalgo`,
    description: `Así podría quedar la web de ${m.demo.name}.`,
    robots: { index: false, follow: false },
  };
}

export default async function MuestraPage({ params }: { params: Promise<Params> }) {
  const { locale, cliente } = await params;
  const m = getMuestra(cliente);
  if (!m) notFound();
  return DemoPage({
    params: Promise.resolve({ locale, rubro: m.rubro }),
    searchParams: Promise.resolve({ c: m.slug }),
  });
}
