
import React, { useState } from 'react';
import { Shield, CheckSquare, History, UserCheck, Lock, FileEdit, CheckCircle2, AlertTriangle, Scale, BookOpen, FileText, Calendar, Paperclip, ArrowRight, Plus, Trash2, Users, DollarSign, Clock } from 'lucide-react';
import { Hallazgo } from '../types';
import { Modal } from './Modal';

interface AuditValidationProps {
  hallazgos: Hallazgo[];
  readOnly?: boolean;
}

interface ActivityDetail {
  id: string;
  descripcion: string;
  fechaInicio: string;
  fechaFin: string;
  recursosHumanos: string;
  recursosFinancieros: string;
}

export const AuditValidation: React.FC<AuditValidationProps> = ({ hallazgos: initialHallazgos, readOnly = false }) => {
  const [hallazgos, setHallazgos] = useState(initialHallazgos);
  
  // Modals State
  const [isPlanModalOpen, setIsPlanModalOpen] = useState(false);
  const [isEvidenceModalOpen, setIsEvidenceModalOpen] = useState(false);
  const [isActivityModalOpen, setIsActivityModalOpen] = useState(false); // Nueva modal para actividades
  
  const [selectedHallazgo, setSelectedHallazgo] = useState<Hallazgo | null>(null);
  const [successMsg, setSuccessMsg] = useState('');

  // Plan Form States
  const [accionMejora, setAccionMejora] = useState('');
  const [fechaCompromiso, setFechaCompromiso] = useState('');
  const [responsable, setResponsable] = useState('');
  const [productos, setProductos] = useState('');
  
  // State para la lista detallada de actividades
  const [activities, setActivities] = useState<ActivityDetail[]>([]);
  
  // State para el formulario de nueva actividad
  const [newActivity, setNewActivity] = useState<ActivityDetail>({
    id: '',
    descripcion: '',
    fechaInicio: '',
    fechaFin: '',
    recursosHumanos: '',
    recursosFinancieros: ''
  });

  const openPlanModal = (hallazgo: Hallazgo) => {
    if (readOnly) return;
    setSelectedHallazgo(hallazgo);
    // Reset form
    setAccionMejora('');
    setFechaCompromiso('');
    setResponsable('');
    setProductos('');
    setActivities([]); // Reiniciar actividades
    setIsPlanModalOpen(true);
  };

  const openEvidenceModal = (hallazgo: Hallazgo) => {
    setSelectedHallazgo(hallazgo);
    setIsEvidenceModalOpen(true);
  };

  const handleAddActivity = (e: React.FormEvent) => {
    e.preventDefault();
    const activity: ActivityDetail = {
        ...newActivity,
        id: Date.now().toString()
    };
    setActivities([...activities, activity]);
    setIsActivityModalOpen(false);
    // Reset new activity form
    setNewActivity({
        id: '',
        descripcion: '',
        fechaInicio: '',
        fechaFin: '',
        recursosHumanos: '',
        recursosFinancieros: ''
    });
  };

  const handleDeleteActivity = (id: string) => {
      setActivities(activities.filter(a => a.id !== id));
  };

  const handleRegisterPlan = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (selectedHallazgo) {
      // Formatear actividades para guardar como string (compatibilidad con types)
      const cronogramaString = activities.map((a, i) => 
        `${i + 1}. ${a.descripcion} (${a.fechaInicio} al ${a.fechaFin})`
      ).join('\n');

      const recursosString = activities.map((a, i) => 
        `${i + 1}. ${a.descripcion}: RRHH[${a.recursosHumanos}] - FIN[${a.recursosFinancieros}]`
      ).join('\n');

      const updatedHallazgos = hallazgos.map(h => 
        h.id === selectedHallazgo.id ? { 
            ...h, 
            estado: 'En Plan de Mejora' as const,
            planMejoramiento: {
                accionMejora,
                fechaCompromiso,
                responsable,
                cronogramaActividades: cronogramaString || 'Sin actividades detalladas',
                recursosNecesarios: recursosString || 'Sin recursos detallados',
                productosEntregables: productos
            },
            trazabilidad: [
                ...(h.trazabilidad || []),
                {
                    fecha: new Date().toISOString().slice(0, 16).replace('T', ' '),
                    usuario: 'Usuario Actual (ECP)',
                    accion: `Registro de Plan de Mejoramiento con ${activities.length} actividades detalladas`,
                    tipo: 'USUARIO' as const
                }
            ]
        } : h
      );
      setHallazgos(updatedHallazgos);
      
      setSuccessMsg(`Plan de Mejoramiento registrado para el hallazgo ${selectedHallazgo.id}`);
      setIsPlanModalOpen(false);
      setTimeout(() => setSuccessMsg(''), 4000);
    }
  };

  const unconciledFindings = hallazgos.filter(h => h.saldoNoConciliado);

  return (
    <div className="space-y-6 relative">
      {successMsg && (
        <div className="fixed bottom-6 right-6 z-50 animate-fade-in bg-[#005844] text-white px-6 py-4 rounded-lg shadow-2xl flex items-center gap-3">
          <CheckCircle2 className="w-6 h-6 text-[#C59B38]" />
          <span className="font-medium">{successMsg}</span>
        </div>
      )}

      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
            <h2 className="text-2xl font-bold text-slate-800">Evaluación RCP y Estado Contable (Grupos 3 & 4)</h2>
            <p className="text-slate-500 text-sm">Control de hallazgos, saldos no conciliados y cumplimiento normativo.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Columna Principal: Hallazgos y Saldos */}
        <div className="lg:col-span-2 space-y-6">
            
            {/* Section: Saldos No Conciliados (Grupo 4) */}
            {unconciledFindings.length > 0 && (
                <div className="bg-red-50 rounded-xl shadow-sm border border-red-100 p-6">
                     <h3 className="font-bold text-red-800 mb-4 flex items-center gap-2">
                        <Scale className="w-5 h-5" />
                        Saldos No Conciliados (Grupo 4)
                    </h3>
                    <div className="space-y-3">
                        {unconciledFindings.map(h => (
                            <div key={h.id} className="bg-white border-l-4 border-red-500 rounded-r-lg p-4 shadow-sm">
                                <div className="flex justify-between items-start">
                                    <div>
                                        <p className="font-bold text-slate-800 text-sm">{h.saldoNoConciliado?.cuenta}</p>
                                        <p className="text-xs text-slate-500 mt-1">Causa: {h.saldoNoConciliado?.causa}</p>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-red-600 font-bold">${h.saldoNoConciliado?.monto.toLocaleString()}</p>
                                        <p className="text-xs text-slate-400">Antigüedad: {h.saldoNoConciliado?.antiguedad}</p>
                                    </div>
                                </div>
                                {h.evaluacionControlInterno && (
                                    <div className="mt-2 p-2 bg-slate-50 rounded text-xs text-slate-600 border border-slate-100">
                                        <strong>Control Interno:</strong> {h.evaluacionControlInterno}
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Section: Gestión de Hallazgos (Grupo 3) */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-6">
                <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
                    <CheckSquare className="w-5 h-5 text-[#005844]" />
                    Evaluación de Cumplimiento RCP (Grupo 3)
                </h3>
                
                <div className="space-y-4">
                    {hallazgos.filter(h => h.estado !== 'Subsanado').map(hallazgo => (
                        <div key={hallazgo.id} className="border border-slate-200 rounded-lg p-4 hover:border-[#005844]/50 transition-colors bg-slate-50/50">
                            <div className="flex justify-between items-start mb-2">
                                <div className="flex gap-2">
                                    <span className={`px-2 py-1 text-xs font-bold rounded uppercase ${
                                        hallazgo.criticidad === 'Alta' ? 'bg-red-100 text-red-700' : 'bg-yellow-100 text-yellow-700'
                                    }`}>
                                        {hallazgo.criticidad}
                                    </span>
                                    <span className={`px-2 py-1 text-xs font-bold rounded uppercase ${
                                        hallazgo.estado === 'En Plan de Mejora' ? 'bg-blue-100 text-blue-700' : 'bg-slate-200 text-slate-600'
                                    }`}>
                                        {hallazgo.estado}
                                    </span>
                                </div>
                                <span className="text-xs font-mono text-slate-400">ID: {hallazgo.id}</span>
                            </div>
                            <h4 className="font-semibold text-slate-800 mb-1">{hallazgo.descripcion}</h4>
                            
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-2 mt-2 mb-3">
                                <div className="flex items-start gap-2 text-xs text-slate-600 bg-white p-2 rounded border border-slate-100">
                                    <BookOpen className="w-3 h-3 mt-0.5 text-[#005844]" />
                                    <div>
                                        <span className="font-bold block text-[#005844]">Norma Afectada:</span>
                                        {hallazgo.normaAfectada}
                                    </div>
                                </div>
                                <div className="flex items-start gap-2 text-xs text-slate-600 bg-white p-2 rounded border border-slate-100">
                                    <AlertTriangle className="w-3 h-3 mt-0.5 text-orange-500" />
                                    <div>
                                        <span className="font-bold block text-orange-700">Principio / Tipo Error:</span>
                                        {hallazgo.principioIncumplido} ({hallazgo.tipoError})
                                    </div>
                                </div>
                            </div>
                            
                            <div className="flex gap-3 pt-3 border-t border-slate-200">
                                {hallazgo.estado === 'Pendiente' && (
                                    <button 
                                        onClick={() => openPlanModal(hallazgo)}
                                        disabled={readOnly}
                                        className={`flex-1 text-white text-sm py-2 rounded-lg font-medium transition-colors flex justify-center items-center gap-2 ${
                                            readOnly 
                                            ? 'bg-slate-300 cursor-not-allowed' 
                                            : 'bg-[#005844] hover:bg-[#004535]'
                                        }`}
                                    >
                                        {readOnly ? <Lock className="w-4 h-4" /> : <FileEdit className="w-4 h-4" />}
                                        {readOnly ? 'Modificación Restringida' : 'Registrar Plan de Mejoramiento'}
                                    </button>
                                )}
                                <button 
                                    onClick={() => openEvidenceModal(hallazgo)}
                                    className="flex-1 bg-white border border-slate-300 text-slate-700 text-sm py-2 rounded-lg font-medium hover:bg-slate-50 transition-colors flex justify-center items-center gap-2"
                                >
                                    <History className="w-4 h-4" />
                                    Ver Evidencias y Trazabilidad
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>

        {/* Audit Log (Renamed to Historial) */}
        <div className="lg:col-span-1">
             <div className="bg-[#005844] text-white rounded-xl shadow-lg border border-[#004535] p-6 h-full sticky top-6">
                <h3 className="font-bold mb-6 flex items-center gap-2 text-[#C59B38]">
                    <History className="w-5 h-5" />
                    Historial de Eventos (Log)
                </h3>
                
                <div className="relative pl-6 border-l border-[#00755c] space-y-8">
                    {[
                        { action: 'Registro Plan de Mejora HZ-001', user: 'Analista GIT - COTIZANTES', time: 'Hace 2 min', hash: '9a1d...4e5f' },
                        { action: 'Validación Saldos 2023', user: 'Sistema Automático', time: '10:42 AM', hash: '8f4a...9b2c' },
                        { action: 'Actualización Categoría', user: 'Admin Central', time: '09:15 AM', hash: '3d1c...2a4f' },
                    ].map((log, index) => (
                        <div key={index} className="relative group">
                             <span className="absolute -left-[29px] top-1 w-3 h-3 rounded-full bg-[#00755c] border-2 border-[#005844] group-hover:bg-[#C59B38] transition-colors"></span>
                             <div className="flex flex-col gap-1">
                                <span className="text-sm font-medium text-slate-100 group-hover:text-white">{log.action}</span>
                                <div className="flex items-center gap-2 text-xs text-slate-300">
                                    <UserCheck className="w-3 h-3" />
                                    {log.user}
                                </div>
                                <div className="flex items-center justify-between text-xs text-slate-300 mt-1">
                                    <span>{log.time}</span>
                                    <div className="flex items-center gap-1 font-mono bg-[#004535] px-1 rounded">
                                        <Lock className="w-2 h-2" />
                                        {log.hash}
                                    </div>
                                </div>
                             </div>
                        </div>
                    ))}
                </div>
             </div>
        </div>
      </div>

      {/* Modal Principal Registro Plan */}
      <Modal 
        isOpen={isPlanModalOpen} 
        onClose={() => setIsPlanModalOpen(false)}
        title="Registrar Plan de Mejoramiento Detallado"
        maxWidth="max-w-4xl"
      >
        <form onSubmit={handleRegisterPlan} className="space-y-6">
            {selectedHallazgo && (
                <div className="bg-orange-50 p-3 rounded-lg border border-orange-100 mb-4">
                    <p className="text-xs text-orange-800 font-bold uppercase mb-1">Hallazgo Asociado</p>
                    <p className="text-sm text-orange-900 mb-2">{selectedHallazgo.descripcion}</p>
                    <div className="flex gap-2 text-xs text-orange-800">
                        <span className="bg-orange-100 px-2 py-0.5 rounded">Error: {selectedHallazgo.tipoError}</span>
                        <span className="bg-orange-100 px-2 py-0.5 rounded">Principio: {selectedHallazgo.principioIncumplido}</span>
                    </div>
                </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                 <div className="md:col-span-2">
                    <label className="block text-sm font-bold text-slate-700 mb-1">Acción de Mejora (Objetivo Principal)</label>
                    <textarea 
                        required
                        rows={2}
                        className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-[#005844] focus:border-[#005844] outline-none text-sm"
                        placeholder="Objetivo estratégico del plan para subsanar el hallazgo..."
                        value={accionMejora}
                        onChange={(e) => setAccionMejora(e.target.value)}
                    ></textarea>
                </div>
                
                {/* Nueva Sección de Cronograma Detallado */}
                <div className="md:col-span-2">
                    <div className="flex justify-between items-end mb-2">
                        <label className="block text-sm font-bold text-slate-700">Cronograma de Actividades y Recursos</label>
                        <button 
                            type="button"
                            onClick={() => setIsActivityModalOpen(true)}
                            className="text-xs bg-[#005844] text-white px-3 py-1.5 rounded-lg flex items-center gap-1 hover:bg-[#004535] transition-colors"
                        >
                            <Plus className="w-3 h-3" /> Agregar Actividad
                        </button>
                    </div>
                    
                    <div className="border border-slate-200 rounded-lg overflow-hidden bg-slate-50 min-h-[150px]">
                        {activities.length > 0 ? (
                            <table className="w-full text-left text-sm">
                                <thead className="bg-slate-100 text-slate-600 text-xs uppercase">
                                    <tr>
                                        <th className="px-4 py-2 font-bold">Actividad</th>
                                        <th className="px-4 py-2 font-bold">Periodo</th>
                                        <th className="px-4 py-2 font-bold">Recursos</th>
                                        <th className="px-4 py-2 font-bold w-10"></th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-200">
                                    {activities.map((act, idx) => (
                                        <tr key={act.id} className="bg-white hover:bg-slate-50">
                                            <td className="px-4 py-2 align-top">
                                                <span className="font-bold text-[#005844] mr-1">{idx + 1}.</span>
                                                {act.descripcion}
                                            </td>
                                            <td className="px-4 py-2 align-top text-xs text-slate-600 whitespace-nowrap">
                                                <div className="flex flex-col">
                                                    <span><span className="font-semibold">Inicio:</span> {act.fechaInicio}</span>
                                                    <span><span className="font-semibold">Fin:</span> {act.fechaFin}</span>
                                                </div>
                                            </td>
                                            <td className="px-4 py-2 align-top text-xs">
                                                <div className="mb-1 flex items-start gap-1">
                                                    <Users className="w-3 h-3 mt-0.5 text-blue-500" />
                                                    <span className="text-slate-600">{act.recursosHumanos}</span>
                                                </div>
                                                <div className="flex items-start gap-1">
                                                    <DollarSign className="w-3 h-3 mt-0.5 text-green-500" />
                                                    <span className="text-slate-600">{act.recursosFinancieros}</span>
                                                </div>
                                            </td>
                                            <td className="px-4 py-2 align-top text-right">
                                                <button 
                                                    type="button"
                                                    onClick={() => handleDeleteActivity(act.id)}
                                                    className="text-red-400 hover:text-red-600 p-1"
                                                >
                                                    <Trash2 className="w-4 h-4" />
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        ) : (
                            <div className="flex flex-col items-center justify-center h-32 text-slate-400 text-sm">
                                <Clock className="w-8 h-8 mb-2 opacity-20" />
                                No se han registrado actividades detalladas.
                            </div>
                        )}
                    </div>
                    <p className="text-[10px] text-slate-500 mt-1">* Agregue cada fase o hito del plan con sus respectivos recursos.</p>
                </div>

                <div className="md:col-span-2">
                    <label className="block text-sm font-bold text-slate-700 mb-1">Productos / Entregables Finales</label>
                    <textarea 
                        required
                        rows={2}
                        className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-[#005844] outline-none text-sm"
                        placeholder="Documentos, manuales, ajustes contables o evidencias resultantes..."
                        value={productos}
                        onChange={(e) => setProductos(e.target.value)}
                    ></textarea>
                </div>
            </div>

            <div className="grid grid-cols-2 gap-4 bg-slate-50 p-3 rounded-lg border border-slate-100">
                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Fecha Compromiso Final</label>
                    <input 
                        type="date" 
                        required
                        className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-[#005844] outline-none text-sm"
                        value={fechaCompromiso}
                        onChange={(e) => setFechaCompromiso(e.target.value)}
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Responsable General (ECP)</label>
                    <input 
                        type="text" 
                        required
                        placeholder="Nombre o Cargo del Líder"
                        className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-[#005844] outline-none text-sm"
                        value={responsable}
                        onChange={(e) => setResponsable(e.target.value)}
                    />
                </div>
            </div>

            <div className="flex gap-3 pt-2 border-t border-slate-100">
                <button 
                    type="button" 
                    onClick={() => setIsPlanModalOpen(false)}
                    className="flex-1 px-4 py-2 border border-slate-300 rounded-lg text-slate-700 text-sm font-medium hover:bg-slate-50"
                >
                    Cancelar
                </button>
                <button 
                    type="submit"
                    disabled={activities.length === 0}
                    className="flex-1 px-4 py-2 bg-[#005844] rounded-lg text-white text-sm font-medium hover:bg-[#004535] shadow-md shadow-green-900/20 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    Registrar Plan Completo
                </button>
            </div>
        </form>
      </Modal>
    
      {/* Nueva Modal: Agregar Actividad Detallada */}
      <Modal
        isOpen={isActivityModalOpen}
        onClose={() => setIsActivityModalOpen(false)}
        title="Agregar Actividad al Cronograma"
        maxWidth="max-w-lg"
      >
          <form onSubmit={handleAddActivity} className="space-y-4">
              <div>
                  <label className="block text-sm font-bold text-slate-700 mb-1">Descripción de la Actividad</label>
                  <textarea 
                      required
                      rows={2}
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-[#005844] focus:border-[#005844] outline-none text-sm"
                      placeholder="Describa la tarea específica..."
                      value={newActivity.descripcion}
                      onChange={(e) => setNewActivity({...newActivity, descripcion: e.target.value})}
                  ></textarea>
              </div>

              <div className="grid grid-cols-2 gap-4">
                  <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Fecha Inicio</label>
                      <input 
                          type="date" 
                          required
                          className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-[#005844] outline-none text-sm"
                          value={newActivity.fechaInicio}
                          onChange={(e) => setNewActivity({...newActivity, fechaInicio: e.target.value})}
                      />
                  </div>
                  <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Fecha Fin</label>
                      <input 
                          type="date" 
                          required
                          className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-[#005844] outline-none text-sm"
                          value={newActivity.fechaFin}
                          onChange={(e) => setNewActivity({...newActivity, fechaFin: e.target.value})}
                      />
                  </div>
              </div>

              <div>
                  <label className="block text-sm font-bold text-slate-700 mb-1 flex items-center gap-2">
                      <Users className="w-4 h-4 text-slate-500" /> Recursos Humanos Necesarios
                  </label>
                  <input 
                      type="text"
                      required
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-[#005844] outline-none text-sm"
                      placeholder="Ej: Contador, Auxiliar, Asesor Externo..."
                      value={newActivity.recursosHumanos}
                      onChange={(e) => setNewActivity({...newActivity, recursosHumanos: e.target.value})}
                  />
              </div>

              <div>
                  <label className="block text-sm font-bold text-slate-700 mb-1 flex items-center gap-2">
                      <DollarSign className="w-4 h-4 text-slate-500" /> Recursos Financieros / Tecnológicos
                  </label>
                  <textarea
                      rows={2}
                      required
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-[#005844] outline-none text-sm"
                      placeholder="Ej: Presupuesto asignado, Software específico, Licencias..."
                      value={newActivity.recursosFinancieros}
                      onChange={(e) => setNewActivity({...newActivity, recursosFinancieros: e.target.value})}
                  />
              </div>

              <div className="flex gap-3 pt-4 border-t border-slate-100 mt-2">
                  <button 
                      type="button"
                      onClick={() => setIsActivityModalOpen(false)}
                      className="flex-1 px-4 py-2 border border-slate-300 rounded-lg text-slate-700 text-sm font-medium hover:bg-slate-50"
                  >
                      Cancelar
                  </button>
                  <button 
                      type="submit"
                      className="flex-1 px-4 py-2 bg-[#005844] text-white rounded-lg text-sm font-medium hover:bg-[#004535]"
                  >
                      Agregar al Cronograma
                  </button>
              </div>
          </form>
      </Modal>

      {/* Modal Trazabilidad y Evidencias */}
      <Modal
        isOpen={isEvidenceModalOpen}
        onClose={() => setIsEvidenceModalOpen(false)}
        title="Bitácora de Evidencias y Trazabilidad"
      >
         <div className="space-y-6">
            {selectedHallazgo && (
                <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
                     <h4 className="text-sm font-bold text-[#005844] mb-2">Resumen del Hallazgo</h4>
                     <p className="text-sm text-slate-700 mb-2">{selectedHallazgo.descripcion}</p>
                     
                     {selectedHallazgo.planMejoramiento && (
                         <div className="mt-3 pt-3 border-t border-slate-200">
                            <h5 className="text-xs font-bold text-slate-600 uppercase mb-2">Plan de Mejora Activo</h5>
                            <div className="grid grid-cols-2 gap-4 text-xs">
                                <div>
                                    <span className="block font-semibold text-slate-500">Responsable:</span>
                                    {selectedHallazgo.planMejoramiento.responsable}
                                </div>
                                <div>
                                    <span className="block font-semibold text-slate-500">Fecha Compromiso:</span>
                                    {selectedHallazgo.planMejoramiento.fechaCompromiso}
                                </div>
                            </div>
                         </div>
                     )}
                </div>
            )}

            <div>
                <h4 className="text-sm font-bold text-slate-800 mb-4 flex items-center gap-2">
                    <History className="w-4 h-4" /> Línea de Tiempo de Acciones
                </h4>
                <div className="relative pl-4 border-l-2 border-slate-200 space-y-6 ml-2">
                    {selectedHallazgo?.trazabilidad ? (
                        selectedHallazgo.trazabilidad.map((t, idx) => (
                            <div key={idx} className="relative">
                                <div className={`absolute -left-[21px] top-0 w-3 h-3 rounded-full border-2 border-white ${
                                    t.tipo === 'SISTEMA' ? 'bg-slate-400' :
                                    t.tipo === 'ARCHIVO' ? 'bg-blue-500' : 'bg-[#005844]'
                                }`}></div>
                                <p className="text-xs text-slate-400 mb-0.5">{t.fecha}</p>
                                <p className="text-sm font-medium text-slate-800">{t.accion}</p>
                                <p className="text-xs text-slate-500 flex items-center gap-1 mt-1">
                                    <UserCheck className="w-3 h-3" /> {t.usuario}
                                </p>
                                {t.detalle && (
                                    <div className="mt-2 bg-blue-50 text-blue-700 px-3 py-2 rounded text-xs flex items-center gap-2 border border-blue-100 w-fit">
                                        <Paperclip className="w-3 h-3" />
                                        {t.detalle}
                                    </div>
                                )}
                            </div>
                        ))
                    ) : (
                        <p className="text-sm text-slate-400 italic">No hay registros de trazabilidad.</p>
                    )}
                </div>
            </div>

            <div className="pt-4 border-t border-slate-100">
                <button 
                    onClick={() => setIsEvidenceModalOpen(false)}
                    className="w-full py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-sm font-medium transition-colors"
                >
                    Cerrar Vista
                </button>
            </div>
         </div>
      </Modal>
    </div>
  );
};
