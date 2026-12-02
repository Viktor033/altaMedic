import type { AudienceSegmentId, ProductCategoryId } from '@/types/landing';
import type { InquiryType } from '@/lib/validation/inquiry';

export const QUOTE_PREFILL_EVENT = 'altamedic:quote-prefill';

export interface QuotePrefillDetail {
  productCategory: ProductCategoryId;
  productName?: string;
  productCode?: string;
  segment?: AudienceSegmentId;
  inquiryType?: InquiryType;
}

export function dispatchQuotePrefill(detail: QuotePrefillDetail): void {
  if (typeof window === 'undefined') {
    return;
  }

  window.dispatchEvent(
    new CustomEvent<QuotePrefillDetail>(QUOTE_PREFILL_EVENT, { detail })
  );
}
