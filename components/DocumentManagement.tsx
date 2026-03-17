
import React, { useState, useRef, useEffect } from 'react';
import { Interaccion, UserRole } from '../types';
import { Search, Filter, Download, FileText, Upload, MoreHorizontal, CheckCircle, Loader2, Calendar, Database, Eye, Trash2, Lock, PlusCircle, X } from 'lucide-react';
import { Modal } from './Modal';

interface DocumentManagementProps {
  interacciones: Interaccion[];
  readOnly?: boolean;
  userRole?: UserRole;
  onAddInteraction?: (interaccion: Interaccion) => void;
}

export const DocumentManagement: React.FC<DocumentManagementProps> = ({ 
  interacciones, 
  readOnly = false, 
  userRole,
  onAddInteraction 
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [isUploading, setIsUploading] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [notification, setNotification] = useState<{msg: string, type: 'success' | 'info'} | null>(null);
  const [activeMenuId, setActiveMenuId] = useState<string | null>(null);
  
  // View Detail Modal State
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  const [selectedDoc, setSelectedDoc] = useState<Interaccion | null>(null);

  // Add Interaction Modal State
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newForm, setNewForm] = useState({
    tipo: 'Asistencia Técnica',
    descripcion: '',
    periodoReporte: '',
    estado: 'Abierto'
  });

  const fileInputRef = useRef<HTMLInputElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  const canRegister = userRole === 'ANALISTA' || userRole === 'COORDINADOR';

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setActiveMenuId(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const filteredDocs = interacciones.filter(doc => 
    doc.descripcion.toLowerCase().includes(searchTerm.toLowerCase()) ||
    doc.tipo.toLowerCase().includes(searchTerm.toLowerCase()) ||
    doc.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleUploadClick = () => {
    if (readOnly) return;
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const file = e.target.files[0];
      simulateUpload(file.name);
    }
  };

  const simulateUpload = (fileName: string) => {
    setIsUploading(true);
    setTimeout(() => {
      setIsUploading(false);
      showNotification(`Archivo "${fileName}" cargado y encriptado exitosamente.`, 'success');
      if (fileInputRef.current) fileInputRef.current.value = '';
    }, 2000);
  };

  const handleExport = () => {
    setIsExporting(true);
    setTimeout(() => {
      setIsExporting(false);
      showNotification('Reporte RF14 generado y descargado correctamente.', 'info');
    }, 1500);
  };

  const showNotification = (msg: string, type: 'success' | 'info') => {
    setNotification({ msg, type });
    setTimeout(() => setNotification(null), 4000);
  };

  const toggleMenu = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setActiveMenuId(activeMenuId === id ? null : id);
  };

  const handleViewDetail = (doc: Interaccion) => {
    setSelectedDoc(doc);
    setIsDetailModalOpen(true);
    setActiveMenuId(null);
  };

  const handleOpenAddModal = () => {
    setNewForm({
        tipo: 'Asistencia Técnica',
        descripcion: '',
        periodoReporte: new Date().getFullYear().toString(),
        estado: 'Abierto'
    });
    setIsAddModalOpen(true);
  };

  const handleSubmitNewInteraction = (e: React.FormEvent) => {
    e.preventDefault();
    if (onAddInteraction) {
        const newInteraction: Interaccion = {
            id: `INT-${new Date().getFullYear()}-${Math.floor(Math.random() * 1000).toString().padStart(3, '0')}`,
            ...newForm,
            fechaEnvio: new Date().toISOString().split('T')[0],
            fuenteInformacion: 'MANUAL',
            tipo: newForm.tipo as any,
            estado: newForm.estado as any
        };
        onAddInteraction(newInteraction);
        setIsAddModalOpen(false);
        showNotification('Interacción registrada exitosamente.', 'success');
    }
  };

  return (
    <div className="space-y-6 relative">
      {notification && (
        <div className="fixed top-4 right-4 z-50 animate-fade-in bg-[#005844] text-white px-6 py-4 rounded-lg shadow-2xl flex items-center gap-3">
          <CheckCircle className="w-5 h-5 text-[#C59B38]" />
          <div>
            <p className="font-medium text-sm">{notification.msg}</p>
          </div>
        </div>
      )}

      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
            <h2 className="text-2xl font-bold text-slate-800">Registro de Interacciones (Grupo 2)</h2>
            <p className="text-slate-500 text-sm">Interacciones técnico-contables, dictámenes y requerimientos.</p>
        </div>
        
        <div className="flex gap-3">
            {canRegister && (
                <button 
                    onClick={handleOpenAddModal}
                    className="bg-[#C59B38] hover:bg-[#a8842e] text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors shadow-sm font-medium text-sm"
                >
                    <PlusCircle className="w-4 h-4" />
                    <span>Registrar Interacción</span>
                </button>
            )}

            <input 
                type="file" 
                ref={fileInputRef} 
                className="hidden" 
                onChange={handleFileChange}
                accept=".pdf,.xlsx,.xml"
                disabled={readOnly}
            />
            {readOnly ? (
                <button disabled className="bg-slate-100 text-slate-400 px-4 py-2 rounded-lg flex items-center gap-2 cursor-not-allowed border border-slate-200 text-sm">
                    <Lock className="w-4 h-4" />
                    <span>Carga Deshabilitada</span>
                </button>
            ) : (
                <button 
                    onClick={handleUploadClick}
                    disabled={isUploading}
                    className="bg-[#005844] hover:bg-[#004535] disabled:bg-[#005844]/50 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors shadow-lg shadow-green-900/20 text-sm"
                >
                    {isUploading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Upload className="w-4 h-4" />}
                    <span>{isUploading ? 'Cargando...' : 'Cargar Soporte'}</span>
                </button>
            )}
        </div>
      </div>

      <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-100 flex flex-col md:flex-row gap-4">
        <div className="flex-1 relative">
            <Search className="w-5 h-5 text-slate-400 absolute left-3 top-2.5" />
            <input 
                type="text" 
                placeholder="Buscar por descripción, tipo, ID o fuente..." 
                className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#005844] focus:border-transparent"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
            />
        </div>
        <div className="flex gap-2">
            <button className="px-4 py-2 border border-slate-200 rounded-lg text-slate-600 hover:bg-slate-50 flex items-center gap-2">
                <Filter className="w-4 h-4" />
                <span>Filtros</span>
            </button>
            <button 
                onClick={handleExport}
                disabled={isExporting}
                className="px-4 py-2 border border-slate-200 rounded-lg text-slate-600 hover:bg-slate-50 flex items-center gap-2 disabled:opacity-50"
            >
                {isExporting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Download className="w-4 h-4" />}
                <span>Exportar</span>
            </button>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden overflow-x-auto min-h-[400px]">
        <table className="w-full text-left border-collapse min-w-[800px]">
            <thead>
                <tr className="bg-slate-50 border-b border-slate-100">
                    <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Detalle Interacción</th>
                    <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Periodo / Fuente</th>
                    <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Fechas Clave</th>
                    <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Tipo / Opinión</th>
                    <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Estado</th>
                    <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Acciones</th>
                </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
                {filteredDocs.map((doc) => (
                    <tr key={doc.id} className="hover:bg-slate-50 transition-colors">
                        <td className="px-6 py-4">
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-green-50 text-[#005844] rounded-lg">
                                    <FileText className="w-5 h-5" />
                                </div>
                                <div>
                                    <p className="font-medium text-slate-800 text-sm">{doc.descripcion}</p>
                                    <p className="text-xs text-slate-400">ID: {doc.id}</p>
                                </div>
                            </div>
                        </td>
                        <td className="px-6 py-4">
                            <div className="space-y-1">
                                <div className="flex items-center gap-1 text-sm text-slate-700">
                                    <Calendar className="w-3 h-3 text-slate-400" />
                                    {doc.periodoReporte}
                                </div>
                                <div className="flex items-center gap-1 text-xs text-slate-500">
                                    <Database className="w-3 h-3" />
                                    Fuente: {doc.fuenteInformacion}
                                </div>
                            </div>
                        </td>
                        <td className="px-6 py-4">
                            <div className="space-y-1 text-xs">
                                {doc.fechaEnvio && <div className="text-slate-600"><span className="font-medium">Envío:</span> {doc.fechaEnvio}</div>}
                                {doc.fechaValidacion && <div className="text-[#005844]"><span className="font-medium">Validado:</span> {doc.fechaValidacion}</div>}
                                {!doc.fechaEnvio && !doc.fechaValidacion && <span className="text-slate-400">-</span>}
                            </div>
                        </td>
                        <td className="px-6 py-4">
                             <div className="space-y-1">
                                <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-slate-100 text-slate-800 border border-slate-200">
                                    {doc.tipo}
                                </span>
                                {doc.opinionCGR && (
                                    <div className="text-xs font-bold text-[#005844] mt-1 px-1">
                                        Dictamen: {doc.opinionCGR}
                                    </div>
                                )}
                             </div>
                        </td>
                        <td className="px-6 py-4">
                            <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium ${
                                doc.estado === 'Cerrado' ? 'bg-green-100 text-green-800' :
                                doc.estado === 'Abierto' ? 'bg-red-100 text-red-800' :
                                'bg-yellow-100 text-yellow-800'
                            }`}>
                                <span className={`w-1.5 h-1.5 rounded-full ${
                                    doc.estado === 'Cerrado' ? 'bg-[#005844]' :
                                    doc.estado === 'Abierto' ? 'bg-red-600' :
                                    'bg-yellow-600'
                                }`}></span>
                                {doc.estado}
                            </span>
                        </td>
                        <td className="px-6 py-4 relative">
                            <button 
                                onClick={(e) => toggleMenu(doc.id, e)}
                                className="text-slate-400 hover:text-[#005844] p-2 rounded-full hover:bg-green-50 transition-colors"
                            >
                                <MoreHorizontal className="w-5 h-5" />
                            </button>

                            {/* Action Menu */}
                            {activeMenuId === doc.id && (
                                <div 
                                    ref={menuRef}
                                    className="absolute right-8 top-8 w-48 bg-white rounded-lg shadow-xl border border-slate-100 z-20 overflow-hidden animate-fade-in"
                                >
                                    <ul className="py-1">
                                        <li>
                                            <button 
                                                onClick={() => handleViewDetail(doc)}
                                                className="w-full px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 flex items-center gap-2 text-left"
                                            >
                                                <Eye className="w-4 h-4 text-slate-400" /> Ver Detalle
                                            </button>
                                        </li>
                                        <li>
                                            <button 
                                                 onClick={() => {setActiveMenuId(null); showNotification('Descargando documento original...', 'success');}}
                                                className="w-full px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 flex items-center gap-2 text-left"
                                            >
                                                <Download className="w-4 h-4 text-slate-400" /> Descargar
                                            </button>
                                        </li>
                                        {!readOnly && (
                                            <li className="border-t border-slate-100">
                                                <button 
                                                    onClick={() => {setActiveMenuId(null); showNotification('Permisos insuficientes para eliminar registros oficiales.', 'info');}}
                                                    className="w-full px-4 py-2 text-sm text-red-600 hover:bg-red-50 flex items-center gap-2 text-left"
                                                >
                                                    <Trash2 className="w-4 h-4" /> Eliminar
                                                </button>
                                            </li>
                                        )}
                                    </ul>
                                </div>
                            )}
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
      </div>

      {/* Modal Ver Detalle */}
      <Modal
        isOpen={isDetailModalOpen}
        onClose={() => setIsDetailModalOpen(false)}
        title="Detalle de la Interacción"
      >
        {selectedDoc && (
            <div className="space-y-6">
                <div className="bg-slate-50 p-4 rounded-lg border border-slate-100">
                    <div className="flex justify-between items-start mb-2">
                        <span className="text-xs font-mono text-slate-400">ID: {selectedDoc.id}</span>
                        <span className={`text-xs px-2 py-0.5 rounded-full font-bold uppercase ${
                             selectedDoc.estado === 'Cerrado' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                        }`}>
                            {selectedDoc.estado}
                        </span>
                    </div>
                    <h4 className="text-lg font-bold text-[#005844] mb-1">{selectedDoc.tipo}</h4>
                    <p className="text-sm text-slate-700">{selectedDoc.descripcion}</p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <p className="text-xs font-bold text-slate-500 uppercase mb-1">Periodo Reporte</p>
                        <p className="text-sm text-slate-800 flex items-center gap-1">
                            <Calendar className="w-4 h-4 text-[#C59B38]" />
                            {selectedDoc.periodoReporte}
                        </p>
                    </div>
                    <div>
                        <p className="text-xs font-bold text-slate-500 uppercase mb-1">Fuente Información</p>
                        <p className="text-sm text-slate-800 flex items-center gap-1">
                            <Database className="w-4 h-4 text-[#C59B38]" />
                            {selectedDoc.fuenteInformacion}
                        </p>
                    </div>
                    <div>
                         <p className="text-xs font-bold text-slate-500 uppercase mb-1">Fecha Envío</p>
                         <p className="text-sm text-slate-800">{selectedDoc.fechaEnvio || 'N/A'}</p>
                    </div>
                    <div>
                         <p className="text-xs font-bold text-slate-500 uppercase mb-1">Fecha Validación</p>
                         <p className="text-sm text-slate-800">{selectedDoc.fechaValidacion || 'Pendiente'}</p>
                    </div>
                </div>

                {selectedDoc.opinionCGR && (
                    <div className="border-t border-slate-100 pt-4">
                         <p className="text-xs font-bold text-slate-500 uppercase mb-2">Dictamen / Opinión</p>
                         <div className="bg-white border border-slate-200 p-3 rounded text-sm text-slate-700">
                            <span className="font-bold text-[#005844]">Resultado: </span> {selectedDoc.opinionCGR}
                            {selectedDoc.hallazgosCGR && (
                                <span className="block mt-1 text-xs text-slate-500">Cantidad Hallazgos: {selectedDoc.hallazgosCGR}</span>
                            )}
                         </div>
                    </div>
                )}

                <div className="flex justify-end pt-4">
                    <button 
                        onClick={() => setIsDetailModalOpen(false)}
                        className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-sm font-medium"
                    >
                        Cerrar
                    </button>
                </div>
            </div>
        )}
      </Modal>

      {/* Modal Registro Manual (Analista/Coordinador) */}
      <Modal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        title="Registrar Nueva Interacción"
      >
         <form onSubmit={handleSubmitNewInteraction} className="space-y-4">
            <div className="bg-blue-50 p-3 rounded-lg border border-blue-100 text-xs text-blue-800 mb-4">
                Esta acción registrará una interacción manual en la hoja de vida de la entidad.
            </div>

            <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Tipo de Interacción</label>
                <select 
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-[#005844] focus:border-[#005844] text-sm"
                    value={newForm.tipo}
                    onChange={(e) => setNewForm({...newForm, tipo: e.target.value})}
                >
                    <option>Asistencia Técnica</option>
                    <option>Mesa de Trabajo</option>
                    <option>Capacitación</option>
                    <option>Requerimiento Formal</option>
                    <option>Consulta</option>
                </select>
            </div>

            <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Periodo de Reporte / Vigencia</label>
                <input 
                    type="text"
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-[#005844] focus:border-[#005844] text-sm"
                    value={newForm.periodoReporte}
                    onChange={(e) => setNewForm({...newForm, periodoReporte: e.target.value})}
                    placeholder="Ej: 2024-Q1"
                />
            </div>

            <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Descripción Detallada</label>
                <textarea 
                    required
                    rows={3}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-[#005844] focus:border-[#005844] text-sm"
                    value={newForm.descripcion}
                    onChange={(e) => setNewForm({...newForm, descripcion: e.target.value})}
                    placeholder="Describa el objetivo o resultado de la interacción..."
                ></textarea>
            </div>

            <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Estado Inicial</label>
                <select 
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-[#005844] focus:border-[#005844] text-sm"
                    value={newForm.estado}
                    onChange={(e) => setNewForm({...newForm, estado: e.target.value})}
                >
                    <option value="Abierto">Abierto</option>
                    <option value="En Proceso">En Proceso</option>
                    <option value="Cerrado">Cerrado</option>
                </select>
            </div>

            <div className="flex gap-3 pt-4 border-t border-slate-100">
                <button 
                    type="button"
                    onClick={() => setIsAddModalOpen(false)}
                    className="flex-1 px-4 py-2 border border-slate-300 rounded-lg text-slate-700 text-sm font-medium hover:bg-slate-50"
                >
                    Cancelar
                </button>
                <button 
                    type="submit"
                    className="flex-1 px-4 py-2 bg-[#005844] text-white rounded-lg text-sm font-medium hover:bg-[#004535]"
                >
                    Registrar
                </button>
            </div>
         </form>
      </Modal>
    </div>
  );
};
