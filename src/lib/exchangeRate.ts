// Solo para componentes del servidor (páginas): hace un fetch cacheado.
import { config } from "./pricing";

export type UsdRate = {
  /** Pesos por 1 USD (precio de venta). */
  rate: number;
  /** true si viene de la cotización del día; false si es el respaldo de config. */
  live: boolean;
  /** Fecha de la cotización (ISO), solo si es en vivo. */
  updatedAt?: string;
};

/**
 * Cotización del dólar desde dolarapi.com, cacheada 1 hora.
 * Si la API falla o tarda, usa config.exchangeRate para que la página nunca se rompa.
 */
export async function getUsdRate(): Promise<UsdRate> {
  try {
    const res = await fetch(`https://dolarapi.com/v1/dolares/${config.rateSource}`, {
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(4000),
    });
    if (!res.ok) throw new Error(`dolarapi ${res.status}`);
    const data = (await res.json()) as { venta?: unknown; fechaActualizacion?: unknown };
    const venta = Number(data.venta);
    if (!Number.isFinite(venta) || venta <= 0) throw new Error("cotización inválida");
    return {
      rate: Math.round(venta),
      live: true,
      updatedAt: typeof data.fechaActualizacion === "string" ? data.fechaActualizacion : undefined,
    };
  } catch {
    return { rate: config.exchangeRate, live: false };
  }
}
