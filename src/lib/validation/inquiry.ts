import type {
  AudienceSegmentId,
  EstimatedQuantityRange,
  ProductCategoryId,
} from '@/types/landing';
import { CATALOG_CATEGORIES } from '@/data/catalog';

export type InquiryType =
  | 'presupuesto'
  | 'diseno-medida'
  | 'licitacion'
  | 'servicio-tecnico'
  | 'consulta-general';

export const INQUIRY_TYPE_OPTIONS: ReadonlyArray<{
  id: InquiryType;
  label: string;
  description: string;
}> = [
  {
    id: 'presupuesto',
    label: 'Cotización de equipamiento',
    description: 'Presupuesto directo de fábrica para unidades estándar o por lote.',
  },
  {
    id: 'diseno-medida',
    label: 'Diseños personalizados',
    description: 'Adaptación de medidas, terminaciones o accesorios clínicos a pedido.',
  },
  {
    id: 'licitacion',
    label: 'Licitación / proyecto integral',
    description: 'Pliegos públicos o equipamiento completo por piso/institución.',
  },
  {
    id: 'servicio-tecnico',
    label: 'Asistencia técnica y reparación',
    description: 'Servicio de reparación, mantenimiento y repuestos hospitalarios.',
  },
  {
    id: 'consulta-general',
    label: 'Atención personalizada',
    description: 'Asesoramiento técnico, envíos a todo el país y documentación ANMAT.',
  },
];

export const PRODUCT_CATEGORY_OPTIONS: ReadonlyArray<{
  id: ProductCategoryId;
  label: string;
}> = [
  ...CATALOG_CATEGORIES.map((category) => ({
    id: category.id,
    label: category.label,
  })),
  { id: 'proyecto-integral', label: 'Proyecto Integral / Varias categorías' },
];

export const ESTIMATED_QUANTITY_OPTIONS: ReadonlyArray<{
  id: EstimatedQuantityRange;
  label: string;
}> = [
  { id: '1-5', label: '1 a 5 unidades' },
  { id: '6-20', label: '6 a 20 unidades' },
  { id: '21-50', label: '21 a 50 unidades' },
  { id: '50+', label: 'Más de 50 unidades / Licitación' },
];

export const VALID_SEGMENTS: readonly AudienceSegmentId[] = [
  'hospitales',
  'clinicas',
  'consultorios',
  'licitaciones',
];

export const VALID_PRODUCT_CATEGORIES: readonly ProductCategoryId[] = [
  ...CATALOG_CATEGORIES.map((category) => category.id),
  'proyecto-integral',
];

export const VALID_QUANTITIES: readonly EstimatedQuantityRange[] = [
  '1-5',
  '6-20',
  '21-50',
  '50+',
];

export const VALID_INQUIRY_TYPES: readonly InquiryType[] = [
  'presupuesto',
  'diseno-medida',
  'licitacion',
  'servicio-tecnico',
  'consulta-general',
];

export interface InquiryPayload {
  fullName: string;
  organization: string;
  segment: AudienceSegmentId;
  productCategory: ProductCategoryId;
  estimatedQuantity: EstimatedQuantityRange;
  inquiryType: InquiryType;
  email: string;
  phone: string;
  province: string;
  message: string;
  /** Optional hidden honeypot field; legitimate users leave it empty. */
  website?: string;
}

export type InquiryFieldName = Exclude<keyof InquiryPayload, 'website'>;

export type InquiryFieldErrors = Partial<Record<InquiryFieldName, string>>;

export interface InquirySuccessResponse {
  ok: true;
  referenceId: string;
  receivedAt: string;
  summary: Omit<InquiryPayload, 'website'>;
}

export interface InquiryErrorResponse {
  ok: false;
  message: string;
  fieldErrors?: InquiryFieldErrors;
}

export type InquiryApiResponse = InquirySuccessResponse | InquiryErrorResponse;

export function isValidSegment(value: unknown): value is AudienceSegmentId {
  return (
    typeof value === 'string' &&
    (VALID_SEGMENTS as readonly string[]).includes(value)
  );
}

export function isValidProductCategory(
  value: unknown
): value is ProductCategoryId {
  return (
    typeof value === 'string' &&
    (VALID_PRODUCT_CATEGORIES as readonly string[]).includes(value)
  );
}

export function isValidEstimatedQuantity(
  value: unknown
): value is EstimatedQuantityRange {
  return (
    typeof value === 'string' &&
    (VALID_QUANTITIES as readonly string[]).includes(value)
  );
}

export function isValidInquiryType(value: unknown): value is InquiryType {
  return (
    typeof value === 'string' &&
    (VALID_INQUIRY_TYPES as readonly string[]).includes(value)
  );
}

export function sanitizeInquiryInput(raw: Partial<InquiryPayload>): InquiryPayload {
  return {
    fullName: typeof raw.fullName === 'string' ? raw.fullName.trim() : '',
    organization:
      typeof raw.organization === 'string' ? raw.organization.trim() : '',
    segment: isValidSegment(raw.segment) ? raw.segment : 'hospitales',
    productCategory: isValidProductCategory(raw.productCategory)
      ? raw.productCategory
      : 'camas-manuales',
    estimatedQuantity: isValidEstimatedQuantity(raw.estimatedQuantity)
      ? raw.estimatedQuantity
      : '1-5',
    inquiryType: isValidInquiryType(raw.inquiryType)
      ? raw.inquiryType
      : 'presupuesto',
    email: typeof raw.email === 'string' ? raw.email.trim().toLowerCase() : '',
    phone: typeof raw.phone === 'string' ? raw.phone.trim() : '',
    province:
      typeof raw.province === 'string' && raw.province.trim().length > 0
        ? raw.province.trim()
        : 'Santa Fe',
    message: typeof raw.message === 'string' ? raw.message.trim() : '',
    website: typeof raw.website === 'string' ? raw.website.trim() : '',
  };
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_DIGITS_PATTERN = /\d/g;

/**
 * Shared client & server validation for Altamedic B2B institutional quotes.
 */
export function validateInquiry(values: InquiryPayload): InquiryFieldErrors {
  const errors: InquiryFieldErrors = {};

  if (values.fullName.trim().length < 2) {
    errors.fullName = 'Ingresá tu nombre y apellido.';
  } else if (values.fullName.trim().length > 100) {
    errors.fullName = 'El nombre no puede superar los 100 caracteres.';
  }

  if (values.organization.trim().length < 2) {
    errors.organization =
      'Indicá el hospital, clínica, consultorio u organismo solicitante.';
  } else if (values.organization.trim().length > 120) {
    errors.organization =
      'El nombre de la institución no puede superar los 120 caracteres.';
  }

  if (!isValidSegment(values.segment)) {
    errors.segment = 'Seleccioná un segmento institucional válido.';
  }

  if (!isValidProductCategory(values.productCategory)) {
    errors.productCategory = 'Seleccioná una categoría de producto válida.';
  }

  if (!isValidEstimatedQuantity(values.estimatedQuantity)) {
    errors.estimatedQuantity = 'Seleccioná un rango de cantidad estimada.';
  }

  if (!isValidInquiryType(values.inquiryType)) {
    errors.inquiryType = 'Seleccioná un motivo de consulta válido.';
  }

  if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = 'Ingresá un correo electrónico corporativo o de contacto válido.';
  }

  const digitCount = (values.phone.match(PHONE_DIGITS_PATTERN) ?? []).length;
  if (digitCount < 7 || digitCount > 18) {
    errors.phone = 'Ingresá un teléfono o WhatsApp válido (con código de área).';
  }

  if (values.province.trim().length < 2) {
    errors.province = 'Seleccioná la provincia de destino.';
  }

  if (values.message.trim().length < 10) {
    errors.message =
      'Detallá el equipamiento, especificaciones o requerimientos del pedido (mínimo 10 caracteres).';
  } else if (values.message.trim().length > 2000) {
    errors.message = 'El mensaje no puede superar los 2000 caracteres.';
  }

  return errors;
}

export function hasValidationErrors(errors: InquiryFieldErrors): boolean {
  return Object.keys(errors).length > 0;
}

export function getInquiryTypeLabel(type: InquiryType): string {
  return (
    INQUIRY_TYPE_OPTIONS.find((item) => item.id === type)?.label ??
    'Cotización de equipamiento'
  );
}

export function getProductCategoryLabel(category: ProductCategoryId): string {
  return (
    PRODUCT_CATEGORY_OPTIONS.find((item) => item.id === category)?.label ??
    'Camas Manuales'
  );
}

export function getEstimatedQuantityLabel(
  quantity: EstimatedQuantityRange
): string {
  return (
    ESTIMATED_QUANTITY_OPTIONS.find((item) => item.id === quantity)?.label ??
    '1 a 5 unidades'
  );
}

/**
 * Builds a privacy-safe WhatsApp follow-up link containing ONLY the non-sensitive
 * ticket reference and inquiry category (never PII such as email, phone, or message body).
 */
export function buildWhatsappReferenceHref(
  inquiryType: InquiryType,
  referenceId: string
): string {
  const safeText = `Hola Altamedic, consulto por mi cotización registrada en la web (Referencia: ${referenceId} · Motivo: ${getInquiryTypeLabel(inquiryType)}).`;
  return `https://wa.me/5493413200336?text=${encodeURIComponent(safeText)}`;
}
