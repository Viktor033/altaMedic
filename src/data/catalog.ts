import type { CatalogCategoryMeta, CatalogProduct } from '@/types/catalog';
import type { CatalogCategoryId } from '@/types/landing';

export const CATALOG_CATEGORIES: readonly CatalogCategoryMeta[] = [
  {
    id: 'camas-manuales',
    label: 'Camas Manuales',
    shortDescription:
      'Camas articuladas con manivelas retráctiles, lecho metálico y barandas de seguridad.',
    group: 'internacion',
    icon: 'bed',
    featured: true,
  },
  {
    id: 'camas-mesas-electricas',
    label: 'Camas y Mesas Eléctricas',
    shortDescription:
      'Accionamiento eléctrico silencioso de 24V para internación y procedimientos.',
    group: 'internacion',
    icon: 'bed',
    featured: true,
  },
  {
    id: 'camillas-transporte',
    label: 'Camillas de Transporte',
    shortDescription:
      'Camillas rodantes de altura regulable para guardia y traslado intrahospitalario.',
    group: 'consultorios',
    icon: 'stethoscope',
    featured: true,
  },
  {
    id: 'camillas-consultorios',
    label: 'Camillas Consultorios',
    shortDescription:
      'Camillas de examen clínico con respaldo regulable y tapizado sanitario lavable.',
    group: 'consultorios',
    icon: 'stethoscope',
    featured: true,
  },
  {
    id: 'parto',
    label: 'Parto',
    shortDescription:
      'Sillones y camas de parto ergonómicas con accesorios en acero inoxidable.',
    group: 'internacion',
    icon: 'baby',
  },
  {
    id: 'cunas',
    label: 'Cunas',
    shortDescription:
      'Cunas de segunda infancia y cunas neonatales con barandas de seguridad.',
    group: 'internacion',
    icon: 'baby',
  },
  {
    id: 'carros',
    label: 'Carros',
    shortDescription:
      'Carros de curaciones, paro y enfermería en epoxi y acero inoxidable AISI 304.',
    group: 'auxiliares',
    icon: 'briefcase-medical',
    featured: true,
  },
  {
    id: 'porta-sueros',
    label: 'Porta Sueros',
    shortDescription:
      'Soportes rodantes de base antivuelco con columna telescópica inoxidable.',
    group: 'auxiliares',
    icon: 'layers',
  },
  {
    id: 'porta-tubos',
    label: 'Porta Tubos',
    shortDescription:
      'Carros reforzados para traslado seguro de tubos de oxígeno medicinal.',
    group: 'auxiliares',
    icon: 'layers',
  },
  {
    id: 'biombos',
    label: 'Biombos',
    shortDescription:
      'Biombos clínicos plegables de dos y tres cuerpos con pantallas lavables.',
    group: 'auxiliares',
    icon: 'armchair',
  },
  {
    id: 'mesas-comer-mesas-luz',
    label: 'Mesas de Comer y Mesas de Luz',
    shortDescription:
      'Mobiliario de habitación hospitalaria con altura regulable y cantos sanitarios.',
    group: 'internacion',
    icon: 'armchair',
  },
  {
    id: 'taburetes-escaleras',
    label: 'Taburetes y Escaleras',
    shortDescription:
      'Taburetes giratorios y escaleras antideslizantes de 1 y 2 peldaños.',
    group: 'consultorios',
    icon: 'armchair',
  },
  {
    id: 'pedicuria',
    label: 'Pedicuría',
    shortDescription:
      'Sillones anatómicos con apoyapiernas independientes y mobiliario técnico.',
    group: 'consultorios',
    icon: 'armchair',
  },
  {
    id: 'especial-kinesiologia',
    label: 'Especial Kinesiología',
    shortDescription:
      'Camillas reforzadas antivibración y equipamiento específico de rehabilitación.',
    group: 'consultorios',
    icon: 'activity',
    featured: true,
  },
];

export const CATALOG_PRODUCTS: readonly CatalogProduct[] = [
  {
    id: 'cama-electrica-internacion-style',
    code: 'AM-CE10',
    name: 'Cama Eléctrica de Internación Style',
    category: 'camas-mesas-electricas',
    categoryLabel: 'Camas y Mesas Eléctricas',
    badge: 'Destacada',
    featured: true,
    summary:
      'Cama hospitalaria eléctrica de internación con tres movimientos independientes de accionamiento suave, cabeceras desmontables y barandas laterales de protección.',
    features: [
      'Estructura de acero reforzado tratada con pintura epoxi electrostática horneada',
      'Lecho metálico articulado de 4 secciones con chapa perforada ventilada',
      'Comandos eléctricos de 24V silenciosos para respaldo, piernas y altura variable',
      'Cabecera y piecera desmontables con sistema de traba rápida para RCP',
      'Barandas laterales de seguridad con bloqueo ergonómico y paragolpes en las 4 esquinas',
    ],
    optionalNotes: [
      'Opcional: batería de respaldo para operación ante cortes eléctricos',
      'Opcional: inclinación Trendelenburg / Anti-Trendelenburg',
      'Accesorios compatibles: porta suero telescópico, trapecio incorporador y colchón sanitario',
    ],
    technicalSpecs: {
      dimensions: '215 × 98 cm (lecho útil 195 × 88 cm)',
      minHeight: '44 cm',
      maxHeight: '82 cm',
      dynamicLoad: '230 kg',
      weight: '118 kg',
      wheels: '4 ruedas hospitalarias Ø 125 mm con freno centralizado',
      extra: [
        { key: 'actuators', label: 'Motorización', value: '3 actuadores lineales 24V CC' },
        { key: 'finish', label: 'Terminación', value: 'Epoxi electrostática sanitaria' },
        { key: 'normative', label: 'Normativa', value: 'Registro ANMAT · Uso hospitalario' },
      ],
    },
    icon: 'bed',
  },
  {
    id: 'mesa-electrica-procedimientos',
    code: 'AM-ME20',
    name: 'Mesa Eléctrica de Examen y Procedimientos',
    category: 'camas-mesas-electricas',
    categoryLabel: 'Camas y Mesas Eléctricas',
    summary:
      'Mesa clínica motorizada con regulación eléctrica de altura mediante pedal o control de mano, ideal para consultorios de especialidad y diagnóstico.',
    features: [
      'Elevación motorizada suave desde altura accesible para pacientes con movilidad reducida',
      'Respaldo rebatible multiposición con asistencia neumática',
      'Tapizado sanitario de alta densidad impermeable y fácil de desinfectar',
      'Chasis tipo tijera de máxima estabilidad sin balanceo lateral',
    ],
    optionalNotes: [
      'Opcional: pedalera doble y orificio facial con tapón desmontable',
      'Disponible en anchos especiales de 65 cm, 70 cm o 75 cm a pedido',
    ],
    technicalSpecs: {
      dimensions: '192 × 68 cm',
      minHeight: '52 cm',
      maxHeight: '92 cm',
      dynamicLoad: '200 kg',
      weight: '92 kg',
      wheels: '4 ruedas retráctiles Ø 75 mm con sistema de bloqueo',
      extra: [
        { key: 'power', label: 'Alimentación', value: '220V CA / motorización 24V CC' },
        { key: 'upholstery', label: 'Tapizado', value: 'Sanitario lavable sin costuras expuestas' },
      ],
    },
    icon: 'bed',
  },
  {
    id: 'cama-manual-internacion-articulada',
    code: 'AM-CM10',
    name: 'Cama Manual de Internación Articulada',
    category: 'camas-manuales',
    categoryLabel: 'Camas Manuales',
    badge: 'Línea estándar',
    featured: true,
    summary:
      'Cama hospitalaria manual de dos movimientos con manivelas retráctiles y chasis reforzado, diseñada para internación general y mínimo mantenimiento.',
    features: [
      'Regulación mecánica independiente de respaldo y plano de piernas',
      'Manivelas plegables con empuñadura ergonómica que evitan tropiezos en pasillo',
      'Lecho metálico perforado con sujetadores de colchón',
      'Barandas laterales deslizables y paragolpes protectores',
    ],
    optionalNotes: [
      'Disponible en versión altura fija o con tercera manivela de elevación',
      'Compatible con porta suero acoplable, trapecio y mesas de comer Altamedic',
    ],
    technicalSpecs: {
      dimensions: '208 × 94 cm (lecho útil 190 × 85 cm)',
      fixedHeight: '52 cm (sin colchón)',
      dynamicLoad: '180 kg',
      weight: '84 kg',
      wheels: '4 ruedas hospitalarias Ø 125 mm (2 con freno)',
      extra: [
        { key: 'drive', label: 'Accionamiento', value: '2 manivelas mecánicas con tope de recorrido' },
        { key: 'finish', label: 'Terminación', value: 'Epoxi electrostática horneada' },
      ],
    },
    icon: 'bed',
  },
  {
    id: 'camilla-transporte-altura-regulable',
    code: 'AM-CT10',
    name: 'Camilla de Transporte Altura Regulable',
    category: 'camillas-transporte',
    categoryLabel: 'Camillas de Transporte',
    badge: 'Uso intensivo',
    featured: true,
    summary:
      'Camilla rodante de traslado intrahospitalario con regulación de altura para transferencia segura de pacientes en guardia, quirófano y recuperación.',
    features: [
      'Sistema de elevación regulable de accionamiento suave para alinear con cama o mesa quirúrgica',
      'Barandas laterales rebatibles con traba automática y paragolpes perimetral',
      'Respaldo articulado con fijación multiposición y colchoneta sanitaria desmontable',
      'Bandeja porta objetos inferior con alojamiento para tubo de oxígeno medicinal',
    ],
    optionalNotes: [
      'Opcional: elevación hidráulica por pedal bilateral o mecánica asistida',
      'Incluye alojamiento en esquinas para porta suero telescópico en acero inoxidable',
    ],
    technicalSpecs: {
      dimensions: '204 × 74 cm',
      minHeight: '58 cm',
      maxHeight: '88 cm',
      dynamicLoad: '200 kg',
      weight: '76 kg',
      wheels: '4 ruedas hospitalarias Ø 150 mm con freno y traba direccional',
      extra: [
        { key: 'rails', label: 'Barandas', value: 'Rebatibles bilaterales de seguridad' },
        { key: 'o2', label: 'Soporte O₂', value: 'Integrado en bastidor inferior' },
      ],
    },
    icon: 'stethoscope',
  },
  {
    id: 'camilla-consultorio-respaldo-regulable',
    code: 'AM-CC10',
    name: 'Camilla de Consultorio con Respaldo Regulable',
    category: 'camillas-consultorios',
    categoryLabel: 'Camillas Consultorios',
    featured: true,
    summary:
      'Camilla clínica fija para examen médico en consultorios externos y policonsultorios, con estructura tubular firme y tapizado lavable.',
    features: [
      'Bastidor metálico soldado con pintura epoxi horneada de alta adherencia',
      'Respaldo rebatible con cremallera metálica de múltiples posiciones',
      'Tapizado acolchado de alta densidad resistente a alcohol y desinfectantes',
      'Porta rollo de papel integrado en cabecera o piecera',
    ],
    optionalNotes: [
      'Opcional: cajonera inferior con puertas o estante metálico',
      'Opcional: orificio facial y selección de color institucional del tapizado',
    ],
    technicalSpecs: {
      dimensions: '190 × 65 cm',
      fixedHeight: '78 cm',
      dynamicLoad: '180 kg',
      weight: '34 kg',
      wheels: '4 patas con regatones niveladores antideslizantes',
      extra: [
        { key: 'backrest', label: 'Respaldo', value: 'Regulable de 0° a 70°' },
        { key: 'upholstery', label: 'Tapizado', value: 'Sanitario lavable impermeable' },
      ],
    },
    icon: 'stethoscope',
  },
  {
    id: 'sillon-de-parto',
    code: 'AM-PA10',
    name: 'Sillón de Parto',
    category: 'parto',
    categoryLabel: 'Parto',
    badge: 'Maternidad',
    summary:
      'Sillón obstétrico diseñado para salas de parto y maternidad, con posicionamiento anatómico regulable, pierneras acolchadas y cubeta sanitaria extraíble.',
    features: [
      'Sección pélvica y respaldo articulados que facilitan el trabajo del equipo obstétrico',
      'Pierneras regulables en altura y ángulo con tapizado anatómico lavable',
      'Cubeta recolectora deslizable fabricada en acero inoxidable AISI 304',
      'Manijas laterales ergonómicas de sujeción y sección piecera rebatible/extraíble',
    ],
    optionalNotes: [
      'Disponible en versión mecánica o con elevación y respaldo motorizados',
      'Accesorios opcionales: porta suero acoplable y juego adicional de colchonetas',
    ],
    technicalSpecs: {
      dimensions: '195 × 82 cm (extendido)',
      minHeight: '62 cm',
      maxHeight: '92 cm',
      dynamicLoad: '200 kg',
      weight: '98 kg',
      wheels: '4 ruedas hospitalarias Ø 125 mm con freno individual',
      extra: [
        { key: 'tray', label: 'Cubeta', value: 'Acero inoxidable AISI 304 deslizable' },
        { key: 'finish', label: 'Terminación', value: 'Epoxi sanitaria + componentes inoxidables' },
      ],
    },
    icon: 'baby',
  },
  {
    id: 'cuna-segunda-infancia',
    code: 'AM-CU10',
    name: 'Cuna de Segunda Infancia',
    category: 'cunas',
    categoryLabel: 'Cunas',
    badge: 'Pediatría',
    summary:
      'Cuna pediátrica hospitalaria con barandas laterales deslizables de alta seguridad, diseñada para salas de internación infantil.',
    features: [
      'Barandas laterales de recorrido vertical suave con traba segura fuera del alcance del niño',
      'Espaciado entre barrotes conforme a criterios de seguridad pediátrica',
      'Lecho metálico perforado con pintura epoxi atóxica de fácil desinfección',
      'Cabeceras cerradas o con barrotes de cantos totalmente redondeados',
    ],
    optionalNotes: [
      'Opcional: lecho articulado manual de respaldo para confort pediátrico',
      'Opcional: colchón sanitario impermeable a medida y porta suero lateral',
    ],
    technicalSpecs: {
      dimensions: '148 × 78 cm (lecho útil 138 × 70 cm)',
      fixedHeight: '68 cm al lecho (baranda 56 cm de altura)',
      dynamicLoad: '90 kg',
      weight: '48 kg',
      wheels: '4 ruedas giratorias Ø 100 mm (2 con freno)',
      extra: [
        { key: 'rails', label: 'Barandas', value: 'Deslizables bilaterales con doble traba' },
        { key: 'finish', label: 'Pintura', value: 'Epoxi electrostática horneada atóxica' },
      ],
    },
    icon: 'baby',
  },
  {
    id: 'cuna-neonatal-rodante',
    code: 'AM-CU20',
    name: 'Cuna Neonatal Rodante con Cubeta Acrílica',
    category: 'cunas',
    categoryLabel: 'Cunas',
    summary:
      'Cuna de internación conjunta y neonatología con cubeta transparente desmontable, inclinación suave y bandeja porta insumos.',
    features: [
      'Cubeta acrílica transparente con ventilación y limpieza íntegra',
      'Posición horizontal e inclinación suave para manejo neonatal',
      'Bandeja inferior integrada para insumos de cuidado diario',
      'Chasis liviano de fácil desplazamiento silencioso en habitación',
    ],
    optionalNotes: [
      'Disponible en terminación epoxi blanca o acero inoxidable AISI 304',
      'Incluye colchoneta lavable con funda sanitaria sellada',
    ],
    technicalSpecs: {
      dimensions: '86 × 52 cm',
      fixedHeight: '92 cm',
      dynamicLoad: '25 kg',
      weight: '24 kg',
      wheels: '4 ruedas silenciosas Ø 75 mm (2 con freno)',
      extra: [
        { key: 'bassinet', label: 'Cubeta', value: 'Acrílico sanitario transparente desmontable' },
      ],
    },
    icon: 'baby',
  },
  {
    id: 'carro-de-curaciones',
    code: 'AM-CA10',
    name: 'Carro de Curaciones',
    category: 'carros',
    categoryLabel: 'Carros',
    badge: 'Más solicitado',
    featured: true,
    summary:
      'Carro auxiliar hospitalario de curaciones y enfermería con planos en acero inoxidable, barandas perimetrales, cajonera sanitaria y cubeta lateral.',
    features: [
      'Dos planos de trabajo en acero inoxidable AISI 304 con barandas perimetrales antivuelco',
      'Cajón superior deslizable sobre guías metálicas reforzadas',
      'Soporte lateral para cubeta y recipiente de residuos en acero inoxidable',
      'Manija tubular ergonómica para conducción ágil en pasillos y salas',
    ],
    optionalNotes: [
      'Disponible íntegramente en acero inoxidable AISI 304 o combinación epoxi + planos inoxidables',
      'Versiones opcionales con 2 o 3 cajones y soporte de caja descartadora',
    ],
    technicalSpecs: {
      dimensions: '80 × 52 cm',
      fixedHeight: '88 cm',
      dynamicLoad: '80 kg',
      weight: '29 kg',
      wheels: '4 ruedas giratorias Ø 100 mm (2 con freno)',
      extra: [
        { key: 'shelves', label: 'Planos', value: 'Acero inoxidable AISI 304 esmerilado' },
        { key: 'drawers', label: 'Cajonera', value: '1 cajón estándar (configurable)' },
      ],
    },
    icon: 'briefcase-medical',
  },
  {
    id: 'carro-de-paro-emergencias',
    code: 'AM-CA20',
    name: 'Carro de Paro y Emergencias',
    category: 'carros',
    categoryLabel: 'Carros',
    summary:
      'Unidad móvil equipada para emergencias en UTI, guardia y quirófano, con cierre centralizado simultáneo de cajones y accesorios de reanimación.',
    features: [
      '5 cajones con guías telescópicas y sistema de cierre centralizado con precinto',
      'Plano superior de acero inoxidable AISI 304 con baranda perimetral',
      'Tabla de RCP desmontable, bandeja porta desfibrilador y porta suero regulable',
      'Soporte lateral para tubo de oxígeno y paragolpes inferior perimetral',
    ],
    optionalNotes: [
      'Divisores internos personalizables para ampollas e insumos críticos',
      'Opcional: toma eléctrica múltiple hospitalaria y color identificatorio rojo/blanco',
    ],
    technicalSpecs: {
      dimensions: '82 × 56 cm',
      fixedHeight: '102 cm',
      dynamicLoad: '120 kg',
      weight: '54 kg',
      wheels: '4 ruedas hospitalarias Ø 125 mm silenciosas (2 con freno)',
      extra: [
        { key: 'drawers', label: 'Cajones', value: '5 cajones con cierre simultáneo' },
        { key: 'top', label: 'Plano superior', value: 'Acero inoxidable AISI 304' },
      ],
    },
    icon: 'briefcase-medical',
  },
  {
    id: 'porta-suero-rodante',
    code: 'AM-PS10',
    name: 'Porta Suero Rodante',
    category: 'porta-sueros',
    categoryLabel: 'Porta Sueros',
    summary:
      'Soporte rodante de alta estabilidad con base de 5 apoyos antivuelco, columna telescópica en acero inoxidable y perilla ergonómica de regulación.',
    features: [
      'Base estrella de 5 apoyos diseñada para máxima estabilidad con bombas de infusión',
      'Columna telescópica regulable en altura con traba segura sin deslizamiento',
      'Cabezal superior con 4 ganchos curvos en acero inoxidable',
      'Ruedas dobles giratorias que permiten acompañar el traslado del paciente',
    ],
    optionalNotes: [
      'Disponible en versión totalmente inoxidable AISI 304 o base epoxi + barra inoxidable',
      'Opcional: manija auxiliar de traslado y 2 ruedas con freno',
    ],
    technicalSpecs: {
      dimensions: 'Base Ø 58 cm',
      minHeight: '135 cm',
      maxHeight: '215 cm',
      dynamicLoad: '12 kg (3 kg por gancho)',
      weight: '5,8 kg',
      wheels: '5 ruedas dobles giratorias Ø 50 mm',
      extra: [
        { key: 'hooks', label: 'Ganchos', value: '4 ganchos en acero inoxidable' },
        { key: 'pole', label: 'Columna', value: 'Telescópica en acero inoxidable' },
      ],
    },
    icon: 'layers',
  },
  {
    id: 'porta-tubo-o2',
    code: 'AM-PT10',
    name: 'Porta Tubo de O2',
    category: 'porta-tubos',
    categoryLabel: 'Porta Tubos',
    summary:
      'Carro reforzado para transporte y sujeción segura de tubos de oxígeno medicinal en pasillos, guardia y salas de internación.',
    features: [
      'Chasis tubular de acero soldado con base porta cilindro de chapa reforzada',
      'Doble sistema de contención con cadena metálica o cincha de seguridad',
      'Empuñadura ergonómica inclinada que reduce el esfuerzo al balancear el cilindro',
      'Pintura epoxi electrostática de alta resistencia a golpes y abrasión',
    ],
    optionalNotes: [
      'Modelos específicos para cilindros chicos (1 a 2 m³), medianos (4 m³) y grandes (6 a 10 m³)',
      'Opcional: tercera rueda trasera giratoria de apoyo y terminación en acero inoxidable',
    ],
    technicalSpecs: {
      dimensions: '42 × 48 cm (base útil Ø 26 cm)',
      fixedHeight: '118 cm',
      dynamicLoad: '95 kg',
      weight: '13,5 kg',
      wheels: '2 ruedas macizas de goma Ø 200 mm',
      extra: [
        { key: 'cylinder', label: 'Capacidad', value: 'Tubos de O₂ de 6 a 10 m³ (otros a pedido)' },
        { key: 'retention', label: 'Sujeción', value: 'Cadena metálica reforzada con mosquetón' },
      ],
    },
    icon: 'layers',
  },
  {
    id: 'biombo-tres-cuerpos',
    code: 'AM-BI10',
    name: 'Biombo Tres Cuerpos',
    category: 'biombos',
    categoryLabel: 'Biombos',
    summary:
      'Biombo clínico plegable de tres hojas articuladas con pantallas lavables desmontables y ruedas giratorias para privacidad inmediata.',
    features: [
      'Estructura metálica liviana con bisagras de giro amplio de 360°',
      'Pantallas sanitarias impermeables, opacas y desmontables para lavado',
      'Plegado tipo acordeón compacto que ocupa mínimo espacio al guardarse',
      'Terminación epoxi horneada de fácil desinfección diaria',
    ],
    optionalNotes: [
      'También fabricamos versiones de 2 y 4 cuerpos o con placas rígidas sanitarias',
      'Colores de pantalla disponibles bajo pedido para armonizar con consultorios',
    ],
    technicalSpecs: {
      dimensions: '180 cm ancho desplegado (3 hojas de 60 cm)',
      fixedHeight: '175 cm',
      weight: '14 kg',
      wheels: '6 ruedas giratorias Ø 50 mm',
      extra: [
        { key: 'panels', label: 'Cuerpos', value: '3 cuerpos plegables articulados' },
        { key: 'screen', label: 'Pantallas', value: 'Sanitarias lavables desmontables' },
      ],
    },
    icon: 'armchair',
  },
  {
    id: 'mesa-comer-mesa-luz-hospitalaria',
    code: 'AM-MM10',
    name: 'Mesa de Comer Regulable y Mesa de Luz Hospitalaria',
    category: 'mesas-comer-mesas-luz',
    categoryLabel: 'Mesas de Comer y Mesas de Luz',
    summary:
      'Conjunto de habitación hospitalaria: mesa de comer con base en U para ingreso bajo cama y mesa de luz sanitaria con cajón y gabinete.',
    features: [
      'Mesa de comer regulable en altura con plano superior lavable y borde contenedor',
      'Base en U de perfil bajo que desliza cómodamente debajo de camas manuales y eléctricas',
      'Mesa de luz metálica con cajón superior, puerta abatible y toallero lateral',
      'Cantos suaves y pintura epoxi horneada resistente a humedad y desinfectantes',
    ],
    optionalNotes: [
      'Disponibles en conjunto o por unidad individual según necesidad de habitación',
      'Opcional: mesa de comer con inclinación de lectura y mesa de luz con tapa de acero inoxidable',
    ],
    technicalSpecs: {
      dimensions: 'Mesa comer: 78 × 40 cm · Mesa luz: 48 × 44 cm',
      minHeight: '74 cm',
      maxHeight: '108 cm',
      dynamicLoad: '25 kg (mesa de comer)',
      weight: '16 kg (mesa comer) / 24 kg (mesa luz)',
      wheels: '4 ruedas giratorias Ø 50 mm (2 con freno)',
      extra: [
        { key: 'top', label: 'Planos', value: 'Laminado sanitario lavable de alto impacto' },
      ],
    },
    icon: 'armchair',
  },
  {
    id: 'taburete-escalera-consultorio',
    code: 'AM-TE10',
    name: 'Taburete Giratorio y Escalera de Dos Peldaños',
    category: 'taburetes-escaleras',
    categoryLabel: 'Taburetes y Escaleras',
    summary:
      'Equipamiento esencial de consultorio: taburete profesional con regulación de altura y escalera hospitalaria de 2 peldaños con pisada antideslizante.',
    features: [
      'Taburete giratorio con base de 5 apoyos, asiento acolchado sanitario y pistón neumático o rosca',
      'Escalera de 2 peldaños en acero soldado con revestimiento de goma antideslizante',
      'Regatones de goma de alto agarre que evitan desplazamientos al subir el paciente',
      'Terminación epoxi horneada o acero inoxidable de larga vida útil',
    ],
    optionalNotes: [
      'Taburete disponible con o sin respaldo lumbar y aro apoya pies',
      'Escaleras disponibles en 1 y 2 peldaños o con pasamanos lateral',
    ],
    technicalSpecs: {
      dimensions: 'Taburete: asiento Ø 35 cm · Escalera: 45 × 48 cm',
      minHeight: '48 cm',
      maxHeight: '64 cm',
      dynamicLoad: '150 kg',
      weight: '7,2 kg (taburete) / 6,5 kg (escalera)',
      wheels: '5 ruedas dobles Ø 50 mm (taburete) / regatones antideslizantes (escalera)',
      extra: [
        { key: 'steps', label: 'Escalera', value: '2 peldaños (altura 22 cm y 42 cm)' },
      ],
    },
    icon: 'armchair',
  },
  {
    id: 'sillon-anatomico-pedicuria',
    code: 'AM-PE10',
    name: 'Sillón Anatómico de Pedicuría',
    category: 'pedicuria',
    categoryLabel: 'Pedicuría',
    summary:
      'Sillón profesional de pedicuría con apoyapiernas independientes regulables, respaldo reclinable y tapizado sanitario de alta densidad.',
    features: [
      'Dos apoyapiernas independientes regulables en altura e inclinación',
      'Respaldo reclinable con fijación segura y apoyabrazos cómodos desmontables',
      'Tapizado sanitario impermeable lavable disponible en distintos tonos',
      'Estructura metálica estable con recubrimiento epoxi de alta durabilidad',
    ],
    optionalNotes: [
      'Complementos a juego: banqueta baja de pedicuría y mesa auxiliar rodante',
      'Opcional: elevación hidráulica o eléctrica y base giratoria',
    ],
    technicalSpecs: {
      dimensions: '178 × 64 cm (extendido)',
      minHeight: '56 cm',
      maxHeight: '76 cm',
      dynamicLoad: '160 kg',
      weight: '42 kg',
      wheels: 'Regatones niveladores antideslizantes',
      extra: [
        { key: 'legrests', label: 'Apoyapiernas', value: '2 independientes regulables y extensibles' },
      ],
    },
    icon: 'armchair',
  },
  {
    id: 'camilla-reforzada-especial-kinesiologia',
    code: 'AM-KI10',
    name: 'Camilla Reforzada Especial Kinesiología',
    category: 'especial-kinesiologia',
    categoryLabel: 'Especial Kinesiología',
    badge: 'A medida',
    featured: true,
    summary:
      'Camilla de alta rigidez estructural diseñada específicamente para terapia manual intensiva, fisioterapia y rehabilitación neurológica o traumatológica.',
    features: [
      'Chasis reforzado antivibración pensado para soportar empujes y maniobras kinésicas diarias',
      'Tapizado de espuma de alta densidad con recubrimiento sanitario lavable',
      'Cabecera rebatible con orificio facial ergonómico y tapón desmontable',
      'Fabricación a medida en altura, ancho y densidad de colchoneta según técnica',
    ],
    optionalNotes: [
      'Disponible en versión fija, altura regulable manual o eléctrica por pedal',
      'Opcional: camilla Bobath extra ancha (100 a 120 cm) y ruedas retráctiles de traslado',
    ],
    technicalSpecs: {
      dimensions: '195 × 72 cm (personalizable)',
      minHeight: '55 cm',
      maxHeight: '85 cm',
      dynamicLoad: '240 kg',
      weight: '46 kg',
      wheels: 'Regatones niveladores / ruedas retráctiles opcionales',
      extra: [
        { key: 'frame', label: 'Chasis', value: 'Acero estructural reforzado antivibración' },
        { key: 'facial', label: 'Cabecera', value: 'Rebatible con orificio facial incluido' },
      ],
    },
    icon: 'activity',
  },
];

export function isCatalogCategoryId(
  value: string | undefined
): value is CatalogCategoryId {
  if (!value) {
    return false;
  }
  return CATALOG_CATEGORIES.some((cat) => cat.id === value);
}

export function getCatalogProductById(
  id: string | undefined
): CatalogProduct | undefined {
  if (!id) {
    return undefined;
  }
  return CATALOG_PRODUCTS.find((product) => product.id === id);
}
