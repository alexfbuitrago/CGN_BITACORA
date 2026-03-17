
import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { Dashboard360 } from './components/Dashboard360';
import { DocumentManagement } from './components/DocumentManagement';
import { AuditValidation } from './components/AuditValidation';
import { Analytics } from './components/Analytics';
import { SearchScreen } from './components/SearchScreen';
import { LoginScreen } from './components/LoginScreen';
import { EntidadContexto, Hallazgo, IndicadoresRiesgo, Interaccion, ModuloActivo, User } from './types';
import { PublicEntity, entitiesData } from './entities';

const App: React.FC = () => {
  const [activeModule, setActiveModule] = useState<ModuloActivo>('EXPEDIENTE_DIGITAL');
  const [selectedEntity, setSelectedEntity] = useState<PublicEntity | null>(null);
  const [user, setUser] = useState<User | null>(null);

  // --- AUTHENTICATION LOGIC ---
  const handleLogin = (loggedInUser: User) => {
    setUser(loggedInUser);

    // Role-based redirection logic
    if (loggedInUser.role === 'ENTIDAD' && loggedInUser.entityCode) {
        // Entities can ONLY see their own data, so we skip the search screen
        const myEntity = entitiesData.find(e => e.code === loggedInUser.entityCode);
        if (myEntity) {
            setSelectedEntity(myEntity);
        } else {
            alert('Error: La entidad asignada no se encuentra en la base de datos.');
            setUser(null);
        }
    } else {
        // Analysts, Coordinators, Control see search screen (filtered)
        setSelectedEntity(null);
    }
  };

  const handleLogout = () => {
    setUser(null);
    setSelectedEntity(null);
    setActiveModule('EXPEDIENTE_DIGITAL');
  };

  // --- PERMISSION & DATA FILTERING LOGIC ---
  const getAvailableEntities = (): PublicEntity[] => {
      if (!user) return [];

      switch (user.role) {
          case 'CONTROL':
              return entitiesData; // Can see everything
          case 'COORDINADOR':
              return entitiesData.filter(e => e.normativeFrame === user.assignedNormativeFrame);
          case 'ANALISTA':
              return entitiesData.filter(e => user.assignedEntities?.includes(e.code));
          case 'ENTIDAD':
              // Should technically be handled by direct selection, but just in case
              return entitiesData.filter(e => e.code === user.entityCode);
          default:
              return [];
      }
  };

  const isReadOnly = user?.role === 'ENTIDAD' || user?.role === 'CONTROL';


  // --- MOCK DATA GENERATORS (Enriched for 5 Groups) ---

  const getAnalistaName = (code: string, frame: string): string => {
    // Simulación de nombres reales en español
    const names = [
        "María Fernanda González", "Carlos Andrés Rodríguez", "Juan Pablo Martínez", 
        "Ana Sofía López", "Jorge Iván Ramírez", "Laura Valentina Torres", 
        "Diego Alejandro Herrera", "Paula Andrea Castro", "Andrés Felipe Vargas", "Camila Andrea Ríos"
    ];
    // Use simple hash from code to keep it consistent for the same entity
    const hash = code.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
    const index = hash % names.length;
    return `${names[index]} (GIT - ${frame})`;
  };
  
  const getEntidadContexto = (entity: PublicEntity): EntidadContexto => {
    
    // Lógica para Categorías (Solo Territoriales)
    const nameUpper = entity.name.toUpperCase();
    let categoria: string | null = null;
    let historico: { anio: string; categoria: string }[] = [];

    // Identificar Departamentos (Especial - 4)
    const isDepartamento = nameUpper.includes('DEPARTAMENTO') || nameUpper.includes('GOBERNACIÓN');
    
    // Identificar Municipios/Distritos (Excluir descentralizadas, hospitales, empresas, universidades)
    // Se considera 'territorial' si está en el sector y NO es una de las excepciones
    const isMunicipio = entity.sector === 'SECTOR PUBLICO TERRITORIAL' && 
                        !isDepartamento &&
                        !nameUpper.includes('E.S.P') && 
                        !nameUpper.includes('HOSPITAL') && 
                        !nameUpper.includes('UNIVERSIDAD') &&
                        !nameUpper.includes('LOTERÍA') &&
                        !nameUpper.includes('EMPRESA') &&
                        !nameUpper.includes('SISTEMA') &&
                        !nameUpper.includes('CATEDRAL') &&
                        !nameUpper.includes('ASOCIACIÓN') &&
                        entity.normativeFrame === 'ENTIDADES DE GOBIERNO';

    if (isDepartamento) {
        // Departamentos: Categorías Especial, 1, 2, 3 y 4.
        if (nameUpper.includes('ANTIOQUIA') || nameUpper.includes('VALLE') || nameUpper.includes('CUNDINAMARCA')) {
            categoria = 'Categoría Especial';
            historico = [{ anio: '2024', categoria: 'Categoría Especial' }, { anio: '2023', categoria: 'Categoría Especial' }];
        } else if (nameUpper.includes('ATLÁNTICO') || nameUpper.includes('SANTANDER')) {
             categoria = 'Categoría 1';
             historico = [{ anio: '2024', categoria: 'Categoría 1' }, { anio: '2023', categoria: 'Categoría 2' }];
        } else {
             categoria = 'Categoría 4'; // Default para otros departamentos
             historico = [{ anio: '2024', categoria: 'Categoría 4' }, { anio: '2023', categoria: 'Categoría 4' }];
        }
    } else if (isMunicipio) {
         // Municipios/Distritos: Categorías Especial, 1, 2, 3, 4, 5 y 6.
         if (['BOGOTÁ', 'MEDELLÍN', 'CALI', 'BARRANQUILLA'].some(c => nameUpper.includes(c))) {
             categoria = 'Categoría Especial';
             historico = [{ anio: '2024', categoria: 'Categoría Especial' }];
         } else if (['BUCARAMANGA', 'PEREIRA', 'MANIZALES'].some(c => nameUpper.includes(c))) {
             categoria = 'Categoría 1';
             historico = [{ anio: '2024', categoria: 'Categoría 1' }];
         } else {
             categoria = 'Categoría 6'; // Default para la mayoría de municipios
             historico = [{ anio: '2024', categoria: 'Categoría 6' }, { anio: '2023', categoria: 'Categoría 6' }];
         }
    }
    // Para Nacionales, Descentralizadas, ESEs, ESPs, Universidades -> categoria permanece null

    return {
        // Grupo 1 Data
        codigoChip: entity.code,
        nombre: entity.name,
        estadoEntidad: entity.status,
        analistaAsignado: getAnalistaName(entity.code, entity.normativeFrame),
        sector: entity.sector,
        naturaleza: isDepartamento ? 'Departamento' : isMunicipio ? 'Municipio/Distrito' : 'Entidad Descentralizada / Otro',
        ubicacion: isDepartamento ? 'Territorio Nacional' : 'Municipio Local',
        categoriaChip: categoria, // Null si no es territorial
        ambitoAplicacion: entity.normativeFrame,
        marcoNormativo: entity.normativeFrame as any,
        manualPoliticas: {
            version: 'Versión 3.0',
            fechaAdopcion: '2020-01-15',
            ultimaActualizacion: '2024-03-10',
            marcoAplicable: entity.normativeFrame
        },
        historicoCategorizacion: historico
    };
  };

  const mockRiesgo: IndicadoresRiesgo = {
    // Grupo 5 Data
    nivelRiesgo: 'Preventivo',
    prioridadAlerta: 'Media',
    reincidenciaObservaciones: 15,
    conciliacionSaldos: 88,
    tiempoRespuesta: 4.5,
    rotacionPersonal: 'Media',
    formacionPersonal: 'En proceso de capacitación NIIF',
    cambiosSistemasContables: true,
    eventosAdministrativos: ['Proceso de Empalme Administrativo (2023)', 'Reestructuración Financiera'],
    
    // Indicadores de Alerta Temprana Detallados con Fórmulas Solicitadas
    alertasTempranas: [
        {
            id: 'AH-01',
            nombre: 'Análisis Horizontal',
            formula: '((Saldo final – saldo inicial) / (saldo inicial)) * 100',
            valorActual: 12.5,
            unidad: '%',
            escala: '>1 → Variaciones significativas',
            interpretacion: 'Sobreestimación o subestimación de cuentas (ej. por cobrar).',
            historico: [
                { periodo: '2023-Q1', valor: 2.3 },
                { periodo: '2023-Q2', valor: 5.1 },
                { periodo: '2023-Q3', valor: 8.4 },
                { periodo: '2023-Q4', valor: 12.5 }
            ]
        },
        {
            id: 'AV-01',
            nombre: 'Análisis Vertical',
            formula: '((Saldo cuenta) / (saldo grupo)) * 100',
            valorActual: 45.0,
            unidad: '%',
            escala: 'Participación relativa',
            interpretacion: 'Concentración significativa en Propiedad Planta y Equipo.',
            historico: [
                { periodo: '2023-Q1', valor: 42.0 },
                { periodo: '2023-Q2', valor: 43.5 },
                { periodo: '2023-Q3', valor: 44.0 },
                { periodo: '2023-Q4', valor: 45.0 }
            ]
        },
        {
            id: 'IDC-01',
            nombre: 'Índice de Deterioro de Cartera',
            formula: '(Cartera vencida > 360 días / Total cartera) * 10',
            valorActual: 8.2,
            unidad: 'Index',
            escala: '0 → Depurada | 10 → Alta proporción vencida',
            interpretacion: 'Alta proporción de cartera vencida sin depuración.',
            historico: [
                { periodo: 'T1', valor: 6.0 },
                { periodo: 'T2', valor: 6.8 },
                { periodo: 'T3', valor: 7.5 },
                { periodo: 'T4', valor: 8.2 }
            ]
        },
        {
            id: 'CON-AP-N',
            nombre: 'Partidas por Conciliar (N° Saldos)',
            formula: '(% reglas sin conciliar / 10) * 10',
            valorActual: 4.5,
            unidad: 'Index',
            escala: '0 → 0% sin conciliar | 10 → 100% sin conciliar',
            interpretacion: 'Activo vs Pasivo: Reglas sin conciliar.',
             historico: [
                { periodo: 'T1', valor: 1.0 },
                { periodo: 'T2', valor: 2.5 },
                { periodo: 'T3', valor: 3.8 },
                { periodo: 'T4', valor: 4.5 }
            ]
        },
        {
            id: 'ERR-01',
            nombre: 'Reincidencia y Errores',
            formula: '(% de hallazgos / 10) * 10',
            valorActual: 3.0,
            unidad: 'Index',
            escala: '0 → Sin hallazgos | 10 → 100% hallazgos',
            interpretacion: 'Frecuencia de errores en clasificación.',
             historico: [
                { periodo: 'T1', valor: 5.0 },
                { periodo: 'T2', valor: 4.0 },
                { periodo: 'T3', valor: 3.5 },
                { periodo: 'T4', valor: 3.0 }
            ]
        },
        {
            id: 'SPL-01',
            nombre: 'Provisiones Litigiosas',
            formula: '(N° omisiones / Total referencias) * 10',
            valorActual: 2.0,
            unidad: 'Index',
            escala: '0 → Revelación completa | 10 → Omisión grave',
            interpretacion: 'Subestimación o sobreestimación de provisiones.',
            historico: []
        },
        {
            id: 'DEP-01',
            nombre: 'Prop. Depreciación / Amortización',
            formula: '(Dif. depreciación / Depreciación acum.) * 10',
            valorActual: 4.5,
            unidad: 'Index',
            escala: '0 → Depreciación razonable | 10 → Ausencia total',
            interpretacion: 'Subestimación de depreciación y deterioro.',
            historico: []
        },
        {
            id: 'NOT-01',
            nombre: 'Revelación en Notas a EEFF',
            formula: 'Escala Cualitativa',
            valorActual: 5,
            unidad: 'Nivel',
            escala: '0=Completa | 5=Parcial | 10=Omisión grave',
            interpretacion: 'Inadecuada revelación en notas a los EEFF.',
            historico: []
        },
        {
            id: 'CON-AP-M',
            nombre: 'Monto x Conciliar (A-P)',
            formula: '(Monto conciliatorio / Total activos) * 100 -> (0-10)',
            valorActual: 2.0,
            unidad: 'Index',
            escala: '1% → 1 | 10% o más → 10',
            interpretacion: 'Materialidad en diferencias de Activo-Pasivo.',
            historico: []
        },
        {
            id: 'CON-IG-M',
            nombre: 'Monto x Conciliar (I-G)',
            formula: '(Monto conciliatorio / Total ingresos) * 100 -> (0-10)',
            valorActual: 0.5,
            unidad: 'Index',
            escala: 'Escala de materialidad proporcional',
            interpretacion: 'Diferencias en Ingresos-Gastos.',
            historico: []
        },
        {
            id: 'CGR-01',
            nombre: 'Revisión Proceso Contable CGR',
            formula: 'Promedio ponderado',
            valorActual: 4,
            unidad: 'Nivel',
            escala: '0=Sin Salvedades | 4=Abstención | 10=Adversa',
            interpretacion: 'Refleja grado de opinión adversa en EEFF.',
            historico: []
        },
        {
            id: 'CIF-01',
            nombre: 'Revisión Control Interno Financiero',
            formula: 'Promedio ponderado',
            valorActual: 4,
            unidad: 'Nivel',
            escala: '0=Eficiente | 4=Con deficiencias | 10=Deficiente',
            interpretacion: 'Debilidad estructural del control interno.',
            historico: []
        },
        {
            id: 'OMI-SM',
            nombre: 'Omisos - Saldos y Movimientos',
            formula: '(% formularios no enviados / 100) * 10',
            valorActual: 0,
            unidad: 'Index',
            escala: 'Ej.: 30% omisión → 3.0',
            interpretacion: 'Cumplimiento en envío de información.',
            historico: []
        },
        {
            id: 'OMI-CI',
            nombre: 'Omisos - Control Interno',
            formula: '(% de omisión / 100) * 10',
            valorActual: 0,
            unidad: 'Index',
            escala: 'Ej.: 40% omisión → 4.0',
            interpretacion: 'Envío de evaluación de control interno.',
            historico: []
        },
        {
            id: 'FDC-01',
            nombre: 'Falta de Depuración Contable',
            formula: 'Promedio ajustes mensuales * 2.4 (máx 10)',
            valorActual: 7.2,
            unidad: 'Index',
            escala: '0 ajustes=0 | 5 ajustes=10',
            interpretacion: 'Uso excesivo de ajustes manuales.',
            historico: []
        },
        {
            id: 'ECIC-01',
            nombre: 'Debilidades Control Interno (ECIC)',
            formula: 'Valor normalizado (0-10)',
            valorActual: 3.5,
            unidad: 'Index',
            escala: '0 → Sin debilidades | 10 → Deficiente',
            interpretacion: 'Estado del Control Interno Contable.',
            historico: []
        },
        {
            id: 'MBA-01',
            nombre: 'Margen Bruto Ajustado',
            formula: 'Medida de rendimiento operacional',
            valorActual: 15.5,
            unidad: '%',
            escala: 'Clasificación por segmento de ingresos',
            interpretacion: 'Rendimiento ajustado y estandarizado.',
            historico: []
        }
    ]
  };

  // State for Interactions to allow adding new ones
  const [interacciones, setInteracciones] = useState<Interaccion[]>([
    // Grupo 2 Data
    { 
        id: 'INT-2024-001', 
        periodoReporte: '2023-Q4',
        fechaEnvio: '2024-02-15',
        fechaValidacion: '2024-02-20',
        tipo: 'Dictamen CGR', 
        opinionCGR: 'Con Salvedades',
        hallazgosCGR: 4,
        descripcion: 'Evaluación anual de estados financieros. Se observan limitaciones en el alcance.', 
        estado: 'Cerrado',
        fuenteInformacion: 'CGR'
    },
    { 
        id: 'INT-2024-005', 
        periodoReporte: '2024-Q1',
        tipo: 'Requerimiento Formal', 
        descripcion: 'Solicitud detalle cuenta Propiedad Planta y Equipo. Respuesta pendiente.', 
        estado: 'Abierto',
        fuenteInformacion: 'CHIP'
    },
    { 
        id: 'INT-2024-012', 
        periodoReporte: '2024-Q1',
        fechaEnvio: '2024-04-10',
        tipo: 'Asistencia Técnica', 
        descripcion: 'Mesa de trabajo: Depuración de Sostenibilidad Contable', 
        estado: 'Cerrado',
        fuenteInformacion: 'SEI'
    },
    { 
        id: 'INT-2024-018', 
        periodoReporte: '2024-Q2',
        tipo: 'Consulta', 
        descripcion: 'Consulta sobre deterioro de cartera y aplicación de nueva normativa.', 
        estado: 'En Proceso',
        fuenteInformacion: 'PQR'
    },
    { 
        id: 'INT-2024-022', 
        periodoReporte: '2024-Q3',
        tipo: 'Capacitación', 
        descripcion: 'Seminario Taller sobre nuevos Marcos Normativos', 
        estado: 'Cerrado',
        fuenteInformacion: 'CGN'
    },
  ]);

  const handleAddInteraction = (newInteraction: Interaccion) => {
    setInteracciones(prev => [newInteraction, ...prev]);
  };

  const mockHallazgos: Hallazgo[] = [
    // Grupo 3 & 4 Data
    { 
        id: 'HZ-001', 
        principioIncumplido: 'Devengo y Esencia sobre forma',
        tipoError: 'Reconocimiento',
        normaAfectada: 'RCP. Marco Normativo. Cap. II. Pasivos Pensionales', 
        descripcion: 'Debilidades en el cálculo actuarial y reconocimiento de pasivos pensionales.', 
        criticidad: 'Alta', 
        estado: 'Pendiente',
        evaluacionControlInterno: 'Deficiencia en controles automáticos del software financiero.',
        saldoNoConciliado: {
            cuenta: '2511 - Beneficios a empleados',
            monto: 1500000000,
            causa: 'Diferencia en bases de datos nómina vs contabilidad',
            antiguedad: '> 360 días'
        },
        trazabilidad: [
            { fecha: '2024-01-15 08:30', usuario: 'Sistema CHIP', accion: 'Hallazgo detectado en validación automática', tipo: 'SISTEMA' },
            { fecha: '2024-01-20 14:20', usuario: 'Analista GIT', accion: 'Clasificación de riesgo asignada: Alta', tipo: 'USUARIO' }
        ]
    },
    { 
        id: 'HZ-002', 
        principioIncumplido: 'Asociación',
        tipoError: 'Presentación',
        normaAfectada: 'Procedimiento Transversal. Conciliación.', 
        descripcion: 'Partidas conciliatorias pendientes por más de 12 meses sin depuración.', 
        criticidad: 'Media', 
        estado: 'En Plan de Mejora',
        planMejoramiento: {
            accionMejora: 'Realizar comité de sostenibilidad contable para depuración de partidas.',
            fechaCompromiso: '2024-06-30',
            responsable: 'Jefe de Contabilidad',
            cronogramaActividades: '1. Identificación partidas (Mes 1)\n2. Soportes documentales (Mes 2)\n3. Aprobación comité (Mes 3)',
            recursosNecesarios: 'Equipo contable interno, Asesor jurídico externo',
            productosEntregables: 'Actas de depuración, Notas contables de ajuste'
        },
        trazabilidad: [
            { fecha: '2023-12-10 09:00', usuario: 'Auditor CGR', accion: 'Registro inicial del hallazgo', tipo: 'USUARIO' },
            { fecha: '2024-01-15 10:00', usuario: 'Entidad (Jefe Contabilidad)', accion: 'Carga de soporte inicial', tipo: 'ARCHIVO', detalle: 'Conciliacion_Bancaria_Dic.pdf' },
            { fecha: '2024-02-01 15:30', usuario: 'Entidad (Jefe Contabilidad)', accion: 'Registro de Plan de Mejoramiento', tipo: 'USUARIO' },
            { fecha: '2024-02-02 08:45', usuario: 'Analista GIT', accion: 'Aprobación preliminar del plan', tipo: 'USUARIO' }
        ]
    },
  ];

  // --- RENDER CONTENT ---

  const renderContent = () => {
    if (!selectedEntity) return null;
    const entidadContexto = getEntidadContexto(selectedEntity);

    switch (activeModule) {
      case 'EXPEDIENTE_DIGITAL':
        return <Dashboard360 entidad={entidadContexto} riesgo={mockRiesgo} interacciones={interacciones} />;
      case 'GESTION_DOCUMENTAL':
        return (
            <DocumentManagement 
                interacciones={interacciones} 
                readOnly={isReadOnly}
                userRole={user?.role}
                onAddInteraction={handleAddInteraction}
            />
        );
      case 'VALIDACION_AUDITORIA':
        return <AuditValidation hallazgos={mockHallazgos} readOnly={isReadOnly} />;
      case 'REPORTES_ANALITICA':
        return <Analytics riesgo={mockRiesgo} />;
      default:
        return <Dashboard360 entidad={entidadContexto} riesgo={mockRiesgo} interacciones={interacciones} />;
    }
  };

  // 1. If no user, show Login
  if (!user) {
    return <LoginScreen onLogin={handleLogin} />;
  }

  // 2. If user logged in but no entity selected (and allowed to search), show Search
  if (!selectedEntity) {
    return (
        <SearchScreen 
            onSelectEntity={setSelectedEntity} 
            availableEntities={getAvailableEntities()}
            userRole={user.role}
        />
    );
  }

  // 3. Show Main App
  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar 
        activeModule={activeModule} 
        setActiveModule={setActiveModule} 
        user={user}
        onLogout={handleLogout}
      />
      
      <main className="flex-1 ml-64 p-8 overflow-y-auto h-screen">
        <div className="max-w-7xl mx-auto">
            {/* Top Bar */}
            <div className="flex justify-between items-center mb-8">
                <div>
                   {user.role !== 'ENTIDAD' && (
                       <button onClick={() => setSelectedEntity(null)} className="text-xs font-semibold text-[#005844] hover:underline uppercase tracking-widest mb-1 flex items-center gap-1">
                         ← Volver a Búsqueda
                       </button>
                   )}
                   <h2 className="text-lg font-bold text-slate-800">{selectedEntity.name}</h2>
                   <p className="text-sm text-slate-500">Hoja de Vida ECP • {selectedEntity.code}</p>
                </div>
                <div className="flex items-center gap-4">
                    <div className="text-right hidden md:block">
                        <p className="text-sm text-slate-600 font-medium">{user.name}</p>
                        <p className="text-xs text-slate-400">{user.email}</p>
                    </div>
                    <div className="w-10 h-10 rounded-full bg-[#005844] text-white flex items-center justify-center font-bold text-sm border-2 border-[#C59B38]">
                      {user.name.substring(0,2).toUpperCase()}
                    </div>
                </div>
            </div>

            {/* Dynamic Content */}
            <div className="animate-fade-in">
                {renderContent()}
            </div>
        </div>
      </main>
    </div>
  );
};

export default App;
