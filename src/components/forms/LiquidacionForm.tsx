"use client";

import { Controller, useWatch } from "react-hook-form";

import { CalculatorWorkspace } from "@/components/calculadora/CalculatorWorkspace";
import { DateInput } from "@/components/calculadora/DateInput";
import { FormField, FormSection } from "@/components/calculadora/FormField";
import { MoneyInput, NumberInput } from "@/components/calculadora/MoneyInput";
import { RegimenSelector } from "@/components/calculadora/RegimenSelector";
import { ResultCard } from "@/components/calculadora/ResultCard";
import { SegmentedControl } from "@/components/calculadora/SegmentedControl";
import { SwitchField } from "@/components/calculadora/SwitchField";
import { useCalculadora } from "@/components/calculadora/useCalculadora";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { calcularLiquidacion } from "@/lib/calculos/liquidacion";
import { formatearMonto } from "@/lib/format";
import { ASIGNACION_FAMILIAR } from "@/lib/parametros/parametros";
import { liquidacionSchema, type LiquidacionFormValues } from "@/lib/schemas/liquidacion";
import { OPCIONES_SEGURO } from "./opciones";

const MOTIVOS = [
  { valor: "renuncia", etiqueta: "Renuncia voluntaria" },
  { valor: "despido_arbitrario", etiqueta: "Despido arbitrario" },
  { valor: "fin_contrato", etiqueta: "Fin de contrato" },
  { valor: "mutuo_acuerdo", etiqueta: "Mutuo acuerdo" },
] as const;

const INICIALES: LiquidacionFormValues = {
  regimen: "general",
  fechaIngreso: "",
  fechaCese: "",
  motivo: "renuncia",
  tipoContrato: "indeterminado",
  fechaFinContrato: "",
  sueldoBasico: undefined,
  tieneAsignacionFamiliar: false,
  diasVacacionesPendientes: 0,
  seguro: "essalud",
};

export function LiquidacionForm() {
  const { form, estado, onSubmit, limpiar, refResultado } = useCalculadora({
    esquema: liquidacionSchema,
    valoresIniciales: INICIALES,
    clave: "liquidacion",
    calcular: calcularLiquidacion,
  });
  const { register, control, formState: { errors } } = form;
  const tipoContrato = useWatch({ control, name: "tipoContrato" });

  return (
    <CalculatorWorkspace
      onSubmit={onSubmit}
      onLimpiar={limpiar}
      refResultado={refResultado}
      resultado={<ResultCard estado={estado} titulo="Liquidación" />}
      formulario={
        <>
          <FormSection numero={1} titulo="Tu régimen">
            <FormField id="regimen" etiqueta="Régimen laboral" error={errors.regimen?.message}>
              {(a) => (
                <Controller
                  control={control}
                  name="regimen"
                  render={({ field }) => <RegimenSelector id={a.id} value={field.value} onChange={field.onChange} />}
                />
              )}
            </FormField>
            <div className="grid gap-4 sm:grid-cols-2">
              <FormField id="motivo" etiqueta="Motivo de cese" ayudaAmpliada="La indemnización solo corresponde en caso de despido arbitrario." error={errors.motivo?.message}>
                {(a) => (
                  <Controller
                    control={control}
                    name="motivo"
                    render={({ field }) => (
                      <Select value={field.value} onValueChange={field.onChange}>
                        <SelectTrigger {...a}>
                          <SelectValue placeholder="Elige el motivo" />
                        </SelectTrigger>
                        <SelectContent>
                          {MOTIVOS.map((m) => (
                            <SelectItem key={m.valor} value={m.valor}>{m.etiqueta}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    )}
                  />
                )}
              </FormField>
              <FormField id="tipoContrato" etiqueta="Tipo de contrato">
                {(a) => (
                  <Controller
                    control={control}
                    name="tipoContrato"
                    render={({ field }) => (
                      <SegmentedControl
                        id={a.id}
                        ariaLabel="Tipo de contrato"
                        value={field.value}
                        onChange={field.onChange}
                        opciones={[
                          { valor: "indeterminado", etiqueta: "Indefinido" },
                          { valor: "plazo_fijo", etiqueta: "Plazo fijo" },
                        ]}
                      />
                    )}
                  />
                )}
              </FormField>
            </div>
          </FormSection>

          <FormSection numero={2} titulo="Tu remuneración">
            <FormField id="sueldoBasico" etiqueta="Sueldo básico mensual" ayuda="Tu último sueldo bruto." error={errors.sueldoBasico?.message}>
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
            <div className="grid gap-4 sm:grid-cols-2">
              <FormField
                id="diasVacacionesPendientes"
                etiqueta="Días de vacaciones pendientes"
                ayuda="Vacaciones ganadas que no llegaste a tomar."
                ayudaAmpliada="Son los días de años completos que ya ganaste y no gozaste. Si no tienes, deja 0."
                error={errors.diasVacacionesPendientes?.message}
              >
                {(a) => <NumberInput {...a} sufijo="días" {...register("diasVacacionesPendientes", { valueAsNumber: true })} />}
              </FormField>
              <FormField id="seguro" etiqueta="Seguro de salud">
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
            </div>
          </FormSection>

          <FormSection numero={3} titulo="Tus fechas">
            <div className="grid gap-4 sm:grid-cols-2">
              <FormField id="fechaIngreso" etiqueta="Fecha de ingreso" error={errors.fechaIngreso?.message}>
                {(a) => <DateInput {...a} {...register("fechaIngreso")} />}
              </FormField>
              <FormField id="fechaCese" etiqueta="Fecha de cese" ayuda="Tu último día de trabajo." error={errors.fechaCese?.message}>
                {(a) => <DateInput {...a} {...register("fechaCese")} />}
              </FormField>
            </div>
            {tipoContrato === "plazo_fijo" && (
              <FormField id="fechaFinContrato" etiqueta="Fecha de fin del contrato" ayuda="La fecha en que debía terminar tu contrato." error={errors.fechaFinContrato?.message}>
                {(a) => <DateInput {...a} {...register("fechaFinContrato")} />}
              </FormField>
            )}
          </FormSection>
        </>
      }
    />
  );
}
