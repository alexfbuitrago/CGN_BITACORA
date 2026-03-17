
import React, { useState } from 'react';
import { Search, ArrowRight } from 'lucide-react';
import { PublicEntity } from '../entities';

interface SearchScreenProps {
  onSelectEntity: (entity: PublicEntity) => void;
  availableEntities: PublicEntity[];
  userRole?: string;
}

export const SearchScreen: React.FC<SearchScreenProps> = ({ onSelectEntity, availableEntities, userRole }) => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<PublicEntity[]>([]);

  // Show all available entities if the list is short (e.g. Analyst)
  const showInitialList = availableEntities.length < 10;

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setQuery(value);

    if (value.length > 0) {
      const filtered = availableEntities.filter(
        (ent) =>
          ent.name.toLowerCase().includes(value.toLowerCase()) ||
          ent.code.includes(value)
      );
      setResults(filtered);
    } else {
      setResults([]);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 relative overflow-hidden p-4">
      {/* Background Decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-[30%] -left-[10%] w-[70%] h-[70%] rounded-full bg-green-50/50 blur-3xl"></div>
        <div className="absolute top-[40%] -right-[10%] w-[60%] h-[60%] rounded-full bg-emerald-50/50 blur-3xl"></div>
      </div>

      <div className="relative z-10 w-full max-w-3xl text-center space-y-8">
        <div className="space-y-4 animate-fade-in flex flex-col items-center">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 mb-4">
             <img 
              src="https://www.contaduria.gov.co/o/cgn-mytheme-theme/images/logo-horizontal-cgn.svg" 
              alt="Contaduría General de la Nación" 
              className="h-24 md:h-32 object-contain mx-auto"
            />
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-[#005844] tracking-tight font-serif">
            Hoja de Vida
            <span className="block text-slate-600 text-2xl mt-1 font-sans font-normal">Entidades Contables Públicas</span>
          </h1>
          
          {userRole && (
            <span className="inline-block bg-[#C59B38]/10 text-[#C59B38] px-3 py-1 rounded-full text-sm font-bold border border-[#C59B38]/20">
               Perfil: {userRole}
            </span>
          )}

          <div className="h-1 w-24 bg-[#C59B38] mx-auto rounded-full"></div>
          <p className="text-slate-500 text-lg max-w-xl mx-auto">
            {userRole === 'ANALISTA' 
                ? 'Seleccione una de sus entidades asignadas para gestionar.' 
                : 'Sistema de seguimiento, trazabilidad y control de la información contable pública (CHIP).'}
          </p>
        </div>

        <div className="w-full relative group animate-fade-in" style={{ animationDelay: '0.1s' }}>
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <Search className="h-6 w-6 text-slate-400 group-focus-within:text-[#005844] transition-colors" />
          </div>
          <input
            type="text"
            className="block w-full pl-12 pr-4 py-5 bg-white border-2 border-slate-200 rounded-2xl text-lg placeholder-slate-400 focus:outline-none focus:border-[#005844] focus:ring-4 focus:ring-green-500/10 transition-all shadow-xl shadow-slate-200/50"
            placeholder={showInitialList ? "Filtrar sus entidades asignadas..." : "Buscar por Código CHIP o Nombre..."}
            value={query}
            onChange={handleSearch}
            autoFocus
          />
          
          {(query.length > 0 || showInitialList) && (
            <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-xl shadow-2xl border border-slate-100 overflow-hidden max-h-96 overflow-y-auto z-50 text-left">
              {(query.length > 0 ? results : availableEntities).length > 0 ? (
                <ul>
                  {(query.length > 0 ? results : availableEntities).map((entity) => (
                    <li key={entity.code}>
                      <button
                        onClick={() => onSelectEntity(entity)}
                        className="w-full text-left px-6 py-4 hover:bg-green-50 transition-colors border-b border-slate-50 last:border-0 flex justify-between items-center group"
                      >
                        <div>
                          <p className="font-semibold text-slate-800 text-base">{entity.name}</p>
                          <div className="flex items-center gap-2 mt-1">
                            <span className="text-xs font-mono bg-[#005844] text-white px-2 py-0.5 rounded">{entity.code}</span>
                            <span className="text-xs text-slate-500">{entity.sector}</span>
                          </div>
                        </div>
                        <ArrowRight className="w-5 h-5 text-slate-300 group-hover:text-[#005844] transform group-hover:translate-x-1 transition-all" />
                      </button>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="p-8 text-center text-slate-500">
                  No se encontraron entidades con ese criterio en su asignación.
                </div>
              )}
            </div>
          )}
        </div>

        {!showInitialList && (
            <div className="flex flex-wrap justify-center gap-4 text-sm text-slate-400 animate-fade-in" style={{ animationDelay: '0.2s' }}>
            <span>Búsquedas populares:</span>
            <button onClick={() => setQuery("Ecopetrol")} className="hover:text-[#005844] underline">Ecopetrol</button>
            <button onClick={() => setQuery("Bogotá")} className="hover:text-[#005844] underline">Bogotá D.C.</button>
            <button onClick={() => setQuery("Ministerio")} className="hover:text-[#005844] underline">Ministerios</button>
            </div>
        )}
      </div>
      
      <div className="absolute bottom-4 text-center w-full text-xs text-slate-400">
        © 2024 Contaduría General de la Nación. Todos los derechos reservados.
      </div>
    </div>
  );
};
