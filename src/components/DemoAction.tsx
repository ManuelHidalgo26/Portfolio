"use client";

import { useEffect, useState, type ReactNode } from "react";
import { MessageCircle } from "lucide-react";

const EVENT = "demo-toast";

/**
 * Botón de la demo. No abre nada: muestra un aviso con lo que haría
 * ese botón en la web real del cliente (abrir WhatsApp con el mensaje, llamar, etc.).
 */
export function DemoAction({
  message,
  className,
  style,
  children,
}: {
  message: string;
  className?: string;
  style?: React.CSSProperties;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      className={className}
      style={style}
      onClick={() => window.dispatchEvent(new CustomEvent(EVENT, { detail: message }))}
    >
      {children}
    </button>
  );
}

/** Aviso flotante que muestra el mensaje de la última DemoAction tocada. */
export function DemoToast({ label }: { label: string }) {
  const [msg, setMsg] = useState<string | null>(null);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const onToast = (e: Event) => {
      setMsg((e as CustomEvent<string>).detail);
      clearTimeout(timer);
      timer = setTimeout(() => setMsg(null), 5000);
    };
    window.addEventListener(EVENT, onToast);
    return () => {
      window.removeEventListener(EVENT, onToast);
      clearTimeout(timer);
    };
  }, []);

  if (!msg) return null;
  return (
    <div
      role="status"
      className="fixed left-1/2 -translate-x-1/2 bottom-24 z-[60] w-[min(92vw,420px)] rounded-2xl p-4 shadow-2xl text-sm"
      style={{ background: "#111", color: "#fff" }}
    >
      <p className="flex items-center gap-2 font-semibold mb-1" style={{ color: "#4ade80" }}>
        <MessageCircle size={16} /> {label}
      </p>
      <p className="text-neutral-200">{msg}</p>
    </div>
  );
}
