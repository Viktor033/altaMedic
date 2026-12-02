import type { CustomerOpinion } from '@/types/opinion';

export const APPROVED_CLIENT_REVIEWS: readonly CustomerOpinion[] = [
  {
    id: 'rev-sanatorio-litoral',
    authorName: 'Sanatorio Parque del Litoral',
    organizationLocation: 'Rosario, Santa Fe · Área de Compras',
    categoryTag: 'Internación',
    rating: 5,
    comment:
      'Equipamos dos pisos de internación con Camas Eléctricas Style y Mesas de Luz. Excelente terminación en pintura epoxi, entrega puntual y trato directo con fábrica.',
    dateLabel: 'Octubre 2026',
  },
  {
    id: 'rev-centro-kinesio-cba',
    authorName: 'Centro de Kinesiología Nueva Córdoba',
    organizationLocation: 'Córdoba Capital · Dirección Técnica',
    categoryTag: 'Especial Kinesiología',
    rating: 5,
    comment:
      'Solicitamos camillas reforzadas con medidas personalizadas y orificio facial. Llegaron impecables por transporte y muestran gran rigidez en terapia diaria.',
    dateLabel: 'Septiembre 2026',
  },
  {
    id: 'rev-clinica-san-martin',
    authorName: 'Clínica Médica San Martín',
    organizationLocation: 'San Nicolás, Buenos Aires · Ingeniería Clínica',
    categoryTag: 'Asistencia Técnica',
    rating: 5,
    comment:
      'Confiamos el mantenimiento y reparación de nuestras camillas de transporte y carros de curaciones. Contar con repuestos directos de planta agilizó todo el proceso.',
    dateLabel: 'Agosto 2026',
  },
  {
    id: 'rev-instituto-materno-er',
    authorName: 'Instituto Médico Materno Infantil',
    organizationLocation: 'Paraná, Entre Ríos · Compras Institucionales',
    categoryTag: 'Parto y Cunas',
    rating: 4,
    comment:
      'Incorporamos Sillón de Parto y Cunas de Segunda Infancia con documentación ANMAT completa para nuestra habilitación. Muy buena atención comercial postventa.',
    dateLabel: 'Julio 2026',
  },
];
