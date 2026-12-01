"use client";

import { Controller, useWatch } from "react-hook-form";
import { Wand2 } from "lucide-react";
import { toast } from "sonner";

import { CalculatorWorkspace } from "@/components/calculadora/CalculatorWorkspace";
import { DateInput } from "@/components/calculadora/DateInput";
import { FormField, FormSection } from "@/components/calculadora/FormField";
import { MoneyInput } from "@/components/calculadora/MoneyInput";
import { RegimenSelector } from "@/components/calculadora/RegimenSelector";
import { ResultCard } from "@/components/calculadora/ResultCard";
import { SegmentedControl } from "@/components/calculadora/SegmentedControl";
import { SwitchField } from "@/components/calculadora/SwitchField";
import { useCalculadora } from "@/components/calculadora/useCalculadora";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { calcularCts, estimarUltimaGratificacion } from "@/lib/calculos/cts";
import { formatearMonto } from "@/lib/format";
import { ASIGNACION_FAMILIAR, PARAMETROS } from "@/lib/parametros/parametros";
import { ctsSchema, type CtsFormValues } from "@/lib/schemas/cts";
import { OPCIONES_ANIO } from "./opciones";

const INICIALES: CtsFormValues = {
  regimen: "general",
  periodo: "noviembre",
  anio: String(PARAMETROS.anio),
  sueldoBasico: undefined,
  tieneAsignacionFamiliar: false,
  ultimaGratificacion: undefined,
  promedioOtrosIngresos: undefined,
  fechaIngreso: "",
};

export function CtsForm() {
  const { form, estado, onSubmit, limpiar, refResultado } = useCalculadora({
    esquema: ctsSchema,
    valoresIniciales: INICIALES,
    clave: "cts",
    calcular: calcularCts,
  });
  const { register, control, setValue, formState: { errors } } = form;
  const [sueldo, asignacion, otros, regimen] = useWatch({
    control,
    name: ["sueldoBasico", "tieneAsignacionFamiliar", "promedioOtrosIngresos", "regimen"],
  });

  const autocompletar = () => {
    const s = typeof sueldo === "number" && !Number.isNaN(sueldo) ? sueldo : 0;
    if (s <= 0) {
      toast.info("Primero ingresa tu sueldo básico");
      return;
    }
    const monto = estimarUltimaGratificacion({
      sueldoBasico: s,
      tieneAsignacionFamiliar: asignacion,
      promedioComisiones: typeof otros === "number" && !Number.isNaN(otros) ? otros : 0,
      regimen,
    });
    setValue("ultimaGratificacion", monto, { shouldValidate: true, shouldDirty: true });
    toast.success(`Gratificación estimada: ${formatearMonto(monto)}`);
  };

  return (
    <CalculatorWorkspace
      onSubmit={onSubmit}
      onLimpiar={limpiar}
      refResultado={refResultado}
      resultado={<ResultCard estado={estado} titulo="CTS" />}
      formulario={
        <>
          <FormSection numero={1} titulo="Tu régimen">
            <div className="grid gap-4 sm:grid-cols-[1fr_auto]">
              <FormField id="periodo" etiqueta="Depósito de">
                {(a) => (
                  <Controller
                    control={control}
                    name="periodo"
                    render={({ field }) => (
                      <SegmentedControl
                        id={a.id}
                        ariaLabel="Periodo de CTS"
                        value={field.value}
                        onChange={field.onChange}
                        opciones={[
                          { valor: "mayo", etiqueta: "Mayo", detalle: "Nov – Abr" },
                          { valor: "noviembre", etiqueta: "Noviembre", detalle: "May – Oct" },
                        ]}
                      />
                    )}
                  />
                )}
              </FormField>
              <FormField id="anio" etiqueta="Año" error={errors.anio?.message}>
                {(a) => (
                  <Controller
                    control={control}
                    name="anio"
                    render={({ field }) => (
                      <Select value={field.value} onValueChange={field.onChange}>
                        <SelectTrigger {...a} className="h-[52px] sm:w-28">
                          <SelectValue placeholder="Año" />
                        </SelectTrigger>
                        <SelectContent>
                          {OPCIONES_ANIO.map((o) => (
                            <SelectItem key={o.valor} value={o.valor}>{o.etiqueta}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    )}
                  />
                )}
              </FormField>
            </div>
            <FormField id="regimen" etiqueta="Régimen laboral" ayudaAmpliada="En la microempresa no corresponde CTS. En la pequeña empresa es la mitad." error={errors.regimen?.message}>
              {(a) => (
                <Controller
                  control={control}
                  name="regimen"
                  render={({ field }) => <RegimenSelector id={a.id} value={field.value} onChange={field.onChange} />}
                />
              )}
            </FormField>
          </FormSection>

          <FormSection numero={2} titulo="Tu remuneración">
            <FormField id="sueldoBasico" etiqueta="Sueldo básico mensual" ayuda="El monto bruto de tu boleta." error={errors.sueldoBasico?.message}>
              {(a) => <MoneyInput {...a} {...register("sueldoBasico", { valueAsNumber: true })} />}
            </FormField>
            <Controller
              control={control}
              name="tieneAsignacionFamiliar"
              render={({ field }) => (
                <SwitchField
                  id="tieneAsignacionFamiliar"
                  etiqueta="¿Recibes asignación familiar?"
                  ayuda={`Suma ${formatearMonto(ASIGNACION_FAMILIAR)} a tu remuneración.`}
                  checked={field.value}
                  onChange={field.onChange}
                />
              )}
            />
            <FormField
              id="ultimaGratificacion"
              etiqueta="Monto de tu última gratificación"
              ayuda="Se suma 1/6 de este monto a tu remuneración computable."
              ayudaAmpliada="Para la CTS de mayo usa la gratificación de diciembre; para la de noviembre, la de julio. No incluyas la bonificación extraordinaria."
              error={errors.ultimaGratificacion?.message}
            >
              {(a) => (
                <div className="flex flex-col gap-2 sm:flex-row">
                  <div className="flex-1">
                    <MoneyInput {...a} {...register("ultimaGratificacion", { valueAsNumber: true })} />
                  </div>
                  <Button type="button" variant="outline" className="h-11" onClick={autocompletar}>
                    <Wand2 aria-hidden="true" />
                    Calcular automáticamente
                  </Button>
                </div>
              )}
            </FormField>
            <FormField id="promedioOtrosIngresos" etiqueta="Promedio de otros ingresos" opcional ayuda="Horas extras o comisiones regulares." error={errors.promedioOtrosIngresos?.message}>
              {(a) => <MoneyInput {...a} {...register("promedioOtrosIngresos", { valueAsNumber: true })} />}
            </FormField>
          </FormSection>

          <FormSection numero={3} titulo="Tus fechas">
            <FormField id="fechaIngreso" etiqueta="Fecha de ingreso" ayuda="El día que empezaste a trabajar en la empresa." error={errors.fechaIngreso?.message}>
              {(a) => <DateInput {...a} {...register("fechaIngreso")} />}
            </FormField>
          </FormSection>
        </>
      }
    />
  );
}
