
export interface PublicEntity {
  code: string;
  name: string;
  normativeFrame: string;
  status: string;
  sector: string;
}

export const entitiesData: PublicEntity[] = [
  // --- NIVEL NACIONAL ---
  { code: "10200000", name: "Contraloría General de la República", normativeFrame: "ENTIDADES DE GOBIERNO", status: "ACTIVO", sector: "SECTOR PUBLICO NACIONAL" },
  { code: "10900000", name: "Ministerio de Agricultura y Desarrollo Rural", normativeFrame: "ENTIDADES DE GOBIERNO", status: "ACTIVO", sector: "SECTOR PUBLICO NACIONAL" },
  { code: "11100000", name: "Ministerio de Tecnologías de la Información y las Comunicaciones", normativeFrame: "ENTIDADES DE GOBIERNO", status: "ACTIVO", sector: "SECTOR PUBLICO NACIONAL" },
  { code: "31400000", name: "Ecopetrol S.A.", normativeFrame: "EMPRESAS COTIZANTES", status: "ACTIVO", sector: "SECTOR PUBLICO NACIONAL" },
  { code: "32100000", name: "Interconexión Eléctrica S.A.", normativeFrame: "EMPRESAS COTIZANTES", status: "ACTIVO", sector: "SECTOR PUBLICO NACIONAL" },
  { code: "41300000", name: "Fondo Nacional del Ahorro S.A.", normativeFrame: "EMPRESAS COTIZANTES", status: "ACTIVO", sector: "SECTOR PUBLICO NACIONAL" },
  { code: "42200000", name: "Banco de la República", normativeFrame: "BANCO DE LA REPÚBLICA", status: "ACTIVO", sector: "SECTOR PUBLICO NACIONAL" },
  { code: "910300000", name: "Dirección de Impuestos y Aduanas Nacionales", normativeFrame: "ENTIDADES DE GOBIERNO", status: "ACTIVO", sector: "SECTOR PUBLICO NACIONAL" },
  { code: "23900000", name: "Instituto Colombiano de Bienestar Familiar", normativeFrame: "ENTIDADES DE GOBIERNO", status: "ACTIVO", sector: "SECTOR PUBLICO NACIONAL" },
  { code: "26800000", name: "Servicio Nacional de Aprendizaje", normativeFrame: "ENTIDADES DE GOBIERNO", status: "ACTIVO", sector: "SECTOR PUBLICO NACIONAL" },
  { code: "225900000", name: "Superintendencia Nacional de Salud", normativeFrame: "ENTIDADES DE GOBIERNO", status: "ACTIVO", sector: "SECTOR PUBLICO NACIONAL" },
  
  // --- GOBERNACIONES ---
  { code: "110505000", name: "Departamento de Antioquia", normativeFrame: "ENTIDADES DE GOBIERNO", status: "ACTIVO", sector: "SECTOR PUBLICO TERRITORIAL" },
  { code: "110808000", name: "Departamento del Atlántico", normativeFrame: "ENTIDADES DE GOBIERNO", status: "ACTIVO", sector: "SECTOR PUBLICO TERRITORIAL" },
  { code: "111313000", name: "Departamento de Bolívar", normativeFrame: "ENTIDADES DE GOBIERNO", status: "ACTIVO", sector: "SECTOR PUBLICO TERRITORIAL" },
  { code: "111515000", name: "Departamento de Boyacá", normativeFrame: "ENTIDADES DE GOBIERNO", status: "ACTIVO", sector: "SECTOR PUBLICO TERRITORIAL" },
  { code: "112525000", name: "Departamento de Cundinamarca", normativeFrame: "ENTIDADES DE GOBIERNO", status: "ACTIVO", sector: "SECTOR PUBLICO TERRITORIAL" },
  { code: "116868000", name: "Departamento de Santander", normativeFrame: "ENTIDADES DE GOBIERNO", status: "ACTIVO", sector: "SECTOR PUBLICO TERRITORIAL" },
  { code: "117676000", name: "Departamento del Valle del Cauca", normativeFrame: "ENTIDADES DE GOBIERNO", status: "ACTIVO", sector: "SECTOR PUBLICO TERRITORIAL" },
  { code: "114141000", name: "Departamento del Huila", normativeFrame: "ENTIDADES DE GOBIERNO", status: "ACTIVO", sector: "SECTOR PUBLICO TERRITORIAL" },

  // --- CIUDADES CAPITALES (ALCALDÍAS) ---
  { code: "210111001", name: "Bogotá D.C.", normativeFrame: "ENTIDADES DE GOBIERNO", status: "ACTIVO", sector: "SECTOR PUBLICO TERRITORIAL" },
  { code: "210105001", name: "Medellín", normativeFrame: "ENTIDADES DE GOBIERNO", status: "ACTIVO", sector: "SECTOR PUBLICO TERRITORIAL" },
  { code: "210176001", name: "Santiago de Cali", normativeFrame: "ENTIDADES DE GOBIERNO", status: "ACTIVO", sector: "SECTOR PUBLICO TERRITORIAL" },
  { code: "210108001", name: "Barranquilla", normativeFrame: "ENTIDADES DE GOBIERNO", status: "ACTIVO", sector: "SECTOR PUBLICO TERRITORIAL" },
  { code: "210113001", name: "Cartagena de Indias", normativeFrame: "ENTIDADES DE GOBIERNO", status: "ACTIVO", sector: "SECTOR PUBLICO TERRITORIAL" },
  { code: "210115001", name: "Tunja", normativeFrame: "ENTIDADES DE GOBIERNO", status: "ACTIVO", sector: "SECTOR PUBLICO TERRITORIAL" },
  { code: "210117001", name: "Manizales", normativeFrame: "ENTIDADES DE GOBIERNO", status: "ACTIVO", sector: "SECTOR PUBLICO TERRITORIAL" },
  { code: "210118001", name: "Florencia", normativeFrame: "ENTIDADES DE GOBIERNO", status: "ACTIVO", sector: "SECTOR PUBLICO TERRITORIAL" },
  { code: "210119001", name: "Popayán", normativeFrame: "ENTIDADES DE GOBIERNO", status: "ACTIVO", sector: "SECTOR PUBLICO TERRITORIAL" },
  { code: "210120001", name: "Valledupar", normativeFrame: "ENTIDADES DE GOBIERNO", status: "ACTIVO", sector: "SECTOR PUBLICO TERRITORIAL" },
  { code: "210123001", name: "Montería", normativeFrame: "ENTIDADES DE GOBIERNO", status: "ACTIVO", sector: "SECTOR PUBLICO TERRITORIAL" },
  { code: "210127001", name: "Quibdó", normativeFrame: "ENTIDADES DE GOBIERNO", status: "ACTIVO", sector: "SECTOR PUBLICO TERRITORIAL" },
  { code: "210141001", name: "Neiva", normativeFrame: "ENTIDADES DE GOBIERNO", status: "ACTIVO", sector: "SECTOR PUBLICO TERRITORIAL" },
  { code: "210144001", name: "Riohacha", normativeFrame: "ENTIDADES DE GOBIERNO", status: "ACTIVO", sector: "SECTOR PUBLICO TERRITORIAL" },
  { code: "210147001", name: "Santa Marta", normativeFrame: "ENTIDADES DE GOBIERNO", status: "ACTIVO", sector: "SECTOR PUBLICO TERRITORIAL" },
  { code: "210150001", name: "Villavicencio", normativeFrame: "ENTIDADES DE GOBIERNO", status: "ACTIVO", sector: "SECTOR PUBLICO TERRITORIAL" },
  { code: "210152001", name: "San Juan de Pasto", normativeFrame: "ENTIDADES DE GOBIERNO", status: "ACTIVO", sector: "SECTOR PUBLICO TERRITORIAL" },
  { code: "210154001", name: "San José de Cúcuta", normativeFrame: "ENTIDADES DE GOBIERNO", status: "ACTIVO", sector: "SECTOR PUBLICO TERRITORIAL" },
  { code: "210163001", name: "Armenia", normativeFrame: "ENTIDADES DE GOBIERNO", status: "ACTIVO", sector: "SECTOR PUBLICO TERRITORIAL" },
  { code: "210166001", name: "Pereira", normativeFrame: "ENTIDADES DE GOBIERNO", status: "ACTIVO", sector: "SECTOR PUBLICO TERRITORIAL" },
  { code: "210168001", name: "Bucaramanga", normativeFrame: "ENTIDADES DE GOBIERNO", status: "ACTIVO", sector: "SECTOR PUBLICO TERRITORIAL" },
  { code: "210170001", name: "Sincelejo", normativeFrame: "ENTIDADES DE GOBIERNO", status: "ACTIVO", sector: "SECTOR PUBLICO TERRITORIAL" },
  { code: "210173001", name: "Ibagué", normativeFrame: "ENTIDADES DE GOBIERNO", status: "ACTIVO", sector: "SECTOR PUBLICO TERRITORIAL" },
  { code: "210181001", name: "Arauca", normativeFrame: "ENTIDADES DE GOBIERNO", status: "ACTIVO", sector: "SECTOR PUBLICO TERRITORIAL" },
  { code: "210185001", name: "Yopal", normativeFrame: "ENTIDADES DE GOBIERNO", status: "ACTIVO", sector: "SECTOR PUBLICO TERRITORIAL" },
  { code: "210186001", name: "Mocoa", normativeFrame: "ENTIDADES DE GOBIERNO", status: "ACTIVO", sector: "SECTOR PUBLICO TERRITORIAL" },
  { code: "210191001", name: "Leticia", normativeFrame: "ENTIDADES DE GOBIERNO", status: "ACTIVO", sector: "SECTOR PUBLICO TERRITORIAL" },
  { code: "210194001", name: "Puerto Inírida", normativeFrame: "ENTIDADES DE GOBIERNO", status: "ACTIVO", sector: "SECTOR PUBLICO TERRITORIAL" },
  { code: "210195001", name: "San José del Guaviare", normativeFrame: "ENTIDADES DE GOBIERNO", status: "ACTIVO", sector: "SECTOR PUBLICO TERRITORIAL" },
  { code: "210197001", name: "Mitú", normativeFrame: "ENTIDADES DE GOBIERNO", status: "ACTIVO", sector: "SECTOR PUBLICO TERRITORIAL" },
  { code: "210199001", name: "Puerto Carreño", normativeFrame: "ENTIDADES DE GOBIERNO", status: "ACTIVO", sector: "SECTOR PUBLICO TERRITORIAL" },
  { code: "118888000", name: "Departamento del Archipiélago de San Andrés, Providencia y Santa Catalina", normativeFrame: "ENTIDADES DE GOBIERNO", status: "ACTIVO", sector: "SECTOR PUBLICO TERRITORIAL" },

  // --- EMPRESAS TERRITORIALES Y MIXTAS ---
  { code: "230105001", name: "Empresas Públicas de Medellín E.S.P.", normativeFrame: "EMPRESAS COTIZANTES", status: "ACTIVO", sector: "SECTOR PUBLICO TERRITORIAL" },
  { code: "234011001", name: "E.S.P. Empresa de Acueducto y Alcantarillado de Bogotá", normativeFrame: "EMPRESAS NO COTIZANTES", status: "ACTIVO", sector: "SECTOR PUBLICO TERRITORIAL" },
  { code: "231276001", name: "E.S.P. Empresas Municipales de Cali E.I.C.E", normativeFrame: "EMPRESAS NO COTIZANTES", status: "ACTIVO", sector: "SECTOR PUBLICO TERRITORIAL" },
  { code: "232413001", name: "E.S.P. Aguas de Cartagena S.A.", normativeFrame: "EMPRESAS NO COTIZANTES", status: "ACTIVO", sector: "SECTOR PUBLICO TERRITORIAL" },
  { code: "239868001", name: "E.S.P. Acueducto Metropolitano de Bucaramanga S.A.", normativeFrame: "EMPRESAS NO COTIZANTES", status: "ACTIVO", sector: "SECTOR PUBLICO TERRITORIAL" },
  { code: "235111001", name: "Empresa de Transporte del Tercer Milenio Transmilenio S.A.", normativeFrame: "EMPRESAS NO COTIZANTES", status: "ACTIVO", sector: "SECTOR PUBLICO TERRITORIAL" },
  { code: "923272759", name: "Metro de Bogotá S.A", normativeFrame: "EMPRESAS NO COTIZANTES", status: "ACTIVO", sector: "SECTOR PUBLICO TERRITORIAL" },
  { code: "230505001", name: "Empresa de Transporte Masivo del Valle de Aburrá Ltda. (Metro Medellín)", normativeFrame: "EMPRESAS COTIZANTES", status: "ACTIVO", sector: "SECTOR PUBLICO TERRITORIAL" },
  { code: "234411001", name: "Lotería de Bogotá", normativeFrame: "EMPRESAS NO COTIZANTES", status: "ACTIVO", sector: "SECTOR PUBLICO TERRITORIAL" },
  { code: "120705000", name: "Lotería de Medellín", normativeFrame: "EMPRESAS NO COTIZANTES", status: "ACTIVO", sector: "SECTOR PUBLICO TERRITORIAL" },
  { code: "132919000", name: "Lotería del Cauca", normativeFrame: "EMPRESAS NO COTIZANTES", status: "ACTIVO", sector: "SECTOR PUBLICO TERRITORIAL" },
  { code: "134725000", name: "Lotería de Cundinamarca", normativeFrame: "EMPRESAS NO COTIZANTES", status: "ACTIVO", sector: "SECTOR PUBLICO TERRITORIAL" },
  { code: "122176000", name: "E.S.E. Hospital Universitario del Valle Evaristo García", normativeFrame: "EMPRESAS NO COTIZANTES", status: "ACTIVO", sector: "SECTOR PUBLICO TERRITORIAL" },
  { code: "223305001", name: "E.S.E. Hospital General de Medellín", normativeFrame: "EMPRESAS NO COTIZANTES", status: "ACTIVO", sector: "SECTOR PUBLICO TERRITORIAL" },
  { code: "122125000", name: "E.S.E. Hospital Universitario de La Samaritana", normativeFrame: "EMPRESAS NO COTIZANTES", status: "ACTIVO", sector: "SECTOR PUBLICO TERRITORIAL" },
  { code: "234111001", name: "E.S.P. Empresa de Telecomunicaciones de Bogotá S.A. (ETB)", normativeFrame: "EMPRESAS COTIZANTES", status: "ACTIVO", sector: "SECTOR PUBLICO TERRITORIAL" },
  { code: "238363001", name: "Empresas Públicas Municipales de Armenia", normativeFrame: "EMPRESAS NO COTIZANTES", status: "ACTIVO", sector: "SECTOR PUBLICO TERRITORIAL" },
  { code: "267166001", name: "E.S.P. Empresa de Energía de Pereira S.A.", normativeFrame: "EMPRESAS NIIF PYMES", status: "ACTIVO", sector: "SECTOR PUBLICO TERRITORIAL" },
  { code: "27400000", name: "Universidad Nacional de Colombia", normativeFrame: "ENTIDADES DE GOBIERNO", status: "ACTIVO", sector: "SECTOR PUBLICO NACIONAL" },
  { code: "120205000", name: "Universidad de Antioquia", normativeFrame: "ENTIDADES DE GOBIERNO", status: "ACTIVO", sector: "SECTOR PUBLICO TERRITORIAL" },
  { code: "120676000", name: "Universidad del Valle", normativeFrame: "ENTIDADES DE GOBIERNO", status: "ACTIVO", sector: "SECTOR PUBLICO TERRITORIAL" },
  { code: "229911001", name: "E.S.P. Aguas de Bogotá S.A.", normativeFrame: "EMPRESAS NO COTIZANTES", status: "ACTIVO", sector: "SECTOR PUBLICO TERRITORIAL" },
  { code: "923272955", name: "Sistema Estratégico de Transporte Público de Ibagué S.A.S", normativeFrame: "EMPRESAS NO COTIZANTES", status: "ACTIVO", sector: "SECTOR PUBLICO TERRITORIAL" },
  { code: "219925899", name: "Zipaquirá", normativeFrame: "ENTIDADES DE GOBIERNO", status: "ACTIVO", sector: "SECTOR PUBLICO TERRITORIAL" },
  { code: "94600000", name: "Catedral de Sal de Zipaquirá S.A. S.E.M.", normativeFrame: "EMPRESAS NIIF PYMES", status: "ACTIVO", sector: "SECTOR PUBLICO TERRITORIAL" },
  { code: "120125040", name: "E.S.E. Empresa Social del Estado Hospital San Antonio - Anolaima", normativeFrame: "EMPRESAS NO COTIZANTES", status: "ACTIVO", sector: "SECTOR PUBLICO TERRITORIAL" },
  { code: "125825000", name: "E.P.S. Convida- En liquidación", normativeFrame: "ENTIDADES EN LIQUIDACIÓN", status: "ACTIVO", sector: "SECTOR PUBLICO TERRITORIAL" }
];
