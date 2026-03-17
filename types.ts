
// Definiciones basadas en 7.1 Variables Clave de la Bitácora Institucional

// Auth Types
export type UserRole = 'ANALISTA' | 'COORDINADOR' | 'CONTROL' | 'ENTIDAD';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  // For Analyst: list of Entity Codes
  assignedEntities?: string[];
  // For Coordinator: specific Normative Frame
  assignedNormativeFrame?: string;
  // For Entity user: their own code
  entityCode?: string;
}

// Grupo 1: Identificación institucional y contexto normativo
export interface EntidadContexto {
  codigoChip: string;
  nombre: string;
  estadoEntidad: string;
  analistaAsignado: string;
  sector: string;
  naturaleza: string;
  ubicacion: string; // Departamento, municipio
  categoriaChip: string | null; // Null para entidades que no son territoriales
  ambitoAplicacion: string;
  marcoNormativo: string;
  manualPoliticas: {
    version: string;
    fechaAdopcion: string;
    ultimaActualizacion: string;
    marcoAplicable: string;
  };
  historicoCategorizacion?: { anio: string; categoria: string }[]; // Opcional
}

// Grupo 2: Registro de interacciones técnico-contables
export interface Interaccion {
  id: string;
  periodoReporte: string; // Año y trimestre
  fechaEnvio?: string;
  fechaValidacion?: string;
  tipo: 'Dictamen CGR' | 'Asistencia Técnica' | 'Capacitación' | 'Mesa de Trabajo' | 'Consulta' | 'Requerimiento Formal';
  opinionCGR?: 'Favorable' | 'Desfavorable' | 'Con Salvedades' | 'Abstención';
  hallazgosCGR?: number; // Cantidad de hallazgos si aplica
  descripcion: string;
  estado: 'Abierto' | 'Cerrado' | 'En Proceso';
  fuenteInformacion: string; // CHIP, CGR, SEI, PQR
}

export interface TrazabilidadItem {
    fecha: string;
    usuario: string;
    accion: string;
    tipo: 'SISTEMA' | 'USUARIO' | 'ARCHIVO';
    detalle?: string;
}

// Grupo 3 & 4: Evaluación RCP y Estado Contable
export interface Hallazgo {
  id: string;
  principioIncumplido: string; // Grupo 3: Relación con principios RCP
  tipoError: 'Reconocimiento' | 'Medición' | 'Revelación' | 'Presentación'; // Grupo 3: Naturaleza técnica
  normaAfectada: string; // Código, parágrafo
  descripcion: string;
  criticidad: 'Alta' | 'Media' | 'Baja';
  estado: 'Pendiente' | 'En Plan de Mejora' | 'Subsanado';
  
  // Datos del Plan de Mejoramiento
  planMejoramiento?: {
      accionMejora: string;
      fechaCompromiso: string;
      responsable: string;
      cronogramaActividades: string;
      recursosNecesarios: string; // Financieros, humanos, tecnológicos
      productosEntregables: string; // Documentos, ajustes contables, manuales
  };

  // Evidencias y Trazabilidad
  trazabilidad?: TrazabilidadItem[];

  // Grupo 4: Estado contable
  saldoNoConciliado?: {
    cuenta: string;
    monto: number;
    causa: string;
    antiguedad: string;
  };
  evaluacionControlInterno?: string; // Debilidades del entorno de control
}

export interface AlertaTemprana {
    id: string;
    nombre: string;
    formula: string;
    valorActual: number | string;
    unidad: '%' | 'Veces' | 'Index' | '$' | 'Nivel';
    interpretacion: string;
    escala: string; // Descripción de la escala (ej: 0 -> Sin riesgo)
    historico: { periodo: string; valor: number }[];
}

// Grupo 5: Variables de riesgo institucional
export interface IndicadoresRiesgo {
  nivelRiesgo: 'Normal' | 'Preventivo' | 'Crítico'; // Tipo de alerta
  prioridadAlerta: 'Baja' | 'Media' | 'Alta';
  reincidenciaObservaciones: number; // Porcentaje
  conciliacionSaldos: number; // Porcentaje
  tiempoRespuesta: number; // Días
  rotacionPersonal: 'Baja' | 'Media' | 'Alta';
  formacionPersonal: string; // Nivel de capacitación
  cambiosSistemasContables: boolean;
  eventosAdministrativos: string[]; // Empalme, intervención, reestructuración
  
  // Nuevo: Detalle de Alertas Tempranas
  alertasTempranas: AlertaTemprana[];
}

export type ModuloActivo = 'EXPEDIENTE_DIGITAL' | 'GESTION_DOCUMENTAL' | 'VALIDACION_AUDITORIA' | 'REPORTES_ANALITICA';
