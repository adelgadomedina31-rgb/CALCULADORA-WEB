import { ImageResponse } from "next/og";
import { PARAMETROS } from "@/lib/parametros/parametros";
import { SITIO } from "@/lib/seo";

export const OG_TAMANO = { width: 1200, height: 630 };
export const OG_TIPO = "image/png";

const COLORES: Record<string, string> = {
  emerald: "#059669",
  sky: "#0284c7",
  amber: "#d97706",
  violet: "#7c3aed",
  rose: "#e11d48",
};

const LOGO =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><defs><linearGradient id="g" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#10B981"/><stop offset="1" stop-color="#047857"/></linearGradient></defs><rect width="40" height="40" rx="11" fill="url(#g)"/><path d="M10 29 L20 11 L30 29" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M16 22.2 H24 M17.6 26 H22.4" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/><circle cx="31" cy="9.5" r="3.6" fill="#F59E0B" stroke="#fff" stroke-width="1.6"/></svg>`
  );

/** Imagen para compartir en redes (1200 × 630) con el estilo de la marca. */
export function imagenOg({
  titulo,
  subtitulo,
  etiqueta,
  color = "emerald",
}: {
  titulo: string;
  subtitulo: string;
  etiqueta: string;
  color?: string;
}) {
  const acento = COLORES[color] ?? COLORES.emerald;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background: "linear-gradient(135deg, #ffffff 0%, #ecfdf5 60%, #d1fae5 100%)",
          fontFamily: "sans-serif",
          color: "#0f172a",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={LOGO} width={72} height={72} alt="" />
            <div style={{ display: "flex", fontSize: 44, fontWeight: 800, letterSpacing: -1 }}>
              <span>AR</span>
              <span style={{ color: "#059669" }}>VI</span>
            </div>
          </div>
          <div
            style={{
              display: "flex",
              padding: "10px 22px",
              borderRadius: 999,
              background: acento,
              color: "#ffffff",
              fontSize: 26,
              fontWeight: 700,
            }}
          >
            {etiqueta}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ display: "flex", fontSize: titulo.length > 48 ? 60 : 72, fontWeight: 800, lineHeight: 1.08, letterSpacing: -2 }}>
            {titulo}
          </div>
          <div style={{ display: "flex", fontSize: 32, color: "#475569", lineHeight: 1.35 }}>{subtitulo}</div>
        </div>

        <div style={{ display: "flex", gap: 16, fontSize: 26, color: "#065f46", fontWeight: 600 }}>
          {["Gratis", `Actualizado ${PARAMETROS.anio}`, "Perú"].map((texto) => (
            <span key={texto} style={{ display: "flex", alignItems: "center", gap: 8, marginRight: 12 }}>
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#059669" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 6 9 17l-5-5" />
              </svg>
              {texto}
            </span>
          ))}
          <span style={{ marginLeft: "auto", color: "#64748b", fontWeight: 500 }}>{SITIO.nombre}</span>
        </div>
      </div>
    ),
    OG_TAMANO
  );
}
