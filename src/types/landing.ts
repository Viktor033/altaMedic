export type IconName =
  | 'hospital'
  | 'stethoscope'
  | 'activity'
  | 'heart-handshake'
  | 'bed'
  | 'armchair'
  | 'baby'
  | 'briefcase-medical'
  | 'sliders'
  | 'clipboard-check'
  | 'truck'
  | 'wrench'
  | 'shield-check'
  | 'award'
  | 'layers'
  | 'file-check';

export type AudienceSegmentId =
  | 'hospitales'
  | 'clinicas'
  | 'consultorios'
  | 'licitaciones';

export type CatalogCategoryId =
  | 'camas-manuales'
  | 'camas-mesas-electricas'
  | 'camillas-transporte'
  | 'camillas-consultorios'
  | 'parto'
  | 'cunas'
  | 'carros'
  | 'porta-sueros'
  | 'porta-tubos'
  | 'biombos'
  | 'mesas-comer-mesas-luz'
  | 'taburetes-escaleras'
  | 'pedicuria'
  | 'especial-kinesiologia';

export type ProductCategoryId = CatalogCategoryId | 'proyecto-integral';

export type EstimatedQuantityRange = '1-5' | '6-20' | '21-50' | '50+';

export interface NavItem {
  label: string;
  href: string;
  hasMegaMenu?: boolean;
}

export interface KeyMetric {
  value: string;
  label: string;
  detail: string;
}

export interface AudienceSegment {
  id: AudienceSegmentId;
  label: string;
  shortLabel: string;
  icon: IconName;
  headline: string;
  description: string;
  recommendedEquipment: string[];
  operationalBenefits: string[];
  ctaLabel: string;
}

export type {
  CatalogCategoryMeta,
  CatalogProduct,
  ProductSpecRow,
  ProductTechnicalSpecs,
} from './catalog';

export interface ProductLine {
  id: string;
  category: string;
  title: string;
  description: string;
  highlights: string[];
  icon: IconName;
  badge?: string;
}

export interface CoreService {
  id: string;
  title: string;
  description: string;
  deliverable: string;
  icon: IconName;
}

export interface TrustPillar {
  id: string;
  title: string;
  description: string;
  tag: string;
  icon: IconName;
}

export interface ContactChannel {
  label: string;
  value: string;
  href: string;
  helper: string;
  kind: 'whatsapp' | 'phone' | 'email';
  external?: boolean;
}

export interface SocialLink {
  name: 'Facebook' | 'Instagram';
  handle: string;
  href: string;
}

export type { InquiryPayload as QuoteFormData } from '@/lib/validation/inquiry';
