
import React, { useState } from 'react';
import { Lock, Mail, ArrowRight, ShieldCheck } from 'lucide-react';
import { User, UserRole } from '../types';

interface LoginScreenProps {
  onLogin: (user: User) => void;
}

// Mock Users for demonstration - Expanded for Normative Frameworks
const MOCK_USERS: User[] = [
  {
    id: 'u1',
    name: 'Carlos Analista',
    email: 'analista@cgn.gov.co',
    role: 'ANALISTA',
    assignedEntities: ['31400000', '41300000', '210111001']
  },
  {
    id: 'u2',
    name: 'Diana Coordinadora',
    email: 'coord@cgn.gov.co',
    role: 'COORDINADOR',
    assignedNormativeFrame: 'ENTIDADES DE GOBIERNO'
  },
  {
    id: 'u3',
    name: 'Superintendencia Control',
    email: 'control@cgr.gov.co',
    role: 'CONTROL'
  },
  // Casos Específicos por Marco Normativo (Sin Pymes)
  {
    id: 'u4',
    name: 'Ecopetrol S.A. (Cotizante)',
    email: 'usuario@ecopetrol.com.co',
    role: 'ENTIDAD',
    entityCode: '31400000' // Marco: Empresas Cotizantes
  },
  {
    id: 'u5',
    name: 'Alcaldía Bogotá (Gobierno)',
    email: 'contador@bogota.gov.co',
    role: 'ENTIDAD',
    entityCode: '210111001' // Marco: Entidades de Gobierno
  },
  {
    id: 'u6',
    name: 'Acueducto Bogotá (No Cotizante)',
    email: 'tesoreria@acueducto.gov.co',
    role: 'ENTIDAD',
    entityCode: '234011001' // Marco: Empresas No Cotizantes (Reemplaza caso genérico)
  },
  {
    id: 'u7',
    name: 'EPS Convida (Liquidación)',
    email: 'liquidador@convida.gov.co',
    role: 'ENTIDAD',
    entityCode: '125825000' // Marco: Entidades en Liquidación
  }
];

export const LoginScreen: React.FC<LoginScreenProps> = ({ onLogin }) => {
  const [email, setEmail] = useState('analista@cgn.gov.co');
  const [password, setPassword] = useState('password');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    // Simulate API call
    setTimeout(() => {
      const user = MOCK_USERS.find(u => u.email.toLowerCase() === email.toLowerCase());
      
      if (user) {
        onLogin(user);
      } else {
        setError('Credenciales inválidas. Intente con los correos de demostración.');
        setIsLoading(false);
      }
    }, 1000);
  };

  const demoLogin = (roleUser: User) => {
    setEmail(roleUser.email);
    setPassword('demo123');
  };

  return (
    <div className="min-h-screen flex bg-slate-50">
      {/* Left Side - Image/Brand */}
      <div className="hidden lg:flex w-1/2 bg-[#005844] relative overflow-hidden items-center justify-center">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-10 mix-blend-overlay"></div>
        <div className="relative z-10 text-white p-12 max-w-xl">
          <img 
            src="https://www.contaduria.gov.co/o/cgn-mytheme-theme/images/logo-horizontal-cgn.svg" 
            alt="Logo CGN" 
            className="h-24 mb-8 bg-white p-4 rounded-lg shadow-xl object-contain"
          />
          <h1 className="text-4xl font-bold mb-6 font-serif">Sistema de Bitácora Institucional</h1>
          <p className="text-green-100 text-lg leading-relaxed">
            Plataforma integral para el seguimiento, trazabilidad y control de la información contable pública. 
            Gestione la hoja de vida de las Entidades Contables Públicas (ECP) con seguridad y eficiencia.
          </p>
          
          <div className="mt-12 flex gap-4 text-sm text-green-200">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-5 h-5" />
              <span>Acceso Seguro</span>
            </div>
            <div className="flex items-center gap-2">
              <Lock className="w-5 h-5" />
              <span>Encriptación E2E</span>
            </div>
          </div>
        </div>
      </div>

      {/* Right Side - Login Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 overflow-y-auto h-screen">
        <div className="w-full max-w-md space-y-8">
          <div className="text-center lg:text-left">
             <div className="lg:hidden flex justify-center mb-6">
                <img src="https://www.contaduria.gov.co/o/cgn-mytheme-theme/images/logo-horizontal-cgn.svg" alt="Logo" className="h-16 object-contain bg-white p-2 rounded" />
             </div>
             <h2 className="text-3xl font-bold text-slate-800">Iniciar Sesión</h2>
             <p className="text-slate-500 mt-2">Ingrese sus credenciales institucionales para continuar.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
             {error && (
                <div className="bg-red-50 border-l-4 border-red-500 p-4 text-red-700 text-sm rounded">
                    {error}
                </div>
             )}

             <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Correo Electrónico</label>
                <div className="relative">
                    <Mail className="absolute left-3 top-3 h-5 w-5 text-slate-400" />
                    <input 
                        type="email" 
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="block w-full pl-10 pr-3 py-2.5 border border-slate-300 rounded-lg focus:ring-[#005844] focus:border-[#005844] transition-colors"
                        placeholder="usuario@entidad.gov.co"
                    />
                </div>
             </div>

             <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Contraseña</label>
                <div className="relative">
                    <Lock className="absolute left-3 top-3 h-5 w-5 text-slate-400" />
                    <input 
                        type="password" 
                        required
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="block w-full pl-10 pr-3 py-2.5 border border-slate-300 rounded-lg focus:ring-[#005844] focus:border-[#005844] transition-colors"
                        placeholder="••••••••"
                    />
                </div>
                <div className="flex justify-end mt-1">
                    <button type="button" className="text-sm text-[#005844] hover:underline font-medium">
                        ¿Olvidó su contraseña?
                    </button>
                </div>
             </div>

             <button 
                type="submit" 
                disabled={isLoading}
                className="w-full flex justify-center items-center gap-2 bg-[#005844] hover:bg-[#004535] text-white py-3 rounded-lg font-semibold transition-all shadow-lg shadow-green-900/20 disabled:opacity-70"
             >
                {isLoading ? 'Verificando...' : 'Ingresar al Sistema'}
                {!isLoading && <ArrowRight className="w-5 h-5" />}
             </button>
          </form>

          {/* Demo Roles Section */}
          <div className="pt-8 border-t border-slate-100">
            <p className="text-xs text-slate-400 text-center mb-4 uppercase tracking-wider font-bold">Perfiles de Demostración</p>
            
            <div className="space-y-3">
                {/* Roles Administrativos */}
                <div>
                    <p className="text-[10px] text-slate-400 mb-2 ml-1 uppercase">Gestión CGN</p>
                    <div className="grid grid-cols-3 gap-2">
                        {MOCK_USERS.slice(0, 3).map(u => (
                            <button 
                                key={u.id}
                                onClick={() => demoLogin(u)}
                                className="text-xs p-2 border border-slate-200 rounded hover:bg-slate-50 text-center transition-colors"
                            >
                                <span className="font-bold block text-slate-700">{u.role}</span>
                            </button>
                        ))}
                    </div>
                </div>

                {/* Marcos Normativos */}
                <div>
                    <p className="text-[10px] text-slate-400 mb-2 ml-1 uppercase">Entidades por Marco Normativo</p>
                    <div className="grid grid-cols-2 gap-2">
                        {MOCK_USERS.slice(3).map(u => (
                            <button 
                                key={u.id}
                                onClick={() => demoLogin(u)}
                                className="text-xs p-2 border border-slate-200 rounded hover:bg-green-50 hover:border-green-100 text-left transition-colors flex flex-col justify-center min-h-[40px]"
                            >
                                <span className="text-slate-600 font-medium leading-tight">{u.name}</span>
                            </button>
                        ))}
                    </div>
                </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
