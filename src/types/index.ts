// Modelos de datos del proyecto (sección 6 del documento base).

// ---------- Catálogos ----------
export type RegimenLaboral = "general" | "pequena" | "micro";
export type SeguroSalud = "essalud" | "eps";
export type SistemaPensiones = "onp" | "afp";
export type NombreAfp = "habitat" | "integra" | "prima" | "profuturo";
export type PeriodoGratificacion = "julio" | "diciembre";
export type PeriodoCts = "mayo" | "noviembre";
export type MotivoCese =
  | "renuncia"
  | "despido_arbitrario"
  | "fin_contrato"
  | "mutuo_acuerdo";
export type TipoContrato = "indeterminado" | "plazo_fijo";

// ---------- Parámetros legales ----------
export interface TramoRenta {
  hastaUit: number | null;
  tasa: number;
}

export interface ParametrosLegales {
  anio: number;
  rmv: number; // Remuneración Mínima Vital vigente
  rmvVigenteDesde: string; // ISO: '2026-10-01'
  uit: number;
  asignacionFamiliarPct: number; // 0.10
  bonifExtraordinariaEssalud: number; // 0.09
  bonifExtraordinariaEps: number; // 0.0675
  onpPct: number; // 0.13
  deduccionQuintaUit: number; // 7
  tramosRenta: TramoRenta[];
  actualizadoAl: string; // ISO
  fuentes: { nombre: string; url: string }[];
}

// ---------- Entradas comunes ----------
export interface DatosRemuneracion {
  sueldoBasico: number;
  tieneAsignacionFamiliar: boolean;
  promedioHorasExtras?: number;
  promedioComisiones?: number;
}

// ---------- Entradas por calculadora ----------
export interface EntradaGratificacion extends DatosRemuneracion {
  regimen: RegimenLaboral;
  periodo: PeriodoGratificacion;
  anio: number;
  fechaIngreso: string; // ISO
  fechaCese?: string;
  seguro: SeguroSalud;
}

export interface EntradaCts extends DatosRemuneracion {
  regimen: RegimenLaboral;
  periodo: PeriodoCts;
  anio: number;
  ultimaGratificacion: number;
  fechaIngreso: string;
}

export interface EntradaLiquidacion extends DatosRemuneracion {
  regimen: RegimenLaboral;
  fechaIngreso: string;
  fechaCese: string;
  motivo: MotivoCese;
  tipoContrato: TipoContrato;
  fechaFinContrato?: string; // si es plazo fijo
  diasVacacionesPendientes: number;
  seguro: SeguroSalud;
}

export interface EntradaSueldoNeto extends DatosRemuneracion {
  sistemaPensiones: SistemaPensiones;
  afp?: NombreAfp;
  /** true si el afiliado está en comisión mixta (0% sobre el sueldo). */
  comisionMixta?: boolean;
}

export interface EntradaRentaQuinta {
  sueldoMensual: number;
  mesActual: number; // 1-12
  gratificacionesAnio: number;
  otrosIngresosAnio: number;
  retencionesPrevias: number;
}

// ---------- Resultado común ----------
export interface ConceptoResultado {
  clave: string; // 'gratificacion', 'bonificacion', ...
  etiqueta: string; // 'Bonificación extraordinaria (9%)'
  monto: number;
  tipo: "ingreso" | "descuento" | "informativo";
  detalle?: string; // 'S/ 3,500 ÷ 6 × 6 meses'
}

export interface ResultadoCalculo {
  total: number;
  etiquetaTotal: string; // 'Total a recibir'
  conceptos: ConceptoResultado[];
  pasos: string[]; // Explicación paso a paso
  baseLegal: string[]; // 'Ley 27735', ...
  advertencias: string[]; // 'Microempresa: no corresponde gratificación'
  esEjemplo: boolean; // true en Etapa 1
  calculadoEl: string; // ISO
  /** Si tiene texto, el beneficio no corresponde y se muestra este mensaje. */
  noCorresponde?: string;
}

// ---------- Contenido ----------
export type CategoriaCalculadora = "beneficios" | "impuestos" | "cese";

export interface CalculadoraMeta {
  slug: string; // 'gratificacion'
  titulo: string; // 'Calculadora de gratificación'
  tituloCorto: string; // 'Gratificación'
  descripcion: string;
  icono: string; // nombre de ícono lucide: 'Gift'
  color: "emerald" | "sky" | "amber" | "violet" | "rose";
  fase: 1 | 2;
  disponible: boolean;
  palabrasClave: string[];
  /** Para los filtros del listado: Beneficios · Impuestos · Cese */
  categoria: CategoriaCalculadora;
}

export interface PreguntaFrecuente {
  calculadora: string; // slug (o 'general')
  pregunta: string;
  respuesta: string;
}

export interface Guia {
  slug: string;
  titulo: string;
  resumen: string;
  categoria: "gratificacion" | "cts" | "liquidacion" | "impuestos" | "derechos";
  fechaPublicacion: string;
  fechaActualizacion?: string;
  minutosLectura: number;
  contenido: string; // Markdown
  calculadoraRelacionada?: string;
}

export interface FechaPago {
  concepto: string; // 'Gratificación de diciembre'
  fechaLimite: string; // ISO
  descripcion: string;
  calculadora?: string; // slug
}

/** Contenido de la pestaña "Cómo se calcula". */
export interface ExplicacionCalculo {
  calculadora: string;
  pasos: { titulo: string; texto: string }[];
  formula: { titulo: string; expresion: string; nota?: string }[];
  ejemplo: { titulo: string; lineas: { texto: string; monto?: number }[] };
  baseLegal: string[];
}
