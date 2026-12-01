import { redondear } from "@/lib/calculos/utils";
import { formatearMonto as m, formatearPorcentaje as pct } from "@/lib/format";
import {
  AFP_APORTE_FONDO,
  AFP_RMA,
  AFP_TASAS,
  ASIGNACION_FAMILIAR,
  DEDUCCION_QUINTA,
  INDEMNIZACION,
  PARAMETROS,
  PERIODO_PRUEBA_MESES,
  PLAZO_PAGO_LIQUIDACION_HORAS,
} from "@/lib/parametros/parametros";
import type { Guia } from "@/types";

// Los números de las guías se calculan con los parámetros vigentes:
// si cambia la RMV o la UIT, los ejemplos se actualizan solos.

const P = PARAMETROS;
const bonif = pct(P.bonifExtraordinariaEssalud);
const bonifEps = pct(P.bonifExtraordinariaEps);
const asig = m(ASIGNACION_FAMILIAR);
const anio = P.anio;

// ---------- Ejemplo de gratificación ----------
const gSueldo = 2500;
const gRc = gSueldo + ASIGNACION_FAMILIAR;
const gBonif = redondear(gRc * P.bonifExtraordinariaEssalud);
const gTrunca = redondear((gRc / 6) * 4);
const gTruncaBonif = redondear(gTrunca * P.bonifExtraordinariaEssalud);

// ---------- Ejemplo de CTS ----------
const cSueldo = 3000;
const cRc = cSueldo + ASIGNACION_FAMILIAR;
const cSexto = cRc / 6;
const cComputable = cRc + cSexto;
const cCts = redondear((cComputable / 12) * 6);

// ---------- Ejemplo de renta de 5ta ----------
const rSueldo = 6000;
const rGrati = rSueldo * 2 * (1 + P.bonifExtraordinariaEssalud);
const rBruta = rSueldo * 12 + rGrati;
const rNeta = rBruta - DEDUCCION_QUINTA;
const rT1 = Math.min(rNeta, 5 * P.uit);
const rT2 = Math.max(0, rNeta - 5 * P.uit);
const rImpuesto = rT1 * 0.08 + rT2 * 0.14;

// ---------- Ejemplo de sueldo neto ----------
const nSueldo = 3000;
const nOnp = nSueldo * P.onpPct;
const nRentaNeta = Math.max(0, nSueldo * 12 + nSueldo * 2 * (1 + P.bonifExtraordinariaEssalud) - DEDUCCION_QUINTA);
const nQuinta = redondear((Math.min(nRentaNeta, 5 * P.uit) * 0.08) / 12);
const habitat = AFP_TASAS.habitat;

export const GUIAS: Guia[] = [
  // =====================================================================
  {
    slug: "como-calcular-gratificacion-diciembre",
    titulo: `Gratificación de diciembre ${anio}: cómo calcularla paso a paso`,
    resumen:
      "Quién tiene derecho, qué ingresos se suman, cómo contar los meses y cuándo te la deben pagar. Con ejemplos y la bonificación extraordinaria.",
    categoria: "gratificacion",
    fechaPublicacion: "2026-11-20",
    fechaActualizacion: "2026-12-01",
    minutosLectura: 7,
    calculadoraRelacionada: "gratificacion",
    contenido: `La gratificación es un pago extra que recibes dos veces al año: en **julio** (Fiestas Patrias) y en **diciembre** (Navidad). Si trabajas en planilla en el régimen privado, probablemente te corresponde. Aquí te explicamos cómo calcularla sin complicarte.

## ¿Quiénes tienen derecho a la gratificación?

Tienen derecho los trabajadores en planilla del **régimen laboral privado** que hayan trabajado **al menos un mes calendario completo** en el semestre. El monto depende del tipo de empresa:

| Régimen | Gratificación por semestre |
| --- | --- |
| Régimen general | Una remuneración completa |
| Pequeña empresa (REMYPE) | Media remuneración |
| Microempresa (REMYPE) | No corresponde |

## ¿Qué semestre cubre cada gratificación?

- **Gratificación de julio:** meses trabajados de enero a junio. Se paga hasta el **15 de julio**.
- **Gratificación de diciembre:** meses trabajados de julio a diciembre. Se paga hasta el **15 de diciembre**.

## ¿Qué ingresos se consideran?

La base del cálculo es tu **remuneración computable**, que se arma así:

- Tu **sueldo básico**.
- La **asignación familiar** (${asig}) si tienes hijos menores de 18 años o mayores que siguen estudios superiores.
- El promedio de **horas extras o comisiones**, solo si las recibiste en al menos 3 meses del semestre.

No se incluyen pagos ocasionales como bonos por única vez, movilidad sujeta a asistencia o utilidades.

## Fórmula paso a paso

1. Suma tu remuneración computable.
2. Divídela entre 6.
3. Multiplícala por los **meses calendario completos** trabajados en el semestre (del día 1 al último día del mes). Los días sueltos no cuentan.
4. Agrega la **bonificación extraordinaria**: ${bonif} de la gratificación si estás en EsSalud, o ${bonifEps} si tienes EPS.

> La gratificación no tiene descuentos de AFP, ONP ni EsSalud. Por eso te pagan la bonificación extraordinaria: es lo que tu empleador habría aportado a EsSalud.

## Ejemplo con semestre completo

Ana gana ${m(gSueldo)} y tiene una hija. Trabajó de julio a diciembre completos.

| Concepto | Monto |
| --- | --- |
| Sueldo básico | ${m(gSueldo)} |
| Asignación familiar | ${asig} |
| **Remuneración computable** | **${m(gRc)}** |
| Gratificación (÷ 6 × 6 meses) | ${m(gRc)} |
| Bonificación extraordinaria (${bonif}) | ${m(gBonif)} |
| **Total a recibir** | **${m(redondear(gRc + gBonif))}** |

## Ejemplo si entraste a mitad del semestre

Si Ana hubiera ingresado el **10 de agosto**, agosto no cuenta porque no lo trabajó completo. Solo suman setiembre, octubre, noviembre y diciembre: **4 meses**.

- Gratificación: ${m(gRc)} ÷ 6 × 4 = **${m(gTrunca)}**
- Bonificación: ${m(gTrunca)} × ${bonif} = **${m(gTruncaBonif)}**
- Total: **${m(redondear(gTrunca + gTruncaBonif))}**

## ¿Y si renuncio antes de diciembre?

Recibes una **gratificación trunca**: la parte proporcional a los meses completos que trabajaste en el semestre, más su bonificación. Se paga junto con tu [liquidación de beneficios sociales](/guias/liquidacion-beneficios-sociales).

## ¿Qué hago si no me pagan a tiempo?

Primero pide el pago por escrito a tu empleador. Si no responde, puedes presentar una denuncia ante **SUNAFIL**, que puede multar a la empresa. El empleador también debe pagarte intereses por el retraso.`,
  },

  // =====================================================================
  {
    slug: "cts-mayo-noviembre-guia",
    titulo: `CTS ${anio}: qué es, cómo se calcula y cuándo te la depositan`,
    resumen:
      "Todo sobre la Compensación por Tiempo de Servicios: fechas de depósito, fórmula con ejemplo, qué pasa en una mype y cuánto puedes retirar.",
    categoria: "cts",
    fechaPublicacion: "2026-11-10",
    fechaActualizacion: "2026-12-01",
    minutosLectura: 7,
    calculadoraRelacionada: "cts",
    contenido: `La **CTS (Compensación por Tiempo de Servicios)** es un beneficio que funciona como un seguro por si te quedas sin trabajo. Tu empleador la deposita dos veces al año en una cuenta CTS a tu nombre, en el banco que tú elijas.

## ¿Cuándo se deposita la CTS?

| Depósito | Periodo que cubre | Fecha límite |
| --- | --- | --- |
| CTS de mayo | 1 de noviembre al 30 de abril | 15 de mayo |
| CTS de noviembre | 1 de mayo al 31 de octubre | 15 de noviembre |

## ¿Quiénes tienen derecho?

- Trabajadores del régimen privado con una jornada de **al menos 4 horas diarias** en promedio.
- Que hayan cumplido **al menos un mes** de servicio.
- En la **pequeña empresa** corresponde la mitad (15 remuneraciones diarias por año).
- En la **microempresa** no corresponde CTS.

## ¿Qué ingresos se consideran?

Tu remuneración computable para la CTS suma:

- Sueldo básico.
- Asignación familiar (${asig}), si la recibes.
- Ingresos regulares, como horas extras o comisiones frecuentes.
- **1/6 de la gratificación** del semestre: la de diciembre para la CTS de mayo, y la de julio para la CTS de noviembre.

## Fórmula de la CTS

> CTS = (remuneración computable ÷ 12 × meses trabajados) + (remuneración computable ÷ 360 × días trabajados)

Si trabajaste el periodo completo, recibes media remuneración computable.

## Ejemplo

Luis gana ${m(cSueldo)}, recibe asignación familiar y trabajó todo el periodo de mayo a octubre. En julio recibió una gratificación de ${m(cRc)}.

| Concepto | Monto |
| --- | --- |
| Sueldo + asignación familiar | ${m(cRc)} |
| 1/6 de la gratificación | ${m(redondear(cSexto))} |
| **Remuneración computable** | **${m(redondear(cComputable))}** |
| CTS (÷ 12 × 6 meses) | **${m(cCts)}** |

## ¿Puedo retirar mi CTS?

Por regla general, puedes retirar libremente el monto que supere **4 remuneraciones brutas**. Además, el Congreso a veces aprueba leyes de retiro extraordinario: revisa si hay alguna vigente antes de ir al banco. Cuando dejas de trabajar, puedes retirar el **100%** presentando la constancia de cese.

## ¿Qué pasa si mi empleador no deposita?

El empleador queda obligado a pagar la CTS con sus intereses, y SUNAFIL puede multarlo. Si renunciaste, la CTS pendiente se paga en tu [liquidación](/liquidacion).`,
  },

  // =====================================================================
  {
    slug: "liquidacion-beneficios-sociales",
    titulo: "Liquidación de beneficios sociales: qué te deben pagar al dejar tu trabajo",
    resumen:
      "Cada concepto de tu liquidación explicado: CTS trunca, gratificación trunca, vacaciones e indemnización. Plazos y qué hacer si no te pagan.",
    categoria: "liquidacion",
    fechaPublicacion: "2026-11-01",
    fechaActualizacion: "2026-12-01",
    minutosLectura: 8,
    calculadoraRelacionada: "liquidacion",
    contenido: `Cuando termina tu relación laboral, ya sea porque renunciaste, te despidieron o venció tu contrato, tu empleador debe pagarte una **liquidación de beneficios sociales**. Es la suma de los beneficios que ganaste y aún no te pagaron.

## ¿En cuánto tiempo deben pagarme?

El pago debe hacerse dentro de las **${PLAZO_PAGO_LIQUIDACION_HORAS} horas** siguientes a tu cese. Además, deben entregarte tu **certificado de trabajo** y la constancia para retirar tu CTS.

## Conceptos que incluye la liquidación

### 1. CTS trunca

Es la CTS desde el último depósito (1 de mayo o 1 de noviembre) hasta tu último día de trabajo. Se calcula por meses y días, igual que la CTS normal.

### 2. Gratificación trunca y su bonificación

La parte proporcional de la gratificación del semestre en curso: remuneración ÷ 6 por cada **mes calendario completo** trabajado, más la bonificación extraordinaria (${bonif} o ${bonifEps}).

Si dejas de trabajar entre el 1 y el 14 de julio, también te deben la gratificación de julio completa del semestre enero – junio.

### 3. Vacaciones truncas

Es el pago proporcional de vacaciones por el tiempo trabajado desde tu último aniversario de ingreso. Necesitas al menos un mes de servicio. En el régimen general equivale a una remuneración por año; en la mype, a media.

### 4. Vacaciones pendientes o no gozadas

Si ganaste vacaciones y no las tomaste, te las deben pagar. Si además ya venció el plazo para gozarlas, te corresponde una **indemnización vacacional** equivalente a una remuneración adicional.

### 5. Indemnización por despido arbitrario

Solo corresponde si te despidieron sin causa justa y ya superaste el periodo de prueba de **${PERIODO_PRUEBA_MESES} meses**.

| Caso | Indemnización | Tope |
| --- | --- | --- |
| Régimen general, plazo indeterminado | ${INDEMNIZACION.general.remuneracionesPorAnio} remuneraciones por año | ${INDEMNIZACION.general.topeRemuneraciones} remuneraciones |
| Contrato a plazo fijo | ${INDEMNIZACION.plazoFijo.remuneracionesPorMes} remuneraciones por cada mes que faltaba | ${INDEMNIZACION.plazoFijo.topeRemuneraciones} remuneraciones |
| Pequeña empresa | ${INDEMNIZACION.pequena.diasPorAnio} remuneraciones diarias por año | ${INDEMNIZACION.pequena.topeDias} días |
| Microempresa | ${INDEMNIZACION.micro.diasPorAnio} remuneraciones diarias por año | ${INDEMNIZACION.micro.topeDias} días |

Si renuncias o termina tu contrato en su fecha, **no** corresponde indemnización.

> Aparte de la liquidación, también te deben el **sueldo de los días trabajados** en tu último mes.

## Si vas a renunciar

La ley pide avisar con **30 días de anticipación** mediante una carta de renuncia. Puedes pedir que te exoneren de ese plazo; si tu empleador no responde en 3 días, se entiende aceptado.

## ¿Qué hago si no me pagan la liquidación?

Pide el pago por escrito, acude a la conciliación gratuita del Ministerio de Trabajo o presenta una denuncia ante SUNAFIL. Tienes hasta **4 años** desde tu cese para reclamar judicialmente. Lee nuestra guía [¿No te pagan tus beneficios?](/guias/que-hacer-si-no-me-pagan-sunafil).`,
  },

  // =====================================================================
  {
    slug: "sueldo-neto-descuentos-afp-onp",
    titulo: `Sueldo neto en Perú ${anio}: descuentos de AFP, ONP y renta`,
    resumen:
      "Por qué recibes menos de lo que dice tu contrato: cuánto descuenta la AFP o la ONP, qué es la renta de 5ta y un ejemplo con números.",
    categoria: "impuestos",
    fechaPublicacion: "2026-12-01",
    minutosLectura: 6,
    calculadoraRelacionada: "sueldo-neto",
    contenido: `Tu **sueldo bruto** es el que figura en tu contrato. Tu **sueldo neto** es lo que realmente llega a tu cuenta después de los descuentos de ley. Aquí te explicamos cada descuento.

## Descuento 1: tu sistema de pensiones

Todo trabajador en planilla aporta a un sistema de pensiones. Puedes estar en uno de dos:

### ONP (sistema público)

Se descuenta el **${pct(P.onpPct)}** de tu remuneración.

### AFP (sistema privado)

El descuento tiene tres partes:

- **${pct(AFP_APORTE_FONDO)}** que va a tu fondo personal.
- **Prima de seguro** (${pct(habitat.primaSeguro)}), que se calcula solo hasta la remuneración máxima asegurable de ${m(AFP_RMA)}.
- **Comisión de la AFP.** Si estás en comisión **por flujo**, se descuenta de tu sueldo: va de ${pct(AFP_TASAS.habitat.comisionFlujo)} a ${pct(AFP_TASAS.profuturo.comisionFlujo)} según la AFP. Si estás en comisión **mixta**, no se descuenta del sueldo, porque se cobra sobre tu fondo.

> EsSalud (9%) **no** se descuenta de tu sueldo: lo paga tu empleador aparte.

## Descuento 2: renta de quinta categoría

Si lo que ganas en el año supera las **${P.deduccionQuintaUit} UIT (${m(DEDUCCION_QUINTA)})**, tu empleador retiene cada mes una parte para el impuesto a la renta. Si ganas menos, no tienes este descuento.

## Ejemplo: sueldo de ${m(nSueldo)} en ONP

| Concepto | Monto |
| --- | --- |
| Sueldo bruto | ${m(nSueldo)} |
| ONP (${pct(P.onpPct)}) | − ${m(nOnp)} |
| Renta de 5ta (promedio mensual) | − ${m(nQuinta)} |
| **Sueldo neto** | **${m(redondear(nSueldo - nOnp - nQuinta))}** |

## ¿Qué ingresos no tienen descuento de AFP u ONP?

Las **gratificaciones** de julio y diciembre, la **CTS** y las **utilidades** no tienen descuento de pensiones. Las gratificaciones sí se consideran para la [renta de 5ta](/guias/renta-quinta-categoria).

## ¿Cómo sé si estoy en AFP u ONP?

Revisa tu boleta de pago: ahí aparece el nombre del sistema y el monto descontado. También puedes consultar en la web de la SBS con tu DNI.`,
  },

  // =====================================================================
  {
    slug: "renta-quinta-categoria",
    titulo: `Renta de quinta categoría ${anio}: cuánto te retienen y cómo se calcula`,
    resumen:
      "La escala del impuesto, la deducción de 7 UIT y cómo tu empleador calcula la retención de cada mes, con un ejemplo completo.",
    categoria: "impuestos",
    fechaPublicacion: "2026-12-01",
    minutosLectura: 8,
    calculadoraRelacionada: "renta-quinta",
    contenido: `La **renta de quinta categoría** es el impuesto que pagas por tu trabajo en planilla. No tienes que hacer trámites: tu empleador lo calcula, te lo **retiene** cada mes de tu sueldo y lo paga a SUNAT.

## ¿Desde cuánto se paga?

Solo pagas si tus ingresos del año superan las **${P.deduccionQuintaUit} UIT**. Con la UIT de ${anio} (${m(P.uit)}), eso es **${m(DEDUCCION_QUINTA)}** al año. Esa parte siempre está libre de impuesto.

## La escala del impuesto

Sobre lo que pasa de las 7 UIT se aplica una escala progresiva: cada tramo paga su propia tasa.

| Renta neta anual | Tasa |
| --- | --- |
| Hasta 5 UIT (${m(5 * P.uit)}) | 8% |
| Más de 5 hasta 20 UIT (${m(20 * P.uit)}) | 14% |
| Más de 20 hasta 35 UIT (${m(35 * P.uit)}) | 17% |
| Más de 35 hasta 45 UIT (${m(45 * P.uit)}) | 20% |
| Más de 45 UIT | 30% |

## Cómo calcula tu empleador la retención

1. **Proyecta tu renta del año:** sueldo × 12 + gratificaciones + otros ingresos.
2. **Resta 7 UIT** (${m(DEDUCCION_QUINTA)}).
3. **Aplica la escala** para obtener el impuesto anual.
4. **Divide según el mes**, restando lo que ya te retuvieron:

| Mes | Cálculo de la retención |
| --- | --- |
| Enero a marzo | Impuesto anual ÷ 12 |
| Abril | (Impuesto − retenciones de enero a marzo) ÷ 9 |
| Mayo a julio | (Impuesto − retenciones de enero a abril) ÷ 8 |
| Agosto | (Impuesto − retenciones de enero a julio) ÷ 5 |
| Setiembre a noviembre | (Impuesto − retenciones de enero a agosto) ÷ 4 |
| Diciembre | Impuesto − retenciones de enero a noviembre |

## Ejemplo: sueldo de ${m(rSueldo)}

| Concepto | Monto |
| --- | --- |
| Sueldos del año (× 12) | ${m(rSueldo * 12)} |
| Gratificaciones con bonificación | ${m(rGrati)} |
| **Renta bruta anual** | **${m(rBruta)}** |
| Menos 7 UIT | − ${m(DEDUCCION_QUINTA)} |
| **Renta neta** | **${m(rNeta)}** |
| 8% sobre ${m(rT1)} | ${m(redondear(rT1 * 0.08))} |
| 14% sobre ${m(rT2)} | ${m(redondear(rT2 * 0.14))} |
| **Impuesto anual** | **${m(redondear(rImpuesto))}** |
| Retención de enero (÷ 12) | ${m(redondear(rImpuesto / 12))} |

## Deducción adicional de hasta 3 UIT

Además de las 7 UIT, puedes deducir **hasta 3 UIT** por gastos pagados con comprobante electrónico, como alquiler de vivienda, consumos en restaurantes y hoteles o servicios de profesionales independientes. Esto se aplica en tu **declaración anual**: si te retuvieron de más, SUNAT te devuelve la diferencia.

## ¿Qué hago si tengo dos empleos?

Debes avisar a uno de tus empleadores para que sume ambos sueldos y calcule bien la retención. Si no, al final del año podrías tener que pagar la diferencia.`,
  },

  // =====================================================================
  {
    slug: "vacaciones-truncas-no-gozadas",
    titulo: "Vacaciones truncas y no gozadas: cuánto te corresponde",
    resumen:
      "Cuántos días de vacaciones te tocan, qué son las vacaciones truncas, qué pasa si no las tomas y cómo se pagan en tu liquidación.",
    categoria: "derechos",
    fechaPublicacion: "2026-12-01",
    minutosLectura: 6,
    calculadoraRelacionada: "liquidacion",
    contenido: `Todo trabajador en planilla tiene derecho a un descanso pagado cada año. Aquí te explicamos cuántos días te corresponden y cómo se pagan cuando no las llegas a tomar.

## ¿Cuántos días de vacaciones me tocan?

| Régimen | Días por año completo |
| --- | --- |
| Régimen general | 30 días calendario |
| Pequeña empresa | 15 días calendario |
| Microempresa | 15 días calendario |

Para ganarlas necesitas cumplir un año de servicios y el **récord vacacional**: haber trabajado un mínimo de días efectivos en ese año. Por ejemplo, 260 días si trabajas 6 días a la semana, o 210 días si trabajas 5 días a la semana.

## ¿Qué son las vacaciones truncas?

Son el pago proporcional de vacaciones cuando dejas de trabajar **antes de completar el año**. Se calculan desde tu último aniversario de ingreso hasta tu cese, y necesitas al menos un mes de servicio.

> Vacaciones truncas = remuneración ÷ 12 × meses + remuneración ÷ 360 × días

En la pequeña empresa y la microempresa se usa media remuneración.

## ¿Qué pasa si no tomo mis vacaciones?

Tienes un año para gozar las vacaciones que ganaste. Si ese plazo vence y no descansaste, tu empleador debe pagarte **tres conceptos**:

1. La remuneración por el trabajo que hiciste.
2. La remuneración por el descanso que no tomaste.
3. Una **indemnización vacacional** equivalente a una remuneración.

## ¿Puedo vender parte de mis vacaciones?

Sí. Puedes acordar por escrito con tu empleador **reducir tus vacaciones de 30 a 15 días**, recibiendo un pago adicional por los días que no descansas.

## Vacaciones en tu liquidación

Si dejas tu trabajo, tu liquidación debe incluir las vacaciones truncas y cualquier vacación pendiente o no gozada. Puedes calcular todo junto con nuestra [calculadora de liquidación](/liquidacion).`,
  },

  // =====================================================================
  {
    slug: "que-hacer-si-no-me-pagan-sunafil",
    titulo: "¿No te pagan tus beneficios? Qué hacer y cómo denunciar en SUNAFIL",
    resumen:
      "Pasos para reclamar tu gratificación, CTS o liquidación: carta al empleador, conciliación gratuita, denuncia en SUNAFIL y plazos para demandar.",
    categoria: "derechos",
    fechaPublicacion: "2026-12-01",
    minutosLectura: 5,
    calculadoraRelacionada: "liquidacion",
    contenido: `Si tu empleador no te pagó la gratificación, no depositó tu CTS o no te dio tu liquidación, tienes varias opciones gratuitas para reclamar. Te las ordenamos de la más sencilla a la más formal.

## Antes de empezar: calcula cuánto te deben

Usa nuestras calculadoras de [gratificación](/gratificacion), [CTS](/cts) o [liquidación](/liquidacion) para tener una cifra clara. Guarda tus **boletas de pago**, tu contrato y cualquier correo o mensaje con tu empleador: te servirán como prueba.

## Paso 1: pide el pago por escrito

Envía una carta o un correo a tu empleador pidiendo el pago, con el monto y el concepto. Muchas veces se soluciona aquí. Guarda una copia con la fecha de entrega.

## Paso 2: conciliación en el Ministerio de Trabajo

El **Ministerio de Trabajo** ofrece un servicio gratuito de conciliación administrativa. Te citan junto con tu empleador para llegar a un acuerdo de pago con un conciliador. Si llegan a un acuerdo, el acta es obligatoria.

## Paso 3: denuncia ante SUNAFIL

La **SUNAFIL** (Superintendencia Nacional de Fiscalización Laboral) puede inspeccionar a la empresa, ordenar el pago y ponerle multas. Puedes presentar la denuncia de forma **virtual** desde su página web, y puedes pedir que tu identidad sea reservada.

## Paso 4: demanda judicial

Si nada funciona, puedes demandar ante el Poder Judicial. En reclamos de montos pequeños puedes presentarte sin abogado; para montos mayores es recomendable contar con uno. Tienes un plazo de **4 años** desde el día siguiente a tu cese para reclamar tus beneficios.

> Esta guía es informativa y no reemplaza la asesoría de un abogado laboralista.`,
  },
];

export const CATEGORIAS_GUIA: Record<Guia["categoria"], { etiqueta: string; clase: string }> = {
  gratificacion: { etiqueta: "Gratificación", clase: "bg-emerald-50 text-emerald-700" },
  cts: { etiqueta: "CTS", clase: "bg-sky-50 text-sky-700" },
  liquidacion: { etiqueta: "Liquidación", clase: "bg-violet-50 text-violet-700" },
  impuestos: { etiqueta: "Impuestos y descuentos", clase: "bg-rose-50 text-rose-700" },
  derechos: { etiqueta: "Derechos", clase: "bg-amber-50 text-amber-800" },
};

export function obtenerGuia(slug: string): Guia | undefined {
  return GUIAS.find((g) => g.slug === slug);
}

/** Guías relacionadas: misma calculadora o categoría, sin repetir la actual. */
export function guiasRelacionadas(guia: Guia, cantidad = 3): Guia[] {
  return GUIAS.filter((g) => g.slug !== guia.slug)
    .sort((a, b) => {
      const pa = (a.calculadoraRelacionada === guia.calculadoraRelacionada ? 2 : 0) + (a.categoria === guia.categoria ? 1 : 0);
      const pb = (b.calculadoraRelacionada === guia.calculadoraRelacionada ? 2 : 0) + (b.categoria === guia.categoria ? 1 : 0);
      return pb - pa;
    })
    .slice(0, cantidad);
}

/** Guías de una calculadora (para enlazarlas desde su página). */
export function guiasDeCalculadora(slug: string): Guia[] {
  return GUIAS.filter((g) => g.calculadoraRelacionada === slug);
}
