import type { AudienceSegment, IconName } from './landing';
import type { InquiryType } from '@/lib/validation/inquiry';

export interface SpecialtyItem {
  id: string;
  title: string;
  category:
    | 'internacion'
    | 'consultorios'
    | 'maternidad'
    | 'kinesiologia'
    | 'soporte';
  categoryLabel: string;
  icon: IconName;
  summary: string;
  equipmentList: string[];
  standards: string[];
  recommendedSegment: AudienceSegment['id'];
  recommendedInquiryType: InquiryType;
}

export interface ServiceWorkflowStep {
  stepNumber: string;
  title: string;
  description: string;
}

export interface ServiceDetailBlock {
  id: string;
  icon: IconName;
  title: string;
  subtitle: string;
  description: string;
  includedItems: string[];
  inquiryType: InquiryType;
  ctaLabel: string;
}

export interface CompanyValue {
  id: string;
  title: string;
  description: string;
  icon: IconName;
}

export interface TrajectoryMilestone {
  period: string;
  title: string;
  description: string;
}

export interface ManufacturingStandard {
  title: string;
  detail: string;
}

export type FaqCategoryId =
  | 'productos'
  | 'envios'
  | 'garantia'
  | 'normativa';

export interface FaqCategory {
  id: FaqCategoryId;
  label: string;
}

export interface FaqItem {
  id: string;
  category: FaqCategoryId;
  question: string;
  answer: string;
}

export interface ContactPrepItem {
  title: string;
  detail: string;
}
