"use client";

import { useEffect } from "react";

/**
 * Aparición suave de las secciones de la demo al hacer scroll.
 * Solo esconde lo que todavía no se ve; sin JavaScript todo queda visible.
 */
export default function DemoReveal() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const el = e.target as HTMLElement;
          el.classList.add("demo-shown");
          el.classList.remove("demo-hidden");
          io.unobserve(el);
        }
      },
      { rootMargin: "0px 0px -8% 0px" }
    );
    for (const el of els) {
      if (el.getBoundingClientRect().top > window.innerHeight) {
        el.classList.add("demo-hidden");
        io.observe(el);
      }
    }
    return () => io.disconnect();
  }, []);
  return null;
}
