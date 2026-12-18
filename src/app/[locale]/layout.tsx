import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { Analytics } from "@vercel/analytics/next";
import { GoogleAnalytics } from "@next/third-parties/google";
import { routing } from "@/i18n/routing";
import { alternatesFor } from "@/i18n/metadata";
import "../globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import WhatsAppTracker from "@/components/WhatsAppTracker";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

type Props = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "metadata" });

  return {
    metadataBase: new URL(
      process.env.NEXT_PUBLIC_SITE_URL ?? "https://manuel-hidalgo.vercel.app"
    ),
    title: t("homeTitle"),
    description: t("homeDescription"),
    keywords: ["Full Stack Developer", "React", "Next.js", "Node.js", "Manuel Hidalgo"],
    authors: [{ name: "Manuel Hidalgo Castaños" }],
    // Verificación de Google Search Console (método "Etiqueta HTML").
    verification: { google: "2sdly0DoQPFtiMisrf7MBjk_gKwxRXcLaIreUkI-PXQ" },
    alternates: alternatesFor("/"),
    openGraph: {
      title: t("homeTitle"),
      description: t("homeDescription"),
      type: "website",
      locale: locale === "es" ? "es_AR" : "en_US",
    },
  };
}

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  // Habilita el renderizado estático
  setRequestLocale(locale);

  return (
    <html lang={locale} className="scroll-smooth">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <NextIntlClientProvider>
          <Navbar />
          {children}
          <Footer />
          <WhatsAppButton />
          <WhatsAppTracker />
        </NextIntlClientProvider>
        <Analytics />
        <GoogleAnalytics gaId="G-MXZ4T4SS90" />
      </body>
    </html>
  );
}
