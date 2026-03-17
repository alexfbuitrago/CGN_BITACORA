
import React from 'react';
import { LayoutDashboard, FolderOpen, ShieldCheck, BarChart3, LogOut } from 'lucide-react';
import { ModuloActivo, User } from '../types';

interface SidebarProps {
  activeModule: ModuloActivo;
  setActiveModule: (modulo: ModuloActivo) => void;
  user: User | null;
  onLogout: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeModule, setActiveModule, user, onLogout }) => {
  const menuItems = [
    {
      id: 'EXPEDIENTE_DIGITAL' as ModuloActivo,
      label: 'Expediente Digital Central',
      subLabel: 'Hoja de Vida 360°',
      icon: LayoutDashboard,
    },
    {
      id: 'GESTION_DOCUMENTAL' as ModuloActivo,
      label: 'Gestión Documental',
      subLabel: 'SGDEA',
      icon: FolderOpen,
    },
    {
      id: 'VALIDACION_AUDITORIA' as ModuloActivo,
      label: 'Revisión de Proceso',
      subLabel: 'Control',
      icon: ShieldCheck,
    },
    {
      id: 'REPORTES_ANALITICA' as ModuloActivo,
      label: 'Reportes y Analítica',
      subLabel: 'Dashboards',
      icon: BarChart3,
    },
  ];

  return (
    <div className="w-64 bg-[#005844] text-white flex flex-col h-screen fixed left-0 top-0 shadow-xl z-50 transition-all duration-300">
      <div className="p-4 bg-white border-b border-[#004535]">
        <div className="flex flex-col items-center gap-2">
            <img 
              src="https://www.contaduria.gov.co/o/cgn-mytheme-theme/images/logo-horizontal-cgn.svg" 
              alt="Logo Contaduría General de la Nación" 
              className="h-16 w-auto object-contain"
            />
            <div className="text-center mt-1">
              <span className="text-[#005844] font-bold text-sm tracking-tight block">Hoja de Vida ECP</span>
              <p className="text-[10px] text-slate-500 uppercase">Contaduría General de la Nación</p>
            </div>
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto py-4">
        <ul className="space-y-1 px-3">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeModule === item.id;
            return (
              <li key={item.id}>
                <button
                  onClick={() => setActiveModule(item.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 group ${
                    isActive
                      ? 'bg-[#004535] text-white shadow-md border-l-4 border-[#C59B38]' // Gold accent
                      : 'text-slate-100 hover:bg-[#006b52] hover:text-white'
                  }`}
                >
                  <Icon className={`w-5 h-5 ${isActive ? 'text-[#C59B38]' : 'text-slate-300 group-hover:text-white'}`} />
                  <div className="text-left">
                    <div className="font-medium text-sm">{item.label}</div>
                    <div className="text-[10px] opacity-80 uppercase tracking-wider">{item.subLabel}</div>
                  </div>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="p-4 border-t border-[#004535] bg-[#004d3b]">
        <div className="mb-3 px-2">
            <p className="text-xs text-slate-300 uppercase">Usuario Conectado</p>
            <p className="text-sm font-bold truncate">{user?.name || 'Invitado'}</p>
            <p className="text-[10px] text-[#C59B38] font-medium border border-[#C59B38]/30 inline-block px-1 rounded mt-1">{user?.role || 'N/A'}</p>
        </div>
        <button 
            onClick={onLogout}
            className="flex items-center gap-2 text-slate-200 hover:text-white transition-colors px-4 py-2 text-sm w-full justify-center bg-[#003b2d] rounded hover:bg-[#002e23]"
        >
          <LogOut className="w-4 h-4" />
          <span>Cerrar Sesión</span>
        </button>
      </div>
    </div>
  );
};
