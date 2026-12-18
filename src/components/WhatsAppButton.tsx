"use client";

import { useTranslations } from "next-intl";
import { usePathname } from "next/navigation";
import { MessageCircle } from "lucide-react";
import { whatsappLink } from "@/lib/negocios";

/** Botón flotante de WhatsApp, visible en todo el sitio salvo en las demos (tienen su propia barra). */
export default function WhatsAppButton() {
  const t = useTranslations("whatsapp");
  const pathname = usePathname();
  if (pathname?.includes("/demos/")) return null;
  return (
    <a
      href={whatsappLink(t("text"))}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t("label")}
      className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 px-4 py-3 rounded-full font-semibold text-sm shadow-lg transition-transform hover:scale-105"
      style={{ background: "#22c55e", color: "#fff", boxShadow: "0 8px 24px rgba(34,197,94,0.35)" }}
    >
      <MessageCircle size={20} />
      <span className="hidden sm:inline">{t("label")}</span>
    </a>
  );
}
