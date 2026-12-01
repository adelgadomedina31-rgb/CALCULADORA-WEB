"use client";

import { Controller, useWatch } from "react-hook-form";

import { CalculatorWorkspace } from "@/components/calculadora/CalculatorWorkspace";
import { FormField, FormSection } from "@/components/calculadora/FormField";
import { MoneyInput } from "@/components/calculadora/MoneyInput";
import { ResultCard } from "@/components/calculadora/ResultCard";
import { useCalculadora } from "@/components/calculadora/useCalculadora";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { calcularRentaQuinta, retencionesQueSeRestan } from "@/lib/calculos/renta-quinta";
import { formatearMonto } from "@/lib/format";
import { DEDUCCION_QUINTA, PARAMETROS } from "@/lib/parametros/parametros";
import { rentaQuintaSchema, type RentaQuintaFormValues } from "@/lib/schemas/renta-quinta";
import { OPCIONES_MES } from "./opciones";

const INICIALES: RentaQuintaFormValues = {
  sueldoMensual: undefined,
  mesActual: "",
  gratificacionesAnio: undefined,
  otrosIngresosAnio: 0,
  retencionesPrevias: 0,
};

export function RentaQuintaForm() {
  const { form, estado, onSubmit, limpiar, refResultado } = useCalculadora({
    esquema: rentaQuintaSchema,
    valoresIniciales: INICIALES,
    clave: "renta-quinta",
    calcular: calcularRentaQuinta,
  });
  const { register, control, formState: { errors } } = form;
  const mes = useWatch({ control, name: "mesActual" });

  return (
    <CalculatorWorkspace
      onSubmit={onSubmit}
      onLimpiar={limpiar}
      refResultado={refResultado}
      resultado={<ResultCard estado={estado} titulo="Renta de 5ta" />}
      formulario={
        <>
          <FormSection numero={1} titulo="Tu remuneración">
            <div className="grid gap-4 sm:grid-cols-2">
              <FormField id="sueldoMensual" etiqueta="Sueldo mensual" ayuda="Tu sueldo bruto actual." error={errors.sueldoMensual?.message}>
                {(a) => <MoneyInput {...a} {...register("sueldoMensual", { valueAsNumber: true })} />}
              </FormField>
              <FormField id="mesActual" etiqueta="Mes del cálculo" ayuda="El mes para el que quieres saber la retención." error={errors.mesActual?.message}>
                {(a) => (
                  <Controller
                    control={control}
                    name="mesActual"
                    render={({ field }) => (
                      <Select value={field.value} onValueChange={field.onChange}>
                        <SelectTrigger {...a}>
                          <SelectValue placeholder="Elige el mes" />
                        </SelectTrigger>
                        <SelectContent>
                          {OPCIONES_MES.map((m) => (
                            <SelectItem key={m.valor} value={m.valor}>{m.etiqueta}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    )}
                  />
                )}
              </FormField>
            </div>
          </FormSection>

          <FormSection numero={2} titulo="Tus ingresos del año">
            <FormField
              id="gratificacionesAnio"
              etiqueta="Gratificaciones del año"
              ayuda="Suma de julio y diciembre, incluida la bonificación extraordinaria."
              ayudaAmpliada="Si aún no las recibes, ingresa lo que esperas recibir: por lo general dos sueldos más la bonificación. Puedes calcularlas con la calculadora de gratificación."
              error={errors.gratificacionesAnio?.message}
            >
              {(a) => <MoneyInput {...a} {...register("gratificacionesAnio", { valueAsNumber: true })} />}
            </FormField>
            <FormField id="otrosIngresosAnio" etiqueta="Otros ingresos del año" ayuda="Bonos, utilidades u otros pagos afectos." error={errors.otrosIngresosAnio?.message}>
              {(a) => <MoneyInput {...a} {...register("otrosIngresosAnio", { valueAsNumber: true })} />}
            </FormField>
            <FormField
              id="retencionesPrevias"
              etiqueta="Retenciones previas"
              ayuda={mes ? retencionesQueSeRestan(Number(mes)) : "Lo que ya te retuvieron este año (según el mes elegido)."}
              ayudaAmpliada={`Solo pagas renta de 5ta si tus ingresos del año superan ${PARAMETROS.deduccionQuintaUit} UIT (${formatearMonto(DEDUCCION_QUINTA)}).`}
              error={errors.retencionesPrevias?.message}
            >
              {(a) => <MoneyInput {...a} {...register("retencionesPrevias", { valueAsNumber: true })} />}
            </FormField>
          </FormSection>
        </>
      }
    />
  );
}
