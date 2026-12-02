import type {
  AudienceSegment,
  ContactChannel,
  CoreService,
  KeyMetric,
  NavItem,
  SocialLink,
  TrustPillar,
} from '@/types/landing';

export const SITE_META = {
  brandName: 'Altamedic',
  tagline: 'Fábrica de Amoblamientos Hospitalarios',
  domain: 'altamedic.com.ar',
  streetAddress: '25 de Mayo 367',
  cityProvince: 'Capitán Bermúdez, Santa Fe, Argentina',
  location: '25 de Mayo 367, Capitán Bermúdez, Santa Fe, Argentina',
  whatsappDisplay: '+54 341 3200336',
  whatsappHref:
    'https://wa.me/5493413200336?text=Hola%20Altamedic%2C%20quisiera%20solicitar%20asesoramiento%20y%20cotizaci%C3%B3n%20de%20amoblamiento%20hospitalario.',
  phoneDisplay: '+54 341 4913682',
  phoneHref: 'tel:+543414913682',
  mobilePhoneHref: 'tel:+543413200336',
  email: 'altamedic@netcoop.com.ar',
  emailHref: 'mailto:altamedic@netcoop.com.ar',
  businessHours: 'Lunes a viernes de 8:00 a 17:00 hs',
  mapsEmbedUrl:
    'https://www.google.com/maps?q=25+de+Mayo+367,+Capit%C3%A1n+Berm%C3%BAdez,+Santa+Fe,+Argentina&output=embed',
  mapsExternalUrl:
    'https://www.google.com/maps/search/?api=1&query=25+de+Mayo+367,+Capit%C3%A1n+Berm%C3%BAdez,+Santa+Fe,+Argentina',
} as const;

export const SOCIAL_LINKS: readonly SocialLink[] = [
  {
    name: 'Facebook',
    handle: 'Altamedic Amoblamiento Hospitalario',
    href: 'https://www.facebook.com/altamedicargentina',
  },
  {
    name: 'Instagram',
    handle: '@altamedic.ar',
    href: 'https://www.instagram.com/altamedic.ar',
  },
];

export const PRIMARY_NAV_ITEMS: readonly NavItem[] = [
  { label: 'Inicio', href: '/inicio' },
  { label: 'Empresa', href: '/empresa' },
  { label: 'Productos', href: '/productos', hasMegaMenu: true },
  { label: 'Servicios', href: '/servicios' },
  { label: 'Contacto', href: '/contacto' },
];

export const HERO_METRICS: readonly KeyMetric[] = [
  {
    value: '+30 años',
    label: 'Empresa familiar industrial',
    detail: 'Desde un taller local de sillas hasta proveer a todo el país.',
  },
  {
    value: '14 líneas',
    label: 'Catálogo de fábrica',
    detail: 'Desde camas eléctricas y partos hasta kinesiología y pedicuría.',
  },
  {
    value: 'ANMAT',
    label: 'Respaldo sanitario',
    detail: 'Productos médicos registrados y trazabilidad institucional.',
  },
  {
    value: 'Todo el país',
    label: 'Envíos nacionales',
    detail: 'Despacho desde Capitán Bermúdez, Santa Fe, a las 24 provincias.',
  },
];

export const AUDIENCE_SEGMENTS: readonly AudienceSegment[] = [
  {
    id: 'hospitales',
    label: 'Hospitales y Sanatorios',
    shortLabel: 'Hospitales',
    icon: 'hospital',
    headline:
      'Producción industrial y resistencia continua para internación, parto y guardia',
    description:
      'Proveemos directamente desde fábrica a hospitales públicos y sanatorios privados con equipamiento duradero, entregas programadas y asistencia técnica permanente.',
    recommendedEquipment: [
      'Camas Manuales y Camas y Mesas Eléctricas',
      'Camillas de Transporte, Parto y Cunas hospitalarias',
      'Carros de paro/curaciones, Porta Sueros y Porta Tubos',
      'Mesas de Comer y Mesas de Luz de alto tránsito',
    ],
    operationalBenefits: [
      'Venta directa de planta industrial sin intermediarios',
      'Cumplimiento comprobado en plazos de entrega a todo el país',
      'Servicio de asistencia técnica, repuestos y reparación',
    ],
    ctaLabel: 'Cotizar para hospital o sanatorio',
  },
  {
    id: 'clinicas',
    label: 'Clínicas y Centros Médicos',
    shortLabel: 'Clínicas',
    icon: 'stethoscope',
    headline:
      'Amoblamiento sanitario homogéneo para consultorios externos y áreas diagnósticas',
    description:
      'Equipamos policonsultorios y clínicas privadas con líneas durables, fáciles de desinfectar y personalizables según las necesidades de cada espacio.',
    recommendedEquipment: [
      'Camillas Consultorios fijas y regulables',
      'Biombos clínicos, Taburetes y Escaleras',
      'Carros auxiliares de enfermería y Porta Sueros',
      'Diseños personalizados en dimensiones y tapizados',
    ],
    operationalBenefits: [
      'Atención personalizada desde el relevamiento hasta el despacho',
      'Pintura epoxi horneada y tapizados sanitarios lavables',
      'Estandarización estética y operativa en todos los boxes',
    ],
    ctaLabel: 'Cotizar para clínica o centro médico',
  },
  {
    id: 'consultorios',
    label: 'Consultorios, Kinesiología y Pedicuría',
    shortLabel: 'Consultorios',
    icon: 'activity',
    headline:
      'Estabilidad estructural y diseños a medida para la práctica profesional diaria',
    description:
      'Fabricamos camillas reforzadas de Especial Kinesiología, sillones de Pedicuría y equipamiento de consultorio sin mínimos excluyentes.',
    recommendedEquipment: [
      'Línea Especial Kinesiología y rehabilitación física',
      'Sillones y equipamiento técnico de Pedicuría',
      'Camillas Consultorios, Taburetes y Escaleras',
      'Biombos plegables y adaptaciones a pedido',
    ],
    operationalBenefits: [
      'Estructuras firmes pensadas para terapia intensiva diaria',
      'Personalización de medidas, colores y accesorios',
      'Envíos seguros a consultorios de cualquier localidad argentina',
    ],
    ctaLabel: 'Cotizar para consultorio o gabinete',
  },
  {
    id: 'licitaciones',
    label: 'Compras Públicas y Licitaciones',
    shortLabel: 'Licitaciones',
    icon: 'file-check',
    headline:
      'Documentación ANMAT, fabricación a pliego y trayectoria multigeneracional',
    description:
      'Acompañamos a departamentos de compras, municipios, ministerios y estudios de arquitectura hospitalaria con solvencia técnica y entregas verificables.',
    recommendedEquipment: [
      'Lotes seriados de las 14 líneas de amoblamiento hospitalario',
      'Diseños personalizados según memoria y pliego técnico',
      'Documentación sanitaria, fichas técnicas y garantía directa',
      'Logística programada por etapas a destino final',
    ],
    operationalBenefits: [
      'Respaldo normativo ANMAT y habilitación industrial en Santa Fe',
      'Cotizaciones detalladas por renglón y trato directo con fábrica',
      'Asistencia técnica post-entrega y disponibilidad de repuestos',
    ],
    ctaLabel: 'Cotizar pliego o licitación',
  },
];

export const CORE_SERVICES: readonly CoreService[] = [
  {
    id: 'atencion-personalizada',
    title: 'Atención Personalizada',
    description:
      'Asesoramos directamente desde fábrica a hospitales, clínicas, profesionales y áreas de compras para elegir la configuración exacta según uso y presupuesto.',
    deliverable: 'Trato directo con especialistas y presupuestos a medida',
    icon: 'heart-handshake',
  },
  {
    id: 'disenos-personalizados',
    title: 'Diseños Personalizados',
    description:
      'Adaptamos medidas, alturas, terminaciones, colores de tapizado y accesorios de nuestro catálogo o fabricamos piezas 100% a pedido según requerimiento.',
    deliverable: 'Fabricación a medida en planta propia en Santa Fe',
    icon: 'sliders',
  },
  {
    id: 'envios-todo-el-pais',
    title: 'Envíos a Todo el País',
    description:
      'Despachamos desde Capitán Bermúdez hacia todas las provincias argentinas mediante transportes de confianza, con embalaje protector y cumplimiento de plazos.',
    deliverable: 'Cobertura logística nacional en las 24 jurisdicciones',
    icon: 'truck',
  },
  {
    id: 'asistencia-tecnica',
    title: 'Asistencia Técnica',
    description:
      'Brindamos servicio especializado de reparación, mantenimiento y provisión de repuestos para todo tipo de amoblamiento hospitalario.',
    deliverable: 'Reparación integral y continuidad operativa garantizada',
    icon: 'wrench',
  },
];

export const TRUST_PILLARS: readonly TrustPillar[] = [
  {
    id: 'calidad',
    title: 'Calidad Industrial Verificable',
    description:
      'Estructuras metálicas reforzadas, recubrimiento epoxi electrostático horneado, acero inoxidable AISI 304 y tapizados sanitarios aptos para desinfección diaria.',
    tag: 'Pilar Calidad',
    icon: 'layers',
  },
  {
    id: 'confianza',
    title: 'Confianza Construida en +30 Años',
    description:
      'Empresa familiar argentina que acompaña a instituciones y clientes de generación en generación, honrando la palabra y los plazos de entrega.',
    tag: 'Pilar Confianza',
    icon: 'award',
  },
  {
    id: 'innovacion',
    title: 'Innovación y Diseños a Medida',
    description:
      'Evolución constante desde un taller local de sillas hasta una planta integral de amoblamiento hospitalario adaptada a las exigencias clínicas actuales.',
    tag: 'Pilar Innovación',
    icon: 'sliders',
  },
  {
    id: 'certificaciones',
    title: 'Certificaciones y Marco ANMAT',
    description:
      'Fabricación alineada con la normativa sanitaria argentina para productos médicos (ANMAT, PM N° 2306-1 en líneas alcanzadas) y habilitación industrial vigente.',
    tag: 'Certificaciones',
    icon: 'shield-check',
  },
];

export const CONTACT_CHANNELS: readonly ContactChannel[] = [
  {
    label: 'WhatsApp / Celular Comercial',
    value: SITE_META.whatsappDisplay,
    href: SITE_META.whatsappHref,
    helper: 'Atención personalizada para presupuestos y consultas técnicas',
    kind: 'whatsapp',
    external: true,
  },
  {
    label: 'Teléfono Fijo de Planta',
    value: SITE_META.phoneDisplay,
    href: SITE_META.phoneHref,
    helper: SITE_META.businessHours,
    kind: 'phone',
  },
  {
    label: 'Correo Electrónico',
    value: SITE_META.email,
    href: SITE_META.emailHref,
    helper: 'Envío de pliegos, licitaciones y especificaciones técnicas',
    kind: 'email',
  },
];

export const ARGENTINE_PROVINCES: readonly string[] = [
  'Buenos Aires',
  'Ciudad Autónoma de Buenos Aires (CABA)',
  'Catamarca',
  'Chaco',
  'Chubut',
  'Córdoba',
  'Corrientes',
  'Entre Ríos',
  'Formosa',
  'Jujuy',
  'La Pampa',
  'La Rioja',
  'Mendoza',
  'Misiones',
  'Neuquén',
  'Río Negro',
  'Salta',
  'San Juan',
  'San Luis',
  'Santa Cruz',
  'Santa Fe',
  'Santiago del Estero',
  'Tierra del Fuego',
  'Tucumán',
];
