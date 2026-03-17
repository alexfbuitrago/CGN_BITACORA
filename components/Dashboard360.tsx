
import React, { useState } from 'react';
import { EntidadContexto, IndicadoresRiesgo, Interaccion } from '../types';
import { MapPin, Building2, FileText, AlertTriangle, CheckCircle2, Clock, Info, Calendar, Settings, Users, BookOpen, MessageSquare, ClipboardList, ExternalLink, Eye, Database } from 'lucide-react';
import { Modal } from './Modal';

interface Dashboard360Props {
  entidad: EntidadContexto;
  riesgo: IndicadoresRiesgo;
  interacciones?: Interaccion[];
}

type TabType = 'ASISTENCIA' | 'DOCTRINA' | 'CAPACITACION' | 'OTRAS';

export const Dashboard360: React.FC<Dashboard360Props> = ({ entidad, riesgo, interacciones = [] }) => {
  const [activeTab, setActiveTab] = useState<TabType>('ASISTENCIA');
  const [selectedInteraction, setSelectedInteraction] = useState<Interaccion | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const tabs = [
    { id: 'ASISTENCIA', label: 'Asistencia Técnica', icon: Users },
    { id: 'DOCTRINA', label: 'Doctrina / Conceptos', icon: BookOpen },
    { id: 'CAPACITACION', label: 'Capacitaciones', icon: ClipboardList },
    { id: 'OTRAS', label: 'Otras Interacciones', icon: MessageSquare },
  ];

  const getFilteredInteractions = () => {
    return interacciones.filter(i => {
        const tipo = i.tipo.toUpperCase();
        if (activeTab === 'ASISTENCIA') return tipo.includes('ASISTENCIA') || tipo.includes('MESA');
        if (activeTab === 'DOCTRINA') return tipo.includes('CONSULTA') || tipo.includes('CONCEPTO') || tipo.includes('REQUERIMIENTO');
        if (activeTab === 'CAPACITACION') return tipo.includes('CAPACITACIÓN') || tipo.includes('SEMINARIO');
        if (activeTab === 'OTRAS') return !tipo.includes('ASISTENCIA') && !tipo.includes('MESA') && !tipo.includes('CONSULTA') && !tipo.includes('CONCEPTO') && !tipo.includes('REQUERIMIENTO') && !tipo.includes('CAPACITACIÓN');
        return false;
    });
  };

  const filteredData = getFilteredInteractions();

  const handleViewDetail = (item: Interaccion) => {
      setSelectedInteraction(item);
      setIsModalOpen(true);
  };

  return (
    <div className="space-y-6">
      {/* Header Profile - Grupo 1 Summary */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-green-50 to-emerald-50 rounded-full -mr-16 -mt-16 opacity-50 blur-3xl"></div>
        
        <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <span className="bg-[#005844] text-white text-xs font-bold px-2 py-1 rounded uppercase">Código CHIP: {entidad.codigoChip}</span>
              <span className={`text-xs font-bold px-2 py-1 rounded uppercase border ${entidad.estadoEntidad === 'ACTIVO' ? 'border-green-200 text-green-700 bg-green-50' : 'border-red-200 text-red-700 bg-red-50'}`}>
                Estado: {entidad.estadoEntidad}
              </span>
            </div>
            <h1 className="text-3xl font-bold text-slate-800">{entidad.nombre}</h1>
            <div className="flex flex-wrap items-center gap-4 mt-3 text-slate-500 text-sm">
              <div className="flex items-center gap-1">
                <Building2 className="w-4 h-4 text-[#005844]" />
                <span className="font-medium">{entidad.sector}</span>
              </div>
              <div className="flex items-center gap-1">
                <MapPin className="w-4 h-4 text-[#005844]" />
                {entidad.ubicacion}
              </div>
            </div>
          </div>

          <div className="flex flex-col items-end">
             <div className={`px-4 py-3 rounded-lg border-l-4 flex flex-col items-end shadow-sm ${
                riesgo.nivelRiesgo === 'Crítico' ? 'bg-red-50 border-red-500 text-red-700' :
                riesgo.nivelRiesgo === 'Preventivo' ? 'bg-orange-50 border-orange-500 text-orange-700' :
                'bg-green-50 border-[#005844] text-[#005844]'
             }`}>
                <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold uppercase tracking-wider">Prioridad: {riesgo.prioridadAlerta}</span>
                    <AlertTriangle className="w-4 h-4" />
                </div>
                <span className="text-2xl font-bold">{riesgo.nivelRiesgo}</span>
                <span className="text-[10px] opacity-80">Alerta de Riesgo Institucional</span>
             </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Grupo 1: Identificación y Contexto Normativo Detallado */}
        <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-100 lg:col-span-1">
            <h3 className="text-sm font-semibold text-[#005844] uppercase mb-4 tracking-wider border-b-2 border-[#C59B38] inline-block pb-1">
                Ficha Técnica (Grupo 1)
            </h3>
            <div className="space-y-4">
                <div>
                    <p className="text-xs text-slate-500 uppercase font-semibold">Analista Asignado</p>
                    <p className="text-sm text-slate-800 font-medium flex items-center gap-1">
                        <Info className="w-3 h-3 text-[#005844]" />
                        {entidad.analistaAsignado}
                    </p>
                </div>
                <div className="grid grid-cols-2 gap-2">
                    {entidad.categoriaChip && (
                        <div>
                             <p className="text-xs text-slate-500 uppercase font-semibold">Categoría CHIP</p>
                             <p className="text-sm text-slate-800">{entidad.categoriaChip}</p>
                        </div>
                    )}
                    <div className={!entidad.categoriaChip ? "col-span-2" : ""}>
                         <p className="text-xs text-slate-500 uppercase font-semibold">Naturaleza</p>
                         <p className="text-sm text-slate-800 truncate" title={entidad.naturaleza}>{entidad.naturaleza}</p>
                    </div>
                </div>
                
                <div className="bg-slate-50 p-3 rounded-lg border border-slate-100">
                    <div className="flex items-center gap-2 mb-2">
                        <FileText className="w-4 h-4 text-[#C59B38]" />
                        <p className="text-xs text-slate-700 font-bold uppercase">Marco Normativo & Políticas</p>
                    </div>
                    <p className="text-sm font-bold text-[#005844] mb-1">{entidad.marcoNormativo}</p>
                    <div className="space-y-1 text-xs text-slate-600">
                        <div className="flex justify-between">
                            <span>Manual Políticas:</span>
                            <span className="font-medium">{entidad.manualPoliticas.version}</span>
                        </div>
                        <div className="flex justify-between">
                            <span>Adopción:</span>
                            <span>{entidad.manualPoliticas.fechaAdopcion}</span>
                        </div>
                        <div className="flex justify-between">
                            <span>Actualización:</span>
                            <span>{entidad.manualPoliticas.ultimaActualizacion}</span>
                        </div>
                    </div>
                </div>

                {entidad.categoriaChip && entidad.historicoCategorizacion && (
                    <div>
                        <p className="text-xs text-slate-500 uppercase font-semibold mb-1">Histórico Categorización</p>
                        <div className="flex gap-2 flex-wrap">
                            {entidad.historicoCategorizacion.map((h, i) => (
                                <span key={i} className="text-[10px] px-2 py-1 bg-slate-100 rounded text-slate-600 border border-slate-200">
                                    {h.anio}: {h.categoria}
                                </span>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>

        {/* Grupo 5: Variables de Riesgo Institucional */}
        <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-100 lg:col-span-2">
             <h3 className="text-sm font-semibold text-[#005844] uppercase mb-4 tracking-wider border-b-2 border-[#C59B38] inline-block pb-1">
                Variables de Riesgo Institucional (Grupo 5)
            </h3>
            
            {/* Indicadores Principales */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                <div className="bg-slate-50 p-3 rounded-lg text-center border border-slate-100">
                    <span className="block text-2xl font-bold text-[#005844]">{riesgo.conciliacionSaldos}%</span>
                    <span className="text-xs text-slate-500 uppercase">Conciliación Saldos</span>
                </div>
                <div className="bg-slate-50 p-3 rounded-lg text-center border border-slate-100">
                    <span className="block text-2xl font-bold text-orange-500">{riesgo.reincidenciaObservaciones}%</span>
                    <span className="text-xs text-slate-500 uppercase">Reincidencia</span>
                </div>
                <div className="bg-slate-50 p-3 rounded-lg text-center border border-slate-100">
                    <span className="block text-2xl font-bold text-slate-700">{riesgo.tiempoRespuesta}d</span>
                    <span className="text-xs text-slate-500 uppercase">Tiempo Respuesta</span>
                </div>
                <div className="bg-slate-50 p-3 rounded-lg text-center border border-slate-100">
                    <span className={`block text-2xl font-bold ${riesgo.rotacionPersonal === 'Alta' ? 'text-red-500' : 'text-[#005844]'}`}>
                        {riesgo.rotacionPersonal}
                    </span>
                    <span className="text-xs text-slate-500 uppercase">Rotación Personal</span>
                </div>
            </div>

            {/* Análisis Complementario */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                    <h4 className="text-xs font-bold text-slate-700 uppercase mb-2 flex items-center gap-2">
                        <Settings className="w-4 h-4" /> Eventos & Sistemas
                    </h4>
                    <ul className="space-y-2">
                        <li className="text-sm flex items-center gap-2">
                            <div className={`w-2 h-2 rounded-full ${riesgo.cambiosSistemasContables ? 'bg-orange-400' : 'bg-slate-300'}`}></div>
                            <span className="text-slate-600">Cambios Sistemas Contables:</span>
                            <span className="font-medium text-slate-800">{riesgo.cambiosSistemasContables ? 'Reciente' : 'Sin cambios'}</span>
                        </li>
                         <li className="text-sm flex items-start gap-2">
                            <div className="w-2 h-2 rounded-full bg-[#005844] mt-1.5"></div>
                            <span className="text-slate-600">Eventos Administrativos:</span>
                        </li>
                        <div className="pl-4">
                            {riesgo.eventosAdministrativos.map((evento, idx) => (
                                <span key={idx} className="block text-xs bg-blue-50 text-blue-700 px-2 py-1 rounded mb-1 border border-blue-100">
                                    {evento}
                                </span>
                            ))}
                        </div>
                    </ul>
                </div>
                
                <div>
                    <h4 className="text-xs font-bold text-slate-700 uppercase mb-2 flex items-center gap-2">
                        <Calendar className="w-4 h-4" /> Formación del Personal
                    </h4>
                    <div className="bg-slate-50 p-3 rounded-lg border border-slate-100 h-full">
                        <p className="text-sm text-slate-600 italic">"{riesgo.formacionPersonal}"</p>
                        <div className="mt-2 flex gap-2">
                            <span className="text-[10px] bg-white border border-slate-200 px-2 py-0.5 rounded text-slate-500">Impacto: Medio</span>
                            <span className="text-[10px] bg-white border border-slate-200 px-2 py-0.5 rounded text-slate-500">Estabilidad: {riesgo.rotacionPersonal}</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
      </div>

      {/* Nueva Sección de Interacciones por Pestañas */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
        <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold text-slate-800">Historial de Interacciones y Doctrina</h3>
            <span className="text-xs text-slate-400 bg-slate-100 px-2 py-1 rounded-full">Expediente Digital</span>
        </div>

        {/* Tabs Header */}
        <div className="flex border-b border-slate-200 mb-6 overflow-x-auto">
            {tabs.map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                    <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id as TabType)}
                        className={`flex items-center gap-2 px-6 py-3 text-sm font-medium transition-colors whitespace-nowrap border-b-2 -mb-px ${
                            isActive 
                            ? 'border-[#005844] text-[#005844]' 
                            : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'
                        }`}
                    >
                        <Icon className="w-4 h-4" />
                        {tab.label}
                    </button>
                );
            })}
        </div>

        {/* Tabs Content */}
        <div className="animate-fade-in">
            {filteredData.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {filteredData.map((item) => (
                        <div 
                            key={item.id} 
                            onClick={() => handleViewDetail(item)}
                            className="border border-slate-200 rounded-lg p-4 hover:shadow-md hover:border-[#C59B38] transition-all bg-slate-50/30 cursor-pointer group relative flex flex-col h-full"
                        >
                            <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
                                <button onClick={(e) => { e.stopPropagation(); handleViewDetail(item); }} title="Abrir detalle">
                                     <ExternalLink className="w-4 h-4 text-[#005844]" />
                                </button>
                            </div>
                            <div className="flex justify-between items-start mb-2">
                                <span className="text-xs font-mono bg-white border border-slate-200 px-2 py-0.5 rounded text-slate-500 group-hover:text-[#005844] transition-colors">{item.id}</span>
                                <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full ${
                                    item.estado === 'Cerrado' ? 'bg-green-100 text-green-700' :
                                    item.estado === 'Abierto' ? 'bg-red-100 text-red-700' :
                                    'bg-yellow-100 text-yellow-700'
                                }`}>
                                    {item.estado}
                                </span>
                            </div>
                            <h4 className="text-sm font-bold text-slate-800 mb-1 group-hover:text-[#005844] transition-colors">{item.tipo}</h4>
                            <p className="text-sm text-slate-600 mb-3 line-clamp-2">{item.descripcion}</p>
                            
                            <div className="mt-auto pt-3 border-t border-slate-100 flex justify-between items-center">
                                <div className="flex items-center gap-1 text-xs text-slate-400">
                                    <Calendar className="w-3 h-3" />
                                    {item.periodoReporte}
                                </div>
                                <button 
                                    onClick={(e) => { e.stopPropagation(); handleViewDetail(item); }}
                                    className="text-xs font-bold text-[#005844] flex items-center gap-1 hover:underline bg-white px-2 py-1 rounded border border-slate-200 shadow-sm"
                                >
                                    <Eye className="w-3 h-3" />
                                    Ver Detalle
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="text-center py-12 text-slate-400 bg-slate-50 rounded-lg border border-dashed border-slate-200">
                    <p>No hay registros disponibles para esta categoría.</p>
                </div>
            )}
        </div>
      </div>

      {/* Modal Detalle Interacción */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Detalle de la Interacción"
      >
        {selectedInteraction && (
            <div className="space-y-6">
                <div className="bg-slate-50 p-4 rounded-lg border border-slate-100">
                    <div className="flex justify-between items-start mb-2">
                        <span className="text-xs font-mono text-slate-400">ID: {selectedInteraction.id}</span>
                        <span className={`text-xs px-2 py-0.5 rounded-full font-bold uppercase ${
                             selectedInteraction.estado === 'Cerrado' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                        }`}>
                            {selectedInteraction.estado}
                        </span>
                    </div>
                    <h4 className="text-lg font-bold text-[#005844] mb-1">{selectedInteraction.tipo}</h4>
                    <p className="text-sm text-slate-700">{selectedInteraction.descripcion}</p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <p className="text-xs font-bold text-slate-500 uppercase mb-1">Periodo Reporte</p>
                        <p className="text-sm text-slate-800 flex items-center gap-1">
                            <Calendar className="w-4 h-4 text-[#C59B38]" />
                            {selectedInteraction.periodoReporte}
                        </p>
                    </div>
                    <div>
                        <p className="text-xs font-bold text-slate-500 uppercase mb-1">Fuente Información</p>
                        <p className="text-sm text-slate-800 flex items-center gap-1">
                            <Database className="w-4 h-4 text-[#C59B38]" />
                            {selectedInteraction.fuenteInformacion}
                        </p>
                    </div>
                    <div>
                         <p className="text-xs font-bold text-slate-500 uppercase mb-1">Fecha Envío</p>
                         <p className="text-sm text-slate-800">{selectedInteraction.fechaEnvio || 'N/A'}</p>
                    </div>
                    <div>
                         <p className="text-xs font-bold text-slate-500 uppercase mb-1">Fecha Validación</p>
                         <p className="text-sm text-slate-800">{selectedInteraction.fechaValidacion || 'Pendiente'}</p>
                    </div>
                </div>

                {selectedInteraction.opinionCGR && (
                    <div className="border-t border-slate-100 pt-4">
                         <p className="text-xs font-bold text-slate-500 uppercase mb-2">Dictamen / Opinión</p>
                         <div className="bg-white border border-slate-200 p-3 rounded text-sm text-slate-700">
                            <span className="font-bold text-[#005844]">Resultado: </span> {selectedInteraction.opinionCGR}
                            {selectedInteraction.hallazgosCGR && (
                                <span className="block mt-1 text-xs text-slate-500">Cantidad Hallazgos: {selectedInteraction.hallazgosCGR}</span>
                            )}
                         </div>
                    </div>
                )}

                <div className="flex justify-end pt-4">
                    <button 
                        onClick={() => setIsModalOpen(false)}
                        className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-sm font-medium"
                    >
                        Cerrar
                    </button>
                </div>
            </div>
        )}
      </Modal>
    </div>
  );
};
