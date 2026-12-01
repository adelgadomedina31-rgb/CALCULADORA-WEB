"use client";

import { Controller, useWatch } from "react-hook-form";

import { CalculatorWorkspace } from "@/components/calculadora/CalculatorWorkspace";
import { DonutChart } from "@/components/calculadora/DonutChart";
import { FormField, FormSection } from "@/components/calculadora/FormField";
import { MoneyInput } from "@/components/calculadora/MoneyInput";
import { ResultCard } from "@/components/calculadora/ResultCard";
import { SegmentedControl } from "@/components/calculadora/SegmentedControl";
import { SwitchField } from "@/components/calculadora/SwitchField";
import { useCalculadora } from "@/components/calculadora/useCalculadora";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { calcularSueldoNeto } from "@/lib/calculos/sueldo-neto";
import { formatearMonto, formatearPorcentaje } from "@/lib/format";
import { AFP_TASAS, AFP_TASAS_VIGENCIA, ASIGNACION_FAMILIAR, PARAMETROS } from "@/lib/parametros/parametros";
import { sueldoNetoSchema, type SueldoNetoFormValues } from "@/lib/schemas/sueldo-neto";
import type { NombreAfp, ResultadoCalculo } from "@/types";

const INICIALES: SueldoNetoFormValues = {
  sueldoBasico: undefined,
  tieneAsignacionFamiliar: false,
  promedioOtrosIngresos: undefined,
  sistemaPensiones: "afp",
  afp: "habitat",
  tipoComision: "mixta",
};

function Dona(r: ResultadoCalculo) {
  const descuentos = r.conceptos.filter((c) => c.tipo === "descuento").reduce((a, c) => a + c.monto, 0);
  return <DonutChart neto={r.total} descuentos={descuentos} />;
}

export function SueldoNetoForm() {
  const { form, estado, onSubmit, limpiar, refResultado } = useCalculadora({
    esquema: sueldoNetoSchema,
    valoresIniciales: INICIALES,
    clave: "sueldo-neto",
    calcular: calcularSueldoNeto,
  });
  const { register, control, formState: { errors } } = form;
  const sistema = useWatch({ control, name: "sistemaPensiones" });

  return (
    <CalculatorWorkspace
      onSubmit={onSubmit}
      onLimpiar={limpiar}
      refResultado={refResultado}
      resultado={<ResultCard estado={estado} titulo="Sueldo neto" extra={Dona} />}
      formulario={
        <>
          <FormSection numero={1} titulo="Tu remuneración">
            <FormField id="sueldoBasico" etiqueta="Sueldo bruto mensual" ayuda="El sueldo que figura en tu contrato o boleta." error={errors.sueldoBasico?.message}>
              {(a) => <MoneyInput {...a} {...register("sueldoBasico", { valueAsNumber: true })} />}
            </FormField>
            <Controller
              control={control}
              name="tieneAsignacionFamiliar"
              render={({ field }) => (
                <SwitchField
                  id="tieneAsignacionFamiliar"
                  etiqueta="¿Recibes asignación familiar?"
                  ayuda={`Suma ${formatearMonto(ASIGNACION_FAMILIAR)} a tu sueldo.`}
                  checked={field.value}
                  onChange={field.onChange}
                />
              )}
            />
            <FormField id="promedioOtrosIngresos" etiqueta="Otros ingresos del mes" opcional ayuda="Horas extras, comisiones o bonos." error={errors.promedioOtrosIngresos?.message}>
              {(a) => <MoneyInput {...a} {...register("promedioOtrosIngresos", { valueAsNumber: true })} />}
            </FormField>
          </FormSection>

          <FormSection numero={2} titulo="Tu sistema de pensiones">
            <FormField
              id="sistemaPensiones"
              etiqueta="¿A qué sistema aportas?"
              ayudaAmpliada={`ONP descuenta ${formatearPorcentaje(PARAMETROS.onpPct)}. En AFP se descuenta 10% para tu fondo, más la prima de seguro y la comisión.`}
            >
              {(a) => (
                <Controller
                  control={control}
                  name="sistemaPensiones"
                  render={({ field }) => (
                    <SegmentedControl
                      id={a.id}
                      ariaLabel="Sistema de pensiones"
                      value={field.value}
                      onChange={field.onChange}
                      opciones={[
                        { valor: "onp", etiqueta: "ONP", detalle: "Sistema público" },
                        { valor: "afp", etiqueta: "AFP", detalle: "Sistema privado" },
                      ]}
                    />
                  )}
                />
              )}
            </FormField>
            {sistema === "afp" && (
              <FormField id="afp" etiqueta="Tu AFP" error={errors.afp?.message}>
                {(a) => (
                  <Controller
                    control={control}
                    name="afp"
                    render={({ field }) => (
                      <Select value={field.value} onValueChange={field.onChange}>
                        <SelectTrigger {...a}>
                          <SelectValue placeholder="Elige tu AFP" />
                        </SelectTrigger>
                        <SelectContent>
                          {(Object.keys(AFP_TASAS) as NombreAfp[]).map((k) => (
                            <SelectItem key={k} value={k}>{AFP_TASAS[k].nombre}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    )}
                  />
                )}
              </FormField>
            )}
            {sistema === "afp" && (
              <FormField
                id="tipoComision"
                etiqueta="Tipo de comisión"
                ayuda={`Tasas de ${AFP_TASAS_VIGENCIA}.`}
                ayudaAmpliada="Si te afiliaste desde 2013, casi seguro estás en comisión mixta: no se descuenta comisión de tu sueldo, se cobra sobre tu fondo. Lo ves en tu boleta o en la web de tu AFP."
              >
                {(a) => (
                  <Controller
                    control={control}
                    name="tipoComision"
                    render={({ field }) => (
                      <SegmentedControl
                        id={a.id}
                        ariaLabel="Tipo de comisión AFP"
                        value={field.value}
                        onChange={field.onChange}
                        opciones={[
                          { valor: "mixta", etiqueta: "Mixta", detalle: "Sobre el saldo" },
                          { valor: "flujo", etiqueta: "Por flujo", detalle: "Sobre el sueldo" },
                        ]}
                      />
                    )}
                  />
                )}
              </FormField>
            )}
          </FormSection>
        </>
      }
    />
  );
}
