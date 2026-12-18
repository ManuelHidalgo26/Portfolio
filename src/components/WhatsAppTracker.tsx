"use client";

import { useEffect } from "react";
import { track } from "@vercel/analytics";
import { sendGAEvent } from "@next/third-parties/google";

/**
 * Cuenta cada clic en un link de WhatsApp (wa.me) de cualquier página.
 * Aparece como evento "whatsapp_click" en Vercel Analytics y en Google Analytics,
 * con la página desde la que se hizo el clic.
 */
export default function WhatsAppTracker() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element | null)?.closest?.('a[href*="wa.me/"]');
      if (!link) return;
      const page = window.location.pathname;
      try {
        track("whatsapp_click", { page });
        sendGAEvent("event", "whatsapp_click", { page });
      } catch {
        // La medición nunca debe impedir que se abra WhatsApp.
      }
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);
  return null;
}
