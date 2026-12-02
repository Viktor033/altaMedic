import type {
  CompanyValue,
  ContactPrepItem,
  FaqCategory,
  FaqItem,
  ManufacturingStandard,
  ServiceDetailBlock,
  ServiceWorkflowStep,
  SpecialtyItem,
  TrajectoryMilestone,
} from '@/types/pages';

export const COMPANY_IDENTITY = {
  mission:
    'Fabricar amoblamiento hospitalario y equipamiento médico de alta calidad y durabilidad a precios accesibles, brindando al sistema de salud argentino respuestas confiables, entregas puntuales y atención cercana.',
  vision:
    'Consolidarnos como la fábrica referente de amoblamiento hospitalario en toda la Argentina, evolucionando en diseño, materiales y servicio técnico sin perder la calidez ni la palabra de nuestra empresa familiar.',
  historyLead:
    'Altamedic nació hace más de 30 años en Capitán Bermúdez, Santa Fe, como un pequeño taller local dedicado a la fabricación de sillas. Con trabajo artesanal, mejora continua y compromiso con cada entrega, el taller fue creciendo hasta convertirse en una fábrica integral de amoblamientos hospitalarios con alcance en todo el país.',
  historyGenerations:
    'Ese recorrido de más de tres décadas nos permitió construir relaciones duraderas con hospitales, clínicas, sanatorios, consultorios y familias que hoy nos siguen eligiendo de generación en generación.',
} as const;

export const COMPANY_VALUES: readonly CompanyValue[] = [
  {
    id: 'honestidad',
    title: 'Honestidad',
    description:
      'Asesoramos con total transparencia sobre materiales, especificaciones técnicas, alcances del equipamiento y plazos reales de producción.',
    icon: 'shield-check',
  },
  {
    id: 'confianza',
    title: 'Confianza',
    description:
      'Honramos la palabra empeñada en cada operación, sosteniendo vínculos comerciales y humanos que perduran de generación en generación.',
    icon: 'heart-handshake',
  },
  {
    id: 'responsabilidad',
    title: 'Responsabilidad',
    description:
      'Entendemos que cada cama, camilla o carro impacta en el cuidado de pacientes; fabricamos con rigor industrial y respaldo postventa real.',
    icon: 'clipboard-check',
  },
];

export const COMPANY_PILLARS: readonly CompanyValue[] = [
  {
    id: 'calidad',
    title: 'Calidad',
    description:
      'Selección exigente de aceros, soldaduras reforzadas, recubrimiento epoxi electrostático horneado, acero inoxidable y tapizados sanitarios lavables.',
    icon: 'layers',
  },
  {
    id: 'confianza-pilar',
    title: 'Confianza',
    description:
      'Más de 30 años de trayectoria continua, cumplimiento en los plazos comprometidos y trato directo con los responsables de fábrica.',
    icon: 'award',
  },
  {
    id: 'innovacion',
    title: 'Innovación',
    description:
      'Incorporación permanente de mejoras ergonómicas, líneas motorizadas y capacidad de desarrollar diseños personalizados para nuevos entornos clínicos.',
    icon: 'sliders',
  },
];

export const COMPANY_CERTIFICATIONS: readonly ManufacturingStandard[] = [
  {
    title: 'Registro y Normativa Sanitaria ANMAT',
    detail:
      'Fabricación bajo marco regulatorio de la Administración Nacional de Medicamentos, Alimentos y Tecnología Médica para productos médicos Clase I y II (PM N° 2306-1 en líneas alcanzadas).',
  },
  {
    title: 'Habilitación Industrial en Capitán Bermúdez, Santa Fe',
    detail:
      'Planta productiva habilitada en 25 de Mayo 367 cumpliendo los requisitos locales, provinciales y de seguridad industrial vigentes.',
  },
  {
    title: 'Control de Calidad de Materiales y Terminaciones',
    detail:
      'Verificación estructural, prueba de mecanismos manuales/eléctricos, pintura epoxi horneada y tapizados sanitarios aptos para desinfección diaria.',
  },
  {
    title: 'Documentación para Licitaciones y Compras Institucionales',
    detail:
      'Emisión de fichas técnicas, especificaciones por renglón, garantía escrita y respaldo documental para organismos públicos y privados.',
  },
];

export const TRAJECTORY_MILESTONES: readonly TrajectoryMilestone[] = [
  {
    period: 'Inicios · +30 años atrás',
    title: 'De taller local de sillas a los primeros muebles médicos',
    description:
      'Comenzamos como una empresa familiar en Capitán Bermúdez fabricando sillas, forjando el oficio metalúrgico y la cultura de trabajo bien hecho.',
  },
  {
    period: 'Especialización hospitalaria',
    title: 'Desarrollo integral de amoblamiento para salud',
    description:
      'Escuchando las necesidades de médicos, enfermeros e instituciones, ampliamos la planta para fabricar camas, camillas, carros y equipamiento clínico.',
  },
  {
    period: 'Alcance nacional',
    title: 'Cobertura en las 24 jurisdicciones y relaciones multigeneracionales',
    description:
      'Consolidamos una red logística federal con transportes de confianza, acompañando a clínicas, hospitales y clientes a lo largo de distintas generaciones.',
  },
  {
    period: 'Actualidad',
    title: '14 categorías de catálogo, diseños a medida y asistencia técnica',
    description:
      'Combinamos nuestra experiencia industrial con innovación constante, respaldo ANMAT, diseños personalizados y servicio de reparación integral.',
  },
];

export const SERVICE_DETAILS: readonly ServiceDetailBlock[] = [
  {
    id: 'atencion-personalizada',
    icon: 'heart-handshake',
    title: 'Atención Personalizada',
    subtitle: 'Trato directo con fábrica desde el primer contacto',
    description:
      'Escuchamos las necesidades específicas de cada hospital, clínica, consultorio o profesional para orientar la selección de equipamiento, materiales y accesorios con asesoramiento técnico real.',
    includedItems: [
      'Evaluación según área asistencial, frecuencia de uso y presupuesto',
      'Presupuestos claros para unidades individuales, lotes o licitaciones',
      'Comunicación directa por WhatsApp, teléfono fijo o correo electrónico',
    ],
    inquiryType: 'consulta-general',
    ctaLabel: 'Solicitar asesoramiento personalizado',
  },
  {
    id: 'disenos-personalizados',
    icon: 'sliders',
    title: 'Diseños Personalizados',
    subtitle: 'Adaptaciones y fabricación 100% a medida',
    description:
      'Si tu espacio clínico o protocolo requiere medidas especiales, accesorios específicos o modificaciones sobre nuestras 14 líneas de catálogo, lo diseñamos y fabricamos a pedido en planta propia.',
    includedItems: [
      'Modificación de dimensiones, alturas, barandas, ruedas y tapizados',
      'Desarrollo de mobiliario especial según planos o pliegos técnicos',
      'Elección de terminaciones en epoxi sanitario o acero inoxidable',
    ],
    inquiryType: 'diseno-medida',
    ctaLabel: 'Cotizar diseño personalizado',
  },
  {
    id: 'envios-todo-el-pais',
    icon: 'truck',
    title: 'Envíos a Todo el País',
    subtitle: 'Logística segura desde Santa Fe a todas las provincias',
    description:
      'Despachamos nuestra producción desde Capitán Bermúdez, Santa Fe, a cualquier localidad de la Argentina mediante transportes de confianza, con embalaje protector y cumplimiento de plazos.',
    includedItems: [
      'Cobertura federal a las 24 jurisdicciones de la República Argentina',
      'Embalaje industrial pensado para proteger terminaciones y mecanismos',
      'Coordinación flexible con el expreso de preferencia del comprador',
    ],
    inquiryType: 'presupuesto',
    ctaLabel: 'Consultar logística y plazos de envío',
  },
  {
    id: 'asistencia-tecnica',
    icon: 'wrench',
    title: 'Asistencia Técnica y Reparación',
    subtitle: 'Servicio de reparación para todo tipo de amoblamiento hospitalario',
    description:
      'Prolongamos la vida útil de tu equipamiento con servicio técnico especializado: reparamos estructuras, mecanismos manuales y eléctricos, ruedas, barandas y tapizados sanitarios.',
    includedItems: [
      'Reparación integral para todo tipo de amoblamiento hospitalario',
      'Provisión de repuestos originales y reacondicionamiento de unidades',
      'Diagnóstico técnico para optimizar la inversión de tu institución',
    ],
    inquiryType: 'servicio-tecnico',
    ctaLabel: 'Solicitar asistencia técnica',
  },
];

export const SERVICE_WORKFLOW_STEPS: readonly ServiceWorkflowStep[] = [
  {
    stepNumber: '01',
    title: 'Consulta y relevamiento',
    description:
      'Analizamos el sector, las categorías necesarias y cualquier requerimiento de diseño personalizado.',
  },
  {
    stepNumber: '02',
    title: 'Presupuesto y especificación',
    description:
      'Enviamos una cotización detallada con alternativas de fabricación, plazos y condiciones de entrega.',
  },
  {
    stepNumber: '03',
    title: 'Fabricación en planta propia',
    description:
      'Producimos en Capitán Bermúdez bajo estrictos controles de terminación, higiene y resistencia mecánica.',
  },
  {
    stepNumber: '04',
    title: 'Envío nacional y asistencia técnica',
    description:
      'Despachamos a tu localidad y permanecemos disponibles para repuestos, mantenimiento y reparaciones.',
  },
];

export const SPECIALTY_FILTER_TABS: ReadonlyArray<{
  id: 'todas' | SpecialtyItem['category'];
  label: string;
}> = [
  { id: 'todas', label: 'Todas las áreas' },
  { id: 'internacion', label: 'Internación' },
  { id: 'consultorios', label: 'Consultorios y Guardia' },
  { id: 'maternidad', label: 'Parto y Cunas' },
  { id: 'kinesiologia', label: 'Kinesiología y Pedicuría' },
  { id: 'soporte', label: 'Carros y Soporte' },
];

export const SPECIALTY_ITEMS: readonly SpecialtyItem[] = [
  {
    id: 'internacion-general-uti',
    title: 'Internación General y Cuidados Intermedios',
    category: 'internacion',
    categoryLabel: 'Internación',
    icon: 'bed',
    summary:
      'Camas Manuales, Camas y Mesas Eléctricas junto a Mesas de Comer y Mesas de Luz diseñadas para confort asistencial e higiene diaria.',
    equipmentList: [
      'Camas Manuales articuladas con barandas reforzadas',
      'Camas y Mesas Eléctricas de accionamiento silencioso',
      'Mesas de Comer y Mesas de Luz sanitarias',
      'Porta Sueros y Biombos para habitaciones',
    ],
    standards: [
      'Pintura epoxi electrostática horneada de fácil desinfección',
      'Respaldo sanitario ANMAT y repuestos directos de fábrica',
    ],
    recommendedSegment: 'hospitales',
    recommendedInquiryType: 'presupuesto',
  },
  {
    id: 'consultorios-guardia',
    title: 'Consultorios Externos y Guardia',
    category: 'consultorios',
    categoryLabel: 'Consultorios y Guardia',
    icon: 'stethoscope',
    summary:
      'Camillas de Transporte, Camillas Consultorios, Biombos y Taburetes y Escaleras para atención ambulatoria y traslados seguros.',
    equipmentList: [
      'Camillas de Transporte con barandas y soporte de oxígeno',
      'Camillas Consultorios fijas y regulables',
      'Biombos plegables y Taburetes y Escaleras antideslizantes',
    ],
    standards: [
      'Tapizados sanitarios lavables e impermeables',
      'Estructuras preparadas para tránsito institucional intenso',
    ],
    recommendedSegment: 'clinicas',
    recommendedInquiryType: 'presupuesto',
  },
  {
    id: 'maternidad-neonatologia',
    title: 'Maternidad, Parto y Neonatología',
    category: 'maternidad',
    categoryLabel: 'Parto y Cunas',
    icon: 'baby',
    summary:
      'Equipamiento específico de Parto y Cunas hospitalarias desarrollado con superficies lisas y alta maniobrabilidad clínica.',
    equipmentList: [
      'Camas y sillones de Parto obstétricos',
      'Cunas hospitalarias y neonatales rodantes',
      'Carros auxiliares para sala de partos',
    ],
    standards: [
      'Componentes en acero inoxidable y materiales de grado hospitalario',
      'Fácil sanitización para protocolos exigentes de asepsia',
    ],
    recommendedSegment: 'hospitales',
    recommendedInquiryType: 'licitacion',
  },
  {
    id: 'kinesiologia-pedicuria',
    title: 'Especial Kinesiología y Pedicuría',
    category: 'kinesiologia',
    categoryLabel: 'Kinesiología y Pedicuría',
    icon: 'activity',
    summary:
      'Líneas exclusivas de Especial Kinesiología y Pedicuría con rigidez estructural, ergonomía profesional y adaptación a medida.',
    equipmentList: [
      'Camillas reforzadas de Especial Kinesiología',
      'Sillones técnicos y equipamiento de Pedicuría',
      'Taburetes y Escaleras ergonómicos',
    ],
    standards: [
      'Chasis reforzado que elimina vibraciones en terapia manual',
      'Diseños personalizados en dimensiones y tapizados',
    ],
    recommendedSegment: 'consultorios',
    recommendedInquiryType: 'diseno-medida',
  },
  {
    id: 'soporte-logistica-clinica',
    title: 'Carros, Porta Sueros y Porta Tubos',
    category: 'soporte',
    categoryLabel: 'Carros y Soporte',
    icon: 'briefcase-medical',
    summary:
      'Unidades móviles de enfermería, emergencia y manejo seguro de gases medicinales para agilizar la operación hospitalaria.',
    equipmentList: [
      'Carros de paro, curaciones y medicación',
      'Porta Sueros rodantes de 5 apoyos',
      'Porta Tubos reforzados para cilindros de oxígeno',
    ],
    standards: [
      'Ruedas silenciosas de alto tránsito con freno',
      'Reparación y repuestos disponibles directo de planta',
    ],
    recommendedSegment: 'hospitales',
    recommendedInquiryType: 'presupuesto',
  },
];

export const FAQ_CATEGORIES: readonly FaqCategory[] = [
  { id: 'productos', label: 'Productos y Diseños a Medida' },
  { id: 'envios', label: 'Envíos a Todo el País' },
  { id: 'garantia', label: 'Asistencia Técnica y Reparación' },
  { id: 'normativa', label: 'Compras y Certificaciones ANMAT' },
];

export const FAQ_ITEMS: readonly FaqItem[] = [
  {
    id: 'faq-a-medida',
    category: 'productos',
    question: '¿Realizan diseños personalizados fuera del catálogo estándar?',
    answer:
      'Sí. Además de nuestras 14 categorías estándar (Camas Manuales, Eléctricas, Camillas, Parto, Cunas, Carros, Kinesiología, Pedicuría y más), adaptamos medidas, colores, materiales y accesorios según el requerimiento de cada institución.',
  },
  {
    id: 'faq-unidad-minima',
    category: 'productos',
    question: '¿Venden por unidad o solo grandes lotes para hospitales?',
    answer:
      'Atendemos tanto pedidos unitarios para consultorios particulares o profesionales como compras por volumen y licitaciones para hospitales, sanatorios y organismos públicos.',
  },
  {
    id: 'faq-envios-pais',
    category: 'envios',
    question: '¿Realizan envíos a todo el país desde Capitán Bermúdez, Santa Fe?',
    answer:
      'Sí. Despachamos a las 24 jurisdicciones argentinas a través de transportes de confianza o el expreso indicado por el cliente, con embalaje protector y cumplimiento de plazos.',
  },
  {
    id: 'faq-asistencia-tecnica',
    category: 'garantia',
    question: '¿El servicio de Asistencia Técnica repara cualquier amoblamiento hospitalario?',
    answer:
      'Sí. Ofrecemos servicio de reparación y mantenimiento para todo tipo de amoblamiento hospitalario, incluyendo estructuras, mecanismos manuales y eléctricos, ruedas, barandas y retapizados sanitarios.',
  },
  {
    id: 'faq-anmat',
    category: 'normativa',
    question: '¿Cuentan con respaldo normativo ante ANMAT y documentación para licitaciones?',
    answer:
      'Sí. Trabajamos bajo la normativa sanitaria vigente de ANMAT para productos médicos (PM N° 2306-1 en líneas alcanzadas) y brindamos fichas técnicas y documentación para compras institucionales.',
  },
  {
    id: 'faq-contacto',
    category: 'normativa',
    question: '¿Por qué canales puedo solicitar un presupuesto rápido?',
    answer:
      'Podés completar el formulario en la sección Contacto, escribirnos por WhatsApp al +54 341 3200336, llamarnos al +54 341 4913682 o enviar tu pedido/pliego a altamedic@netcoop.com.ar.',
  },
];

export const CONTACT_PREP_ITEMS: readonly ContactPrepItem[] = [
  {
    title: 'Categoría o modelo de interés',
    detail: 'Seleccioná cualquiera de las 14 líneas del catálogo o indicá si se trata de un diseño personalizado.',
  },
  {
    title: 'Cantidad estimada y medidas',
    detail: 'Indicar el volumen aproximado (unidad, consultorio completo o licitación) agiliza el presupuesto.',
  },
  {
    title: 'Localidad y provincia de destino',
    detail: 'Nos permite coordinar embalaje protector y transporte de confianza a tu localidad.',
  },
];
