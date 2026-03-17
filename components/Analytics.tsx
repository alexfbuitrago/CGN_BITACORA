
import React, { useState } from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, 
  LineChart, Line, PieChart, Pie, Cell, AreaChart, Area, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, ComposedChart
} from 'recharts';
import { IndicadoresRiesgo } from '../types';
import { FileDown, Loader2, CheckCircle2, Activity, TrendingUp, Scale, AlertTriangle, TrendingDown, BookOpen, BarChart2, Calculator, ArrowRight } from 'lucide-react';
import { Modal } from './Modal';

interface AnalyticsProps {
  riesgo: IndicadoresRiesgo;
}

// Mock Data for Main Dashboard Charts
const complianceData = [
  { name: 'Activos', cumplimiento: 85, promedio: 70 },
  { name: 'Pasivos', cumplimiento: 92, promedio: 75 },
  { name: 'Patrimonio', cumplimiento: 78, promedio: 80 },
  { name: 'Ingresos', cumplimiento: 95, promedio: 85 },
];

const riskEvolutionData = [
  { mes: 'Ene', riesgo: 40 },
  { mes: 'Feb', riesgo: 35 },
  { mes: 'Mar', riesgo: 55 },
  { mes: 'Abr', riesgo: 45 },
  { mes: 'May', riesgo: 30 },
  { mes: 'Jun', riesgo: 25 },
];

const findingTypeData = [
  { name: 'Reconocimiento', value: 4 },
  { name: 'Revelación', value: 3 },
  { name: 'Medición', value: 2 },
  { name: 'Presentación', value: 1 },
];

// Datos Detallados de Indicadores de Rendimiento (ID001 - ID004)
const performanceIndicators = [
  {
    id: 'ID001',
    nombre: 'Índice de Cumplimiento de Compromisos ATER',
    variables: 'Número total y cumplidos de compromisos',
    formula: '(Compromisos cumplidos / Total compromisos) * 100',
    fuente: 'Actas de reunión y CHIP',
    interpretacion: '100% cumplimiento es ideal',
    uso: 'Seguimiento y alertas sobre compromisos',
    simulacion: {
        l1: 'Compromisos Cumplidos', v1: 18,
        l2: 'Total Compromisos', v2: 20,
        res: 90, unit: '%'
    },
    historico: [
        { anio: '2021', valor: 75, meta: 100 },
        { anio: '2022', valor: 82, meta: 100 },
        { anio: '2023', valor: 88, meta: 100 },
        { anio: '2024', valor: 90, meta: 100 }
    ]
  },
  {
    id: 'ID002',
    nombre: '% Hallazgos Contables Subsanados',
    variables: 'Total hallazgos y pendientes por subsanar',
    formula: '((Total hallazgos - Pendientes) / Total hallazgos) * 100',
    fuente: 'Plan de mejoramiento CGR',
    interpretacion: '> 80% avance satisfactorio; <50% riesgo alto',
    uso: 'Indicador de avance en planes de mejora',
    simulacion: {
        l1: 'Total Hallazgos', v1: 15,
        l2: 'Pendientes', v2: 2,
        res: 86.6, unit: '%'
    },
    historico: [
        { anio: '2021', valor: 45, meta: 80 },
        { anio: '2022', valor: 60, meta: 80 },
        { anio: '2023', valor: 75, meta: 80 },
        { anio: '2024', valor: 86.6, meta: 80 }
    ]
  },
  {
    id: 'ID003',
    nombre: '% Entidades con Diferencias SIIF-CHIP',
    variables: 'Total entidades SIIF y con diferencias',
    formula: '(Entidades con diferencias / Total entidades SIIF) * 100',
    fuente: 'Reporte SIIF-Chip Cognos',
    interpretacion: '<10% aceptable; >25% riesgo alto',
    uso: 'Alertas sobre inconsistencias intersistema',
    simulacion: {
        l1: 'Entidades c/ Diferencia', v1: 45,
        l2: 'Total Entidades SIIF', v2: 450,
        res: 10, unit: '%'
    },
    historico: [
        { anio: '2021', valor: 25, meta: 10 },
        { anio: '2022', valor: 18, meta: 10 },
        { anio: '2023', valor: 12, meta: 10 },
        { anio: '2024', valor: 10, meta: 10 }
    ]
  },
  {
    id: 'ID004',
    nombre: 'Frecuencia Deficiencias y Observaciones SEI',
    variables: 'Número total deficiencias y observaciones',
    formula: 'Número de veces deficiencias u observaciones ocurren',
    fuente: 'Reportes SEI trimestrales',
    interpretacion: '< 2 bajo riesgo; > 3 riesgo crítico',
    uso: 'Control de desempeño institucional',
    simulacion: {
        l1: 'Deficiencias + Obs', v1: 2,
        l2: 'N/A', v2: 1,
        res: 2, unit: 'Veces'
    },
    historico: [
        { anio: '2021', valor: 6, meta: 2 },
        { anio: '2022', valor: 4, meta: 2 },
        { anio: '2023', valor: 3, meta: 2 },
        { anio: '2024', valor: 2, meta: 2 }
    ]
  }
];

// CGN Colors: Green #005844, Gold #C59B38, Orange, Red
const COLORS = ['#005844', '#C59B38', '#FF8042', '#8884d8'];

export const Analytics: React.FC<AnalyticsProps> = ({ riesgo }) => {
  const [isDownloading, setIsDownloading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [isRiskModalOpen, setIsRiskModalOpen] = useState(false);
  const [isPerformanceModalOpen, setIsPerformanceModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'GRAPHIC' | 'TABLE'>('GRAPHIC');
  const [activePerfTab, setActivePerfTab] = useState<'DETALLE' | 'TABLA'>('DETALLE');

  const handleDownloadResume = () => {
    setIsDownloading(true);
    setTimeout(() => {
        setIsDownloading(false);
        setShowSuccess(true);
        setTimeout(() => setShowSuccess(false), 4000);
    }, 2500);
  };

  // Data Preparation for Detailed Risk Charts
  const alerts = riesgo.alertasTempranas || [];
  
  // Data for Charts
  const horizontalData = alerts.find(a => a.id === 'AH-01')?.historico || [];
  const deterioroData = alerts.find(a => a.id === 'IDC-01')?.historico || [];
  const conciliacionData = alerts.find(a => a.id === 'CON-AP-N')?.historico || [];
  const reincidenciaData = alerts.find(a => a.id === 'ERR-01')?.historico || [];

  // Marco Normativo Data (Radar Chart)
  const normativoData = [
    { subject: 'Control Interno', A: 80, B: 100, fullMark: 100 },
    { subject: 'Depuración', A: 65, B: 100, fullMark: 100 },
    { subject: 'Revelación', A: 90, B: 100, fullMark: 100 },
    { subject: 'Sostenibilidad', A: 70, B: 100, fullMark: 100 },
    { subject: 'Oportunidad', A: 95, B: 100, fullMark: 100 },
  ];

  // Mock comparison for vertical analysis chart
  const verticalData = [
    { name: 'PPyE', value: 45, color: '#005844' },
    { name: 'Efectivo', value: 15, color: '#C59B38' },
    { name: 'Deudores', value: 25, color: '#82ca9d' },
    { name: 'Pasivos Pensionales', value: 15, color: '#ef4444' },
  ];

  return (
    <div className="space-y-6 relative">
        {showSuccess && (
            <div className="fixed top-4 right-4 z-50 animate-fade-in bg-[#005844] text-white px-6 py-4 rounded-lg shadow-2xl flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#C59B38]" />
                <div>
                    <p className="font-medium text-sm">Hoja de Vida ECP descargada exitosamente.</p>
                </div>
            </div>
        )}

       <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
            <h2 className="text-2xl font-bold text-slate-800">Reportes y Analítica (Dashboards)</h2>
            <p className="text-slate-500 text-sm">Inteligencia de negocios sobre Variables Clave (Grupo 5).</p>
        </div>
        <div className="flex flex-wrap gap-3">
            <button
                onClick={() => setIsPerformanceModalOpen(true)}
                className="bg-white border border-blue-600 text-blue-700 px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-50 transition-colors text-sm font-medium shadow-sm"
            >
                <BarChart2 className="w-4 h-4" />
                <span>Indicadores de Rendimiento</span>
            </button>

            <button
                onClick={() => setIsRiskModalOpen(true)}
                className="bg-white border border-[#005844] text-[#005844] px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-green-50 transition-colors text-sm font-medium shadow-sm"
            >
                <Activity className="w-4 h-4" />
                <span>Detalle Alertas Tempranas</span>
            </button>
            
            <select className="bg-white border border-slate-300 text-slate-700 text-sm rounded-lg focus:ring-[#005844] focus:border-[#005844] block p-2.5 shadow-sm">
                <option>Vigencia 2024</option>
                <option>Vigencia 2023</option>
            </select>
            
            <button 
                onClick={handleDownloadResume}
                disabled={isDownloading}
                className="bg-[#005844] hover:bg-[#004535] disabled:bg-[#005844]/70 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors shadow-lg shadow-green-900/10 font-medium text-sm"
            >
                {isDownloading ? <Loader2 className="w-4 h-4 animate-spin" /> : <FileDown className="w-4 h-4" />}
                <span>{isDownloading ? 'Generando PDF...' : 'Descargar'}</span>
            </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Compliance Chart */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
            <h3 className="font-bold text-slate-800 mb-4">Cumplimiento Normativo por Componente</h3>
            <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={complianceData}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} />
                        <XAxis dataKey="name" fontSize={12} tickLine={false} axisLine={false} />
                        <YAxis fontSize={12} tickLine={false} axisLine={false} />
                        <Tooltip cursor={{ fill: '#f3f4f6' }} contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                        <Legend />
                        <Bar dataKey="cumplimiento" name="Entidad" fill="#005844" radius={[4, 4, 0, 0]} />
                        <Bar dataKey="promedio" name="Promedio Sector" fill="#94a3b8" radius={[4, 4, 0, 0]} />
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </div>

        {/* Risk Evolution */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
            <h3 className="font-bold text-slate-800 mb-4">Evolución del Índice de Riesgo (Semestral)</h3>
            <div className="h-64">
                 <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={riskEvolutionData}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} />
                        <XAxis dataKey="mes" fontSize={12} tickLine={false} axisLine={false} />
                        <YAxis fontSize={12} tickLine={false} axisLine={false} />
                        <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                        <Line type="monotone" dataKey="riesgo" stroke="#ef4444" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 6 }} />
                    </LineChart>
                </ResponsiveContainer>
            </div>
            <p className="text-xs text-slate-500 mt-2 text-center">Un valor más bajo indica mejor desempeño contable.</p>
        </div>

        {/* Finding Distribution */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
            <h3 className="font-bold text-slate-800 mb-4">Distribución de Hallazgos por Tipo</h3>
            <div className="h-64 flex items-center justify-center">
                 <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie
                            data={findingTypeData}
                            cx="50%"
                            cy="50%"
                            innerRadius={60}
                            outerRadius={80}
                            fill="#8884d8"
                            paddingAngle={5}
                            dataKey="value"
                        >
                            {findingTypeData.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                            ))}
                        </Pie>
                        <Tooltip />
                        <Legend verticalAlign="bottom" height={36}/>
                    </PieChart>
                </ResponsiveContainer>
            </div>
        </div>

        {/* KPI Summary */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex flex-col justify-between">
            <div>
                <h3 className="font-bold text-slate-800 mb-2">Indicadores Clave (Grupo 5)</h3>
                <p className="text-sm text-slate-500 mb-6">Resumen ejecutivo basado en matriz de riesgos.</p>
            </div>
            
            <div className="space-y-4">
                <div>
                    <div className="flex justify-between mb-1">
                        <span className="text-sm font-medium text-slate-700">Conciliación de Saldos</span>
                        <span className="text-sm font-bold text-[#005844]">{riesgo.conciliacionSaldos}%</span>
                    </div>
                    <div className="w-full bg-slate-100 rounded-full h-2">
                        <div className="bg-[#005844] h-2 rounded-full" style={{ width: `${riesgo.conciliacionSaldos}%` }}></div>
                    </div>
                </div>
                 <div>
                    <div className="flex justify-between mb-1">
                        <span className="text-sm font-medium text-slate-700">Efectividad Planes Mejora</span>
                        <span className="text-sm font-bold text-[#C59B38]">92%</span>
                    </div>
                    <div className="w-full bg-slate-100 rounded-full h-2">
                        <div className="bg-[#C59B38] h-2 rounded-full" style={{ width: '92%' }}></div>
                    </div>
                </div>
                 <div>
                    <div className="flex justify-between mb-1">
                        <span className="text-sm font-medium text-slate-700">Reincidencia</span>
                        <span className="text-sm font-bold text-orange-500">{riesgo.reincidenciaObservaciones}%</span>
                    </div>
                    <div className="w-full bg-slate-100 rounded-full h-2">
                        <div className="bg-orange-500 h-2 rounded-full" style={{ width: `${riesgo.reincidenciaObservaciones}%` }}></div>
                    </div>
                </div>
            </div>
        </div>
      </div>

      {/* Modal de Alertas Tempranas (EXTENDED DASHBOARD) */}
      <Modal
        isOpen={isRiskModalOpen}
        onClose={() => setIsRiskModalOpen(false)}
        title="Tablero de Alertas Tempranas"
        maxWidth="max-w-7xl"
      >
         <div className="flex flex-col h-full">
            <div className="flex gap-4 border-b border-slate-200 mb-6">
                <button 
                    className={`pb-2 text-sm font-bold transition-colors px-2 ${activeTab === 'GRAPHIC' ? 'border-b-2 border-[#005844] text-[#005844]' : 'text-slate-400 hover:text-slate-600'}`}
                    onClick={() => setActiveTab('GRAPHIC')}
                >
                    Panel de Control Gráfico
                </button>
                <button 
                     className={`pb-2 text-sm font-bold transition-colors px-2 ${activeTab === 'TABLE' ? 'border-b-2 border-[#005844] text-[#005844]' : 'text-slate-400 hover:text-slate-600'}`}
                     onClick={() => setActiveTab('TABLE')}
                >
                    Matriz Técnica & Fórmulas
                </button>
            </div>

            {activeTab === 'GRAPHIC' && (
                <div className="space-y-6 pb-6">
                    
                    {/* Sección 1: Análisis Horizontal y Vertical (Expandido) */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
                            <div className="flex justify-between items-start mb-4">
                                <div>
                                    <h4 className="text-base font-bold text-slate-800 flex items-center gap-2">
                                        <TrendingUp className="w-5 h-5 text-[#005844]" /> Análisis Horizontal
                                    </h4>
                                    <p className="text-xs text-slate-500">Tendencia de Variación Trimestral (%)</p>
                                </div>
                                <span className="text-xs font-bold px-2 py-1 bg-red-100 text-red-700 rounded flex items-center gap-1">
                                    <AlertTriangle className="w-3 h-3" /> Var. Alta
                                </span>
                            </div>
                            <div className="h-64">
                                <ResponsiveContainer width="100%" height="100%">
                                    <AreaChart data={horizontalData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                                        <defs>
                                            <linearGradient id="colorVar" x1="0" y1="0" x2="0" y2="1">
                                                <stop offset="5%" stopColor="#005844" stopOpacity={0.3}/>
                                                <stop offset="95%" stopColor="#005844" stopOpacity={0}/>
                                            </linearGradient>
                                        </defs>
                                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                                        <XAxis dataKey="periodo" fontSize={11} tickLine={false} axisLine={false} />
                                        <YAxis fontSize={11} tickLine={false} axisLine={false} />
                                        <Tooltip contentStyle={{ borderRadius: '8px', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)', border: 'none' }} />
                                        <Area type="monotone" dataKey="valor" stroke="#005844" strokeWidth={2} fillOpacity={1} fill="url(#colorVar)" />
                                    </AreaChart>
                                </ResponsiveContainer>
                            </div>
                        </div>

                         <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
                            <div className="flex justify-between items-start mb-4">
                                <div>
                                    <h4 className="text-base font-bold text-slate-800 flex items-center gap-2">
                                        <Scale className="w-5 h-5 text-[#C59B38]" /> Análisis Vertical
                                    </h4>
                                    <p className="text-xs text-slate-500">Composición del Activo Total</p>
                                </div>
                            </div>
                            <div className="h-64 flex items-center justify-center">
                                <ResponsiveContainer width="100%" height="100%">
                                    <PieChart>
                                        <Pie
                                            data={verticalData}
                                            innerRadius={60}
                                            outerRadius={90}
                                            paddingAngle={4}
                                            dataKey="value"
                                            stroke="none"
                                        >
                                            {verticalData.map((entry, index) => (
                                                <Cell key={`cell-${index}`} fill={entry.color} />
                                            ))}
                                        </Pie>
                                        <Tooltip />
                                        <Legend verticalAlign="middle" align="right" layout="vertical" iconType="circle" />
                                    </PieChart>
                                </ResponsiveContainer>
                            </div>
                        </div>
                    </div>

                    {/* Sección 2: Indicadores Marco Normativo */}
                    <div className="bg-slate-50 p-6 rounded-xl border border-slate-200">
                        <h4 className="text-base font-bold text-slate-800 mb-4 flex items-center gap-2 border-b border-slate-200 pb-2">
                            <BookOpen className="w-5 h-5 text-[#005844]" /> Indicadores del Marco Normativo Específico
                        </h4>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {/* Radar Chart */}
                            <div className="md:col-span-1 h-56">
                                <ResponsiveContainer width="100%" height="100%">
                                    <RadarChart cx="50%" cy="50%" outerRadius="70%" data={normativoData}>
                                        <PolarGrid />
                                        <PolarAngleAxis dataKey="subject" tick={{ fontSize: 10, fill: '#475569' }} />
                                        <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} />
                                        <Radar name="Entidad" dataKey="A" stroke="#005844" fill="#005844" fillOpacity={0.4} />
                                        <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }} />
                                    </RadarChart>
                                </ResponsiveContainer>
                            </div>

                            {/* CGR Opinion */}
                            <div className="md:col-span-2 grid grid-cols-2 gap-4">
                                <div className="bg-white p-4 rounded-lg border border-slate-100 shadow-sm flex flex-col justify-center items-center text-center">
                                    <p className="text-xs font-bold text-slate-500 uppercase mb-2">Opinión CGR (Adversa)</p>
                                    <div className="text-4xl font-bold text-red-600 mb-1">4/10</div>
                                    <p className="text-xs text-slate-400">Nivel de Riesgo Alto</p>
                                    <div className="w-full bg-gray-100 h-1.5 mt-3 rounded-full overflow-hidden">
                                        <div className="bg-red-500 h-full rounded-full" style={{width: '40%'}}></div>
                                    </div>
                                </div>
                                <div className="bg-white p-4 rounded-lg border border-slate-100 shadow-sm flex flex-col justify-center items-center text-center">
                                    <p className="text-xs font-bold text-slate-500 uppercase mb-2">Control Interno Financiero</p>
                                    <div className="text-4xl font-bold text-orange-500 mb-1">6.5/10</div>
                                    <p className="text-xs text-slate-400">Deficiencias Significativas</p>
                                    <div className="w-full bg-gray-100 h-1.5 mt-3 rounded-full overflow-hidden">
                                        <div className="bg-orange-500 h-full rounded-full" style={{width: '65%'}}></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Sección 3: Tendencias de Riesgo (Sparklines) */}
                    <div>
                        <h4 className="text-sm font-bold text-slate-600 uppercase mb-3">Tendencias de Alerta Temprana</h4>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                             {/* Tarjeta Deterioro */}
                             <div className="bg-white border border-slate-200 p-4 rounded-xl shadow-sm hover:shadow-md transition-shadow">
                                <div className="flex justify-between items-start mb-2">
                                    <div>
                                        <p className="text-xs text-slate-500 uppercase font-bold">Deterioro Cartera</p>
                                        <h3 className="text-2xl font-bold text-orange-600 mt-1">8.2%</h3>
                                    </div>
                                    <TrendingUp className="w-4 h-4 text-orange-500" />
                                </div>
                                <div className="h-16">
                                    <ResponsiveContainer width="100%" height="100%">
                                        <LineChart data={deterioroData}>
                                            <Line type="monotone" dataKey="valor" stroke="#ea580c" strokeWidth={2} dot={false} />
                                        </LineChart>
                                    </ResponsiveContainer>
                                </div>
                                <p className="text-[10px] text-slate-400 text-right mt-1">Tendencia Trimestral</p>
                             </div>

                              {/* Tarjeta Partidas por Conciliar */}
                              <div className="bg-white border border-slate-200 p-4 rounded-xl shadow-sm hover:shadow-md transition-shadow">
                                <div className="flex justify-between items-start mb-2">
                                    <div>
                                        <p className="text-xs text-slate-500 uppercase font-bold">Partidas x Conciliar</p>
                                        <h3 className="text-2xl font-bold text-[#005844] mt-1">4.5</h3>
                                    </div>
                                    <TrendingUp className="w-4 h-4 text-[#005844]" />
                                </div>
                                <div className="h-16">
                                    <ResponsiveContainer width="100%" height="100%">
                                        <LineChart data={conciliacionData}>
                                            <Line type="monotone" dataKey="valor" stroke="#005844" strokeWidth={2} dot={false} />
                                        </LineChart>
                                    </ResponsiveContainer>
                                </div>
                                <p className="text-[10px] text-slate-400 text-right mt-1">Incremento Reciente</p>
                             </div>

                             {/* Tarjeta Reincidencia */}
                             <div className="bg-white border border-slate-200 p-4 rounded-xl shadow-sm hover:shadow-md transition-shadow">
                                <div className="flex justify-between items-start mb-2">
                                    <div>
                                        <p className="text-xs text-slate-500 uppercase font-bold">Reincidencia SEI</p>
                                        <h3 className="text-2xl font-bold text-blue-600 mt-1">3.0</h3>
                                    </div>
                                    <TrendingDown className="w-4 h-4 text-blue-500" />
                                </div>
                                <div className="h-16">
                                    <ResponsiveContainer width="100%" height="100%">
                                        <LineChart data={reincidenciaData}>
                                            <Line type="monotone" dataKey="valor" stroke="#2563eb" strokeWidth={2} dot={false} />
                                        </LineChart>
                                    </ResponsiveContainer>
                                </div>
                                <p className="text-[10px] text-slate-400 text-right mt-1">Reducción Sostenida</p>
                             </div>
                        </div>
                    </div>
                </div>
            )}

            {activeTab === 'TABLE' && (
                <div className="overflow-x-auto border border-slate-200 rounded-lg">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-slate-50 border-b border-slate-200 text-xs text-slate-500 uppercase tracking-wider">
                                <th className="p-3">Indicador</th>
                                <th className="p-3 w-1/3">Fórmula de Impacto</th>
                                <th className="p-3 text-center">Valor</th>
                                <th className="p-3">Interpretación / Escala</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 text-sm text-slate-700">
                            {alerts.map((alert) => (
                                <tr key={alert.id} className="hover:bg-slate-50">
                                    <td className="p-3 font-medium text-slate-800">
                                        {alert.nombre}
                                        <span className="block text-[10px] text-slate-400 font-mono mt-0.5">{alert.id}</span>
                                    </td>
                                    <td className="p-3 text-xs bg-slate-50/50 font-mono text-slate-600">
                                        {alert.formula}
                                    </td>
                                    <td className="p-3 text-center font-bold">
                                        <span className={`px-2 py-1 rounded ${
                                            Number(alert.valorActual) > 5 ? 'bg-red-50 text-red-700' : 'bg-green-50 text-[#005844]'
                                        }`}>
                                            {alert.valorActual} {alert.unidad}
                                        </span>
                                    </td>
                                    <td className="p-3 text-xs">
                                        <div className="font-semibold mb-1">{alert.interpretacion}</div>
                                        <div className="text-slate-400 italic border-t border-slate-100 pt-1 mt-1">
                                            Escala: {alert.escala}
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
         </div>

         <div className="mt-4 flex justify-end pt-4 border-t border-slate-100">
            <button 
                onClick={() => setIsRiskModalOpen(false)}
                className="px-6 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-sm font-medium transition-colors"
            >
                Cerrar Tablero
            </button>
         </div>
      </Modal>

      {/* Modal de Indicadores de Rendimiento (NUEVO REQUERIMIENTO DETALLADO) */}
      <Modal
        isOpen={isPerformanceModalOpen}
        onClose={() => setIsPerformanceModalOpen(false)}
        title="Indicadores de Rendimiento Detallados (ID001 - ID004)"
        maxWidth="max-w-6xl"
      >
         <div className="space-y-4">
             <div className="flex gap-4 border-b border-slate-200 mb-4">
                <button 
                    className={`pb-2 text-sm font-bold transition-colors px-2 ${activePerfTab === 'DETALLE' ? 'border-b-2 border-[#005844] text-[#005844]' : 'text-slate-400 hover:text-slate-600'}`}
                    onClick={() => setActivePerfTab('DETALLE')}
                >
                    Simulación y Tendencias
                </button>
                <button 
                     className={`pb-2 text-sm font-bold transition-colors px-2 ${activePerfTab === 'TABLA' ? 'border-b-2 border-[#005844] text-[#005844]' : 'text-slate-400 hover:text-slate-600'}`}
                     onClick={() => setActivePerfTab('TABLA')}
                >
                    Ficha Técnica Completa
                </button>
            </div>

            {activePerfTab === 'DETALLE' && (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {performanceIndicators.map((ind) => (
                        <div key={ind.id} className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow">
                            <div className="flex justify-between items-start mb-3">
                                <div>
                                    <div className="flex items-center gap-2 mb-1">
                                        <span className="text-xs font-mono bg-slate-100 px-2 py-0.5 rounded text-slate-600 border border-slate-200">{ind.id}</span>
                                        <h4 className="font-bold text-slate-800 text-sm">{ind.nombre}</h4>
                                    </div>
                                    <p className="text-xs text-slate-500">{ind.uso}</p>
                                </div>
                            </div>

                            {/* Sección Simulación de Cálculo */}
                            <div className="bg-slate-50 p-3 rounded-lg border border-slate-100 mb-4">
                                <div className="flex items-center gap-2 mb-2 text-[#005844]">
                                    <Calculator className="w-3 h-3" />
                                    <span className="text-xs font-bold uppercase">Simulación del Cálculo</span>
                                </div>
                                <div className="flex items-center justify-between text-xs">
                                    <div className="text-center">
                                        <span className="block font-medium text-slate-700">{ind.simulacion.l1}</span>
                                        <span className="block text-lg font-bold text-[#005844]">{ind.simulacion.v1}</span>
                                    </div>
                                    <span className="text-slate-400 text-lg">/</span>
                                    <div className="text-center">
                                        <span className="block font-medium text-slate-700">{ind.simulacion.l2}</span>
                                        <span className="block text-lg font-bold text-slate-600">{ind.simulacion.v2}</span>
                                    </div>
                                    <ArrowRight className="w-4 h-4 text-slate-300" />
                                    <div className="text-center bg-white px-3 py-1 rounded border border-slate-200 shadow-sm">
                                        <span className="block font-bold text-[#C59B38]">Resultado</span>
                                        <span className="block text-lg font-bold text-slate-800">
                                            {ind.simulacion.res} <span className="text-xs text-slate-500 font-normal">{ind.simulacion.unit}</span>
                                        </span>
                                    </div>
                                </div>
                            </div>

                            {/* Gráfica de Tendencia */}
                            <div className="h-48 mt-2">
                                <h5 className="text-xs font-bold text-slate-500 mb-2 uppercase">Evolución Histórica (2021 - 2024)</h5>
                                <ResponsiveContainer width="100%" height="100%">
                                    <ComposedChart data={ind.historico}>
                                        <CartesianGrid strokeDasharray="3 3" vertical={false} />
                                        <XAxis dataKey="anio" fontSize={10} tickLine={false} axisLine={false} />
                                        <YAxis fontSize={10} tickLine={false} axisLine={false} />
                                        <Tooltip contentStyle={{ borderRadius: '8px', fontSize: '12px' }} />
                                        <Bar dataKey="valor" barSize={20} fill="#005844" opacity={0.8} radius={[4, 4, 0, 0]} />
                                        <Line type="monotone" dataKey="valor" stroke="#C59B38" strokeWidth={2} dot={{r:3}} />
                                        <Line type="monotone" dataKey="meta" stroke="#ef4444" strokeDasharray="3 3" dot={false} strokeWidth={1} name="Meta" />
                                    </ComposedChart>
                                </ResponsiveContainer>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {activePerfTab === 'TABLA' && (
                <div className="overflow-x-auto border border-slate-200 rounded-lg shadow-sm">
                    <table className="w-full text-left border-collapse min-w-[900px]">
                        <thead>
                            <tr className="bg-slate-100 border-b border-slate-200 text-xs font-bold text-slate-600 uppercase tracking-wider">
                                <th className="p-4 border-r border-slate-200 w-20">ID</th>
                                <th className="p-4 border-r border-slate-200 w-1/5">Nombre del Indicador</th>
                                <th className="p-4 border-r border-slate-200 w-1/5">Variables</th>
                                <th className="p-4 border-r border-slate-200 w-1/5">Fórmula</th>
                                <th className="p-4 border-r border-slate-200">Fuente de Información</th>
                                <th className="p-4 border-r border-slate-200">Interpretación / Escala</th>
                                <th className="p-4">Uso en la Bitácora</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 text-sm text-slate-700">
                            {performanceIndicators.map((ind) => (
                                <tr key={ind.id} className="hover:bg-slate-50 transition-colors">
                                    <td className="p-4 font-mono text-xs font-bold text-slate-500 border-r border-slate-100">
                                        {ind.id}
                                    </td>
                                    <td className="p-4 font-bold text-[#005844] border-r border-slate-100">
                                        {ind.nombre}
                                    </td>
                                    <td className="p-4 text-xs border-r border-slate-100">
                                        {ind.variables}
                                    </td>
                                    <td className="p-4 bg-slate-50 font-mono text-xs text-slate-600 border-r border-slate-100">
                                        {ind.formula}
                                    </td>
                                    <td className="p-4 text-xs border-r border-slate-100">
                                        {ind.fuente}
                                    </td>
                                    <td className="p-4 text-xs border-r border-slate-100 italic">
                                        {ind.interpretacion}
                                    </td>
                                    <td className="p-4 text-xs">
                                        {ind.uso}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

            <div className="flex justify-end pt-4">
                <button 
                    onClick={() => setIsPerformanceModalOpen(false)}
                    className="px-6 py-2 bg-[#005844] hover:bg-[#004535] text-white rounded-lg text-sm font-medium transition-colors"
                >
                    Cerrar
                </button>
            </div>
         </div>
      </Modal>
    </div>
  );
};
