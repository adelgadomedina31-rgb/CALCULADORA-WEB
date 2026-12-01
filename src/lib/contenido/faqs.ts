import { AFP_TASAS, ASIGNACION_FAMILIAR, PARAMETROS } from "@/lib/parametros/parametros";
import { formatearMonto, formatearPorcentaje } from "@/lib/format";
import type { PreguntaFrecuente } from "@/types";

const rmv = formatearMonto(PARAMETROS.rmv);
const asignacion = formatearMonto(ASIGNACION_FAMILIAR);
const bonif = formatearPorcentaje(PARAMETROS.bonifExtraordinariaEssalud);
const bonifEps = formatearPorcentaje(PARAMETROS.bonifExtraordinariaEps);

export const FAQS: PreguntaFrecuente[] = [
  // ---------- Generales ----------
  {
    calculadora: "general",
    pregunta: "¿Las calculadoras son gratuitas?",
    respuesta:
      "Sí. Puedes usar todas las calculadoras gratis y ver tu resultado al instante. Más adelante podrás descargar un reporte detallado en PDF.",
  },
  {
    calculadora: "general",
    pregunta: "¿Los resultados son oficiales?",
    respuesta:
      "No. Son cálculos referenciales basados en la normativa vigente. No reemplazan la asesoría de un abogado o contador.",
  },
  {
    calculadora: "general",
    pregunta: "¿Para qué régimen laboral sirven?",
    respuesta:
      "Para trabajadores del régimen privado: régimen general, pequeña empresa y microempresa.",
  },
  {
    calculadora: "general",
    pregunta: "¿Guardan mis datos?",
    respuesta:
      "No enviamos tus datos a ningún servidor. Solo se guardan en tu propio navegador para que no los pierdas al recargar la página.",
  },
  {
    calculadora: "general",
    pregunta: "¿Cada cuánto se actualizan los valores legales?",
    respuesta: `Cada vez que cambia la RMV, la UIT u otra tasa. Hoy la RMV es ${rmv} y la UIT es ${formatearMonto(PARAMETROS.uit)}.`,
  },

  // ---------- Gratificación ----------
  {
    calculadora: "gratificacion",
    pregunta: "¿Cuándo se paga la gratificación?",
    respuesta: "La de julio se paga hasta el 15 de julio y la de diciembre hasta el 15 de diciembre.",
  },
  {
    calculadora: "gratificacion",
    pregunta: "¿Qué es la bonificación extraordinaria?",
    respuesta: `Es un monto adicional igual al aporte que la empresa haría a EsSalud: ${bonif} de la gratificación (o ${bonifEps} si estás en EPS).`,
  },
  {
    calculadora: "gratificacion",
    pregunta: "¿Me corresponde si entré a mitad del semestre?",
    respuesta: "Sí, de forma proporcional por cada mes completo trabajado en el semestre.",
  },
  {
    calculadora: "gratificacion",
    pregunta: "¿En la microempresa hay gratificación?",
    respuesta: "No. En la microempresa no corresponde gratificación. En la pequeña empresa es media remuneración.",
  },
  {
    calculadora: "gratificacion",
    pregunta: "¿La gratificación tiene descuentos de AFP u ONP?",
    respuesta: "No. La gratificación no tiene descuentos de AFP, ONP ni EsSalud. Por eso se paga la bonificación extraordinaria. Sí se considera para el cálculo de la renta de 5ta.",
  },
  {
    calculadora: "gratificacion",
    pregunta: "¿Las horas extras suman a la gratificación?",
    respuesta: "Sí, si las recibiste en al menos 3 meses del semestre. En ese caso se suma el promedio mensual a tu remuneración computable.",
  },
  {
    calculadora: "gratificacion",
    pregunta: "¿Qué pasa si me pagan la gratificación tarde?",
    respuesta: "Tu empleador debe pagarte intereses por el retraso y SUNAFIL puede multarlo. Primero pide el pago por escrito y, si no responde, presenta una denuncia.",
  },

  // ---------- CTS ----------
  {
    calculadora: "cts",
    pregunta: "¿Cuándo se deposita la CTS?",
    respuesta: "Hasta el 15 de mayo (periodo noviembre – abril) y hasta el 15 de noviembre (periodo mayo – octubre).",
  },
  {
    calculadora: "cts",
    pregunta: "¿Qué ingresos se consideran para la CTS?",
    respuesta: `Tu sueldo básico, la asignación familiar (${asignacion}), los ingresos regulares y 1/6 de la última gratificación.`,
  },
  {
    calculadora: "cts",
    pregunta: "¿Puedo retirar mi CTS?",
    respuesta: "Depende de las normas vigentes de libre disponibilidad. Lo detallaremos en la guía de CTS.",
  },
  {
    calculadora: "cts",
    pregunta: "¿Qué pasa si mi empleador no deposita?",
    respuesta: "Puedes presentar una denuncia ante SUNAFIL. El empleador debe pagar además los intereses.",
  },
  {
    calculadora: "cts",
    pregunta: "¿Cuánto recibo de CTS si trabajé todo el periodo?",
    respuesta: "Aproximadamente media remuneración: tu sueldo más la asignación familiar y 1/6 de tu última gratificación, dividido entre 12 y multiplicado por 6 meses.",
  },
  {
    calculadora: "cts",
    pregunta: "¿Me corresponde CTS si trabajo medio tiempo?",
    respuesta: "Solo si tu jornada es de al menos 4 horas diarias en promedio. Si trabajas menos, no corresponde CTS.",
  },

  // ---------- Liquidación ----------
  {
    calculadora: "liquidacion",
    pregunta: "¿Qué incluye la liquidación de beneficios sociales?",
    respuesta: "CTS trunca, gratificación trunca con su bonificación, vacaciones truncas, vacaciones no gozadas e indemnización si corresponde.",
  },
  {
    calculadora: "liquidacion",
    pregunta: "¿En cuánto tiempo deben pagarme?",
    respuesta: "El empleador debe pagar la liquidación dentro de las 48 horas siguientes al cese.",
  },
  {
    calculadora: "liquidacion",
    pregunta: "¿Si renuncio me pagan indemnización?",
    respuesta: "No. La indemnización solo corresponde en caso de despido arbitrario.",
  },
  {
    calculadora: "liquidacion",
    pregunta: "¿Qué son las vacaciones truncas?",
    respuesta: "Es el pago proporcional de vacaciones por el tiempo trabajado desde tu último año completo de servicios.",
  },
  {
    calculadora: "liquidacion",
    pregunta: "¿Cuánto es la indemnización por despido arbitrario?",
    respuesta: "En el régimen general es 1.5 remuneraciones por cada año trabajado, con un tope de 12 remuneraciones. En la pequeña empresa son 20 remuneraciones diarias por año (tope 120) y en la microempresa 10 (tope 90).",
  },
  {
    calculadora: "liquidacion",
    pregunta: "¿Puedo retirar toda mi CTS cuando dejo de trabajar?",
    respuesta: "Sí. Al terminar tu relación laboral puedes retirar el 100% de tu CTS presentando la constancia de cese que te da tu empleador.",
  },

  // ---------- Sueldo neto ----------
  {
    calculadora: "sueldo-neto",
    pregunta: "¿Qué descuentos tiene mi sueldo?",
    respuesta: "El aporte a tu sistema de pensiones (ONP o AFP) y, si ganas lo suficiente, la retención de renta de 5ta categoría.",
  },
  {
    calculadora: "sueldo-neto",
    pregunta: "¿Cuánto descuenta la ONP?",
    respuesta: `La ONP descuenta el ${formatearPorcentaje(PARAMETROS.onpPct)} de tu remuneración.`,
  },
  {
    calculadora: "sueldo-neto",
    pregunta: "¿Cuánto descuenta la AFP?",
    respuesta: `El 10% va a tu fondo, más la prima de seguro (${formatearPorcentaje(AFP_TASAS.habitat.primaSeguro)}) y, si estás en comisión por flujo, la comisión de tu AFP (entre ${formatearPorcentaje(AFP_TASAS.habitat.comisionFlujo)} y ${formatearPorcentaje(AFP_TASAS.profuturo.comisionFlujo)}). En comisión mixta no se descuenta comisión del sueldo.`,
  },
  {
    calculadora: "sueldo-neto",
    pregunta: "¿EsSalud se descuenta de mi sueldo?",
    respuesta: "No. EsSalud lo paga tu empleador aparte; no se descuenta de tu sueldo.",
  },
  {
    calculadora: "sueldo-neto",
    pregunta: "¿Qué es la comisión mixta de la AFP?",
    respuesta: "Es una forma de cobro donde la AFP no descuenta comisión de tu sueldo, sino un porcentaje anual sobre el saldo de tu fondo. Desde 2013 es la modalidad por defecto para los nuevos afiliados.",
  },
  {
    calculadora: "sueldo-neto",
    pregunta: "¿La asignación familiar tiene descuentos?",
    respuesta: "Sí. La asignación familiar forma parte de tu remuneración, así que se le aplica el descuento de AFP u ONP y se considera para la renta de 5ta.",
  },

  // ---------- Renta de 5ta ----------
  {
    calculadora: "renta-quinta",
    pregunta: "¿Desde cuánto se paga renta de 5ta?",
    respuesta: `Cuando tus ingresos del año superan las ${PARAMETROS.deduccionQuintaUit} UIT (${formatearMonto(PARAMETROS.uit * PARAMETROS.deduccionQuintaUit)}).`,
  },
  {
    calculadora: "renta-quinta",
    pregunta: "¿Qué es la UIT?",
    respuesta: `Es la Unidad Impositiva Tributaria. En ${PARAMETROS.anio} equivale a ${formatearMonto(PARAMETROS.uit)}.`,
  },
  {
    calculadora: "renta-quinta",
    pregunta: "¿Puedo deducir gastos adicionales?",
    respuesta: "Sí, hasta 3 UIT adicionales por ciertos gastos (alquiler, restaurantes, etc.). Lo veremos en una próxima versión.",
  },
  {
    calculadora: "renta-quinta",
    pregunta: "¿Quién retiene el impuesto?",
    respuesta: "Tu empleador lo retiene cada mes de tu sueldo y lo paga a SUNAT.",
  },
  {
    calculadora: "renta-quinta",
    pregunta: "¿Por qué me retienen montos distintos cada mes?",
    respuesta: "Porque la ley divide el impuesto del año de forma distinta según el mes (entre 12, 9, 8, 5 o 4) y descuenta lo ya retenido. Además, el cálculo se ajusta si cambian tus ingresos.",
  },
  {
    calculadora: "renta-quinta",
    pregunta: "¿Puedo recuperar lo que me retuvieron de más?",
    respuesta: "Sí. Si te retuvieron más de lo que correspondía, por ejemplo porque tienes gastos deducibles de hasta 3 UIT, SUNAT te devuelve la diferencia después de la declaración anual.",
  },
];

export function faqsDe(calculadora: string): PreguntaFrecuente[] {
  return FAQS.filter((f) => f.calculadora === calculadora);
}
