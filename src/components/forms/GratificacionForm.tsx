"use client";

import { useState } from "react";
import { Controller, useWatch } from "react-hook-form";
import { ChevronDown, Plus } from "lucide-react";

import { CalculatorWorkspace } from "@/components/calculadora/CalculatorWorkspace";
import { DateInput } from "@/components/calculadora/DateInput";
import { FormField, FormSection } from "@/components/calculadora/FormField";
import { MoneyInput } from "@/components/calculadora/MoneyInput";
import { RegimenSelector } from "@/components/calculadora/RegimenSelector";
import { ResultCard } from "@/components/calculadora/ResultCard";
import { SegmentedControl } from "@/components/calculadora/SegmentedControl";
import { SwitchField } from "@/components/calculadora/SwitchField";
import { useCalculadora } from "@/components/calculadora/useCalculadora";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { calcularGratificacion } from "@/lib/calculos/gratificacion";
import { formatearMonto } from "@/lib/format";
import { ASIGNACION_FAMILIAR, PARAMETROS } from "@/lib/parametros/parametros";
import { gratificacionSchema, type GratificacionFormValues } from "@/lib/schemas/gratificacion";
import { cn } from "@/lib/utils";
import { OPCIONES_ANIO, OPCIONES_SEGURO } from "./opciones";

const INICIALES: GratificacionFormValues = {
  regimen: "general",
  periodo: "diciembre",
  anio: String(PARAMETROS.anio),
  sueldoBasico: undefined,
  tieneAsignacionFamiliar: false,
  promedioHorasExtras: undefined,
  promedioComisiones: undefined,
  fechaIngreso: "",
  ceso: false,
  fechaCese: "",
  seguro: "essalud",
};

export function GratificacionForm() {
  const { form, estado, onSubmit, limpiar, refResultado } = useCalculadora({
    esquema: gratificacionSchema,
    valoresIniciales: INICIALES,
    clave: "gratificacion",
    calcular: calcularGratificacion,
  });
  const { register, control, formState: { errors } } = form;
  const [otros, setOtros] = useState(false);
  const ceso = useWatch({ control, name: "ceso" });

  return (
    <CalculatorWorkspace
      onSubmit={onSubmit}
      onLimpiar={limpiar}
      refResultado={refResultado}
      resultado={<ResultCard estado={estado} titulo="Gratificación" />}
      formulario={
        <>
          <FormSection numero={1} titulo="Tu régimen">
            <div className="grid gap-4 sm:grid-cols-[1fr_auto]">
              <FormField id="periodo" etiqueta="Gratificación de">
                {(a) => (
                  <Controller
                    control={control}
                    name="periodo"
                    render={({ field }) => (
                      <SegmentedControl
                        id={a.id}
                        ariaLabel="Periodo de gratificación"
                        value={field.value}
                        onChange={field.onChange}
                        opciones={[
                          { valor: "julio", etiqueta: "Julio", detalle: "Ene – Jun" },
                          { valor: "diciembre", etiqueta: "Diciembre", detalle: "Jul – Dic" },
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
            <FormField
              id="regimen"
              etiqueta="Régimen laboral"
              ayudaAmpliada="Si tu empresa está inscrita en el REMYPE puede ser pequeña o microempresa. Si no sabes, elige régimen general."
              error={errors.regimen?.message}
            >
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
            <FormField
              id="sueldoBasico"
              etiqueta="Sueldo básico mensual"
              ayuda="El monto bruto de tu boleta, antes de descuentos."
              ayudaAmpliada="Es tu remuneración fija mensual. No incluyas la asignación familiar: se agrega abajo."
              error={errors.sueldoBasico?.message}
            >
              {(a) => <MoneyInput {...a} {...register("sueldoBasico", { valueAsNumber: true })} />}
            </FormField>
            <Controller
              control={control}
              name="tieneAsignacionFamiliar"
              render={({ field }) => (
                <SwitchField
                  id="tieneAsignacionFamiliar"
                  etiqueta="¿Tienes hijos menores de 18 años?"
                  ayuda={`Suma la asignación familiar de ${formatearMonto(ASIGNACION_FAMILIAR)}.`}
                  ayudaAmpliada="También aplica si tus hijos son mayores de 18 y siguen estudios superiores."
                  checked={field.value}
                  onChange={field.onChange}
                />
              )}
            />
            <div>
              <button
                type="button"
                onClick={() => setOtros((v) => !v)}
                aria-expanded={otros}
                aria-controls="otros-ingresos"
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-md text-sm font-semibold text-primary hover:underline"
              >
                {otros ? <ChevronDown className="size-4" aria-hidden="true" /> : <Plus className="size-4" aria-hidden="true" />}
                Agregar otros ingresos
              </button>
              <div id="otros-ingresos" className={cn("mt-4 grid gap-4 sm:grid-cols-2", !otros && "hidden")}>
                <FormField id="promedioHorasExtras" etiqueta="Promedio de horas extras" opcional ayuda="Si las recibiste en al menos 3 meses del semestre." error={errors.promedioHorasExtras?.message}>
                  {(a) => <MoneyInput {...a} {...register("promedioHorasExtras", { valueAsNumber: true })} />}
                </FormField>
                <FormField id="promedioComisiones" etiqueta="Promedio de comisiones" opcional ayuda="Promedio mensual de comisiones regulares." error={errors.promedioComisiones?.message}>
                  {(a) => <MoneyInput {...a} {...register("promedioComisiones", { valueAsNumber: true })} />}
                </FormField>
              </div>
            </div>
            <FormField
              id="seguro"
              etiqueta="Seguro de salud"
              ayudaAmpliada="Define la bonificación extraordinaria: 9% con EsSalud y 6.75% con EPS."
            >
              {(a) => (
                <Controller
                  control={control}
                  name="seguro"
                  render={({ field }) => (
                    <SegmentedControl id={a.id} ariaLabel="Seguro de salud" value={field.value} onChange={field.onChange} opciones={OPCIONES_SEGURO} />
                  )}
                />
              )}
            </FormField>
          </FormSection>

          <FormSection numero={3} titulo="Tus fechas">
            <FormField id="fechaIngreso" etiqueta="Fecha de ingreso" ayuda="El día que empezaste a trabajar en la empresa." error={errors.fechaIngreso?.message}>
              {(a) => <DateInput {...a} {...register("fechaIngreso")} />}
            </FormField>
            <Controller
              control={control}
              name="ceso"
              render={({ field }) => (
                <SwitchField
                  id="ceso"
                  etiqueta="¿Dejaste de trabajar en este semestre?"
                  ayuda="Si renunciaste o te despidieron antes del fin del semestre."
                  checked={field.value}
                  onChange={field.onChange}
                />
              )}
            />
            {ceso && (
              <FormField id="fechaCese" etiqueta="Fecha de cese" error={errors.fechaCese?.message}>
                {(a) => <DateInput {...a} {...register("fechaCese")} />}
              </FormField>
            )}
          </FormSection>
        </>
      }
    />
  );
}
