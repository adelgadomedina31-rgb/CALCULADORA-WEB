import { ExternalLink } from "lucide-react";

import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { Container } from "@/components/layout/Container";
import { SectionTitle } from "@/components/shared/SectionTitle";
import { formatearFecha, formatearMonto, formatearPorcentaje } from "@/lib/format";
import {
  ACTUALIZADO_AL,
  AFP_APORTE_FONDO,
  AFP_RMA,
  AFP_TASAS,
  AFP_TASAS_VIGENCIA,
  ASIGNACION_FAMILIAR,
  DEDUCCION_QUINTA,
  INDEMNIZACION,
  PARAMETROS,
  PERIODO_PRUEBA_MESES,
  REGIMENES,
} from "@/lib/parametros/parametros";
import { crearMetadata } from "@/lib/seo";
import type { NombreAfp, RegimenLaboral } from "@/types";

export const metadata = crearMetadata({
  titulo: `Valores laborales vigentes ${PARAMETROS.anio}: RMV, UIT y tasas`,
  descripcion: "RMV, UIT, asignación familiar, tasas de ONP y AFP, escala de renta de 5ta e indemnizaciones vigentes en Perú.",
  ruta: "/parametros",
});

function Tabla({ titulo, filas }: { titulo: string; filas: { concepto: string; valor: string; nota?: string }[] }) {
  return (
    <section className="overflow-hidden rounded-xl border bg-card shadow-sm">
      <h2 className="border-b bg-slate-50 px-5 py-3 text-base">{titulo}</h2>
      <table className="w-full text-sm">
        <thead className="sr-only">
          <tr>
            <th scope="col">Concepto</th>
            <th scope="col">Valor</th>
          </tr>
        </thead>
        <tbody className="divide-y">
          {filas.map((f) => (
            <tr key={f.concepto}>
              <th scope="row" className="px-5 py-3 text-left font-normal">
                <span className="block font-medium text-slate-900">{f.concepto}</span>
                {f.nota && <span className="block text-xs text-muted-foreground">{f.nota}</span>}
              </th>
              <td className="px-5 py-3 text-right font-semibold whitespace-nowrap tabular-nums">{f.valor}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}

export default function ParametrosPage() {
  const uit = PARAMETROS.uit;
  const tramos = PARAMETROS.tramosRenta.map((t, i, arr) => {
    const desde = i === 0 ? 0 : (arr[i - 1].hastaUit ?? 0);
    return {
      concepto: t.hastaUit === null ? `Más de ${desde} UIT` : `De ${desde} a ${t.hastaUit} UIT`,
      valor: formatearPorcentaje(t.tasa),
      nota: t.hastaUit === null ? `Más de ${formatearMonto(desde * uit)}` : `Hasta ${formatearMonto(t.hastaUit * uit)}`,
    };
  });

  return (
    <Container className="py-8 sm:py-12">
      <Breadcrumbs items={[{ etiqueta: "Valores vigentes" }]} rutaActual="/parametros" />
      <SectionTitle
        as="h1"
        titulo="Valores laborales vigentes"
        subtitulo={`Los valores que usan nuestras calculadoras. Actualizado al ${formatearFecha(ACTUALIZADO_AL)}.`}
      />
      <div className="grid gap-6 lg:grid-cols-2">
        <Tabla
          titulo="Valores generales"
          filas={[
            { concepto: "Remuneración Mínima Vital (RMV)", valor: formatearMonto(PARAMETROS.rmv), nota: `Desde ${formatearFecha(PARAMETROS.rmvVigenteDesde)} · DS 015-2026-TR` },
            { concepto: `UIT ${PARAMETROS.anio}`, valor: formatearMonto(uit), nota: "DS 301-2025-EF" },
            { concepto: "Asignación familiar", valor: formatearMonto(ASIGNACION_FAMILIAR), nota: `${formatearPorcentaje(PARAMETROS.asignacionFamiliarPct)} de la RMV · Ley 25129` },
            { concepto: "Bonificación extraordinaria (EsSalud)", valor: formatearPorcentaje(PARAMETROS.bonifExtraordinariaEssalud), nota: "Ley 30334" },
            { concepto: "Bonificación extraordinaria (EPS)", valor: formatearPorcentaje(PARAMETROS.bonifExtraordinariaEps), nota: "Ley 30334" },
            { concepto: "Periodo de prueba", valor: `${PERIODO_PRUEBA_MESES} meses`, nota: "Para tener derecho a indemnización" },
          ]}
        />
        <Tabla
          titulo="Beneficios por régimen"
          filas={(Object.keys(REGIMENES) as RegimenLaboral[]).map((k) => {
            const r = REGIMENES[k];
            const grati = r.factorGratificacion === 0 ? "sin gratificación" : r.factorGratificacion === 1 ? "1 sueldo por gratificación" : "½ sueldo por gratificación";
            const cts = r.factorCts === 0 ? "sin CTS" : r.factorCts === 1 ? "CTS completa" : "CTS al 50%";
            return { concepto: r.nombre, valor: `${r.diasVacaciones} días de vacaciones`, nota: `${grati} · ${cts}` };
          })}
        />
        <Tabla
          titulo="Pensiones"
          filas={[
            { concepto: "ONP", valor: formatearPorcentaje(PARAMETROS.onpPct), nota: "DL 19990" },
            { concepto: "AFP: aporte al fondo", valor: formatearPorcentaje(AFP_APORTE_FONDO) },
            ...(Object.keys(AFP_TASAS) as NombreAfp[]).map((k) => ({
              concepto: AFP_TASAS[k].nombre,
              valor: `${formatearPorcentaje(AFP_TASAS[k].comisionFlujo)} comisión`,
              nota: `Prima de seguro ${formatearPorcentaje(AFP_TASAS[k].primaSeguro)} · comisión mixta: 0% sobre el sueldo`,
            })),
            { concepto: "Remuneración máxima asegurable", valor: formatearMonto(AFP_RMA), nota: "Tope para la prima de seguro (oct – dic 2026)" },
          ]}
        />
        <Tabla
          titulo="Renta de 5ta categoría"
          filas={[
            { concepto: `Deducción anual (${PARAMETROS.deduccionQuintaUit} UIT)`, valor: formatearMonto(DEDUCCION_QUINTA), nota: "Art. 46 de la Ley del IR" },
            ...tramos,
          ]}
        />
        <Tabla
          titulo="Indemnización por despido arbitrario"
          filas={[
            { concepto: "Régimen general", valor: `${INDEMNIZACION.general.remuneracionesPorAnio} sueldos por año`, nota: `Tope de ${INDEMNIZACION.general.topeRemuneraciones} sueldos · DS 003-97-TR, art. 38` },
            { concepto: "Contrato a plazo fijo", valor: `${INDEMNIZACION.plazoFijo.remuneracionesPorMes} sueldos por mes faltante`, nota: `Tope de ${INDEMNIZACION.plazoFijo.topeRemuneraciones} sueldos · art. 76` },
            { concepto: "Pequeña empresa", valor: `${INDEMNIZACION.pequena.diasPorAnio} días por año`, nota: `Tope de ${INDEMNIZACION.pequena.topeDias} días` },
            { concepto: "Microempresa", valor: `${INDEMNIZACION.micro.diasPorAnio} días por año`, nota: `Tope de ${INDEMNIZACION.micro.topeDias} días` },
          ]}
        />
      </div>

      <section className="mt-8 rounded-xl border bg-white p-5 shadow-sm">
        <h2 className="text-base">Fuentes</h2>
        <p className="mt-1 text-sm text-muted-foreground">Tasas de AFP: {AFP_TASAS_VIGENCIA}.</p>
        <ul className="mt-3 grid gap-2 text-sm sm:grid-cols-2">
          {PARAMETROS.fuentes.map((f) => (
            <li key={f.url}>
              <a href={f.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 font-medium text-primary hover:underline">
                {f.nombre}
                <ExternalLink className="size-3.5" aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </section>
    </Container>
  );
}
