'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import type {
  AudienceSegmentId,
  EstimatedQuantityRange,
  ProductCategoryId,
} from '@/types/landing';
import {
  QUOTE_PREFILL_EVENT,
  type QuotePrefillDetail,
} from '@/lib/events/quote-prefill';
import {
  getProductCategoryLabel,
  hasValidationErrors,
  sanitizeInquiryInput,
  validateInquiry,
  type InquiryApiResponse,
  type InquiryFieldErrors,
  type InquiryFieldName,
  type InquiryPayload,
  type InquirySuccessResponse,
  type InquiryType,
} from '@/lib/validation/inquiry';

export type InquiryFormStatus = 'idle' | 'loading' | 'success' | 'error';

export interface UseInquiryFormOptions {
  defaultSegment?: AudienceSegmentId;
  defaultProductCategory?: ProductCategoryId;
  defaultEstimatedQuantity?: EstimatedQuantityRange;
  defaultInquiryType?: InquiryType;
  defaultProvince?: string;
  defaultProductName?: string;
}

export interface UseInquiryFormResult {
  values: InquiryPayload;
  errors: InquiryFieldErrors;
  status: InquiryFormStatus;
  errorMessage: string | null;
  receipt: InquirySuccessResponse | null;
  prefilledProductLabel: string | null;
  setFieldValue: <K extends keyof InquiryPayload>(
    field: K,
    value: InquiryPayload[K]
  ) => void;
  clearPrefillNotice: () => void;
  submit: () => Promise<InquiryFieldName | null>;
  reset: () => void;
}

function buildPrefillMessage(
  productCategory: ProductCategoryId,
  productName?: string,
  productCode?: string
): string {
  const categoryLabel = getProductCategoryLabel(productCategory);
  if (productName) {
    const codePart = productCode ? ` (Cód. ${productCode})` : '';
    return `Solicito cotización institucional para: ${productName}${codePart} — Línea ${categoryLabel}. Aguardo ficha técnica, disponibilidad y plazo de entrega.`;
  }
  return `Solicito cotización para equipamiento de la línea ${categoryLabel}.`;
}

function createInitialValues(
  options?: UseInquiryFormOptions
): InquiryPayload {
  const productCategory = options?.defaultProductCategory ?? 'camas-manuales';
  const defaultMessage = options?.defaultProductName
    ? buildPrefillMessage(productCategory, options.defaultProductName)
    : '';

  return {
    fullName: '',
    organization: '',
    segment: options?.defaultSegment ?? 'hospitales',
    productCategory,
    estimatedQuantity: options?.defaultEstimatedQuantity ?? '1-5',
    inquiryType: options?.defaultInquiryType ?? 'presupuesto',
    email: '',
    phone: '',
    province: options?.defaultProvince ?? 'Santa Fe',
    message: defaultMessage,
    website: '',
  };
}

export function useInquiryForm(
  options?: UseInquiryFormOptions
): UseInquiryFormResult {
  const [values, setValues] = useState<InquiryPayload>(() =>
    createInitialValues(options)
  );
  const [errors, setErrors] = useState<InquiryFieldErrors>({});
  const [status, setStatus] = useState<InquiryFormStatus>('idle');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<InquirySuccessResponse | null>(null);
  const [prefilledProductLabel, setPrefilledProductLabel] = useState<
    string | null
  >(options?.defaultProductName ?? null);

  const abortControllerRef = useRef<AbortController | null>(null);

  useEffect(() => {
    return () => {
      abortControllerRef.current?.abort();
    };
  }, []);

  // Listen for "Cotizar producto" catalog prefill events without duplicating form logic
  useEffect(() => {
    const handlePrefill = (event: Event) => {
      const customEvent = event as CustomEvent<QuotePrefillDetail>;
      const detail = customEvent.detail;
      if (!detail) {
        return;
      }

      setReceipt(null);
      setStatus('idle');
      setErrorMessage(null);
      setErrors({});

      setValues((prev) => ({
        ...prev,
        productCategory: detail.productCategory,
        segment: detail.segment ?? prev.segment,
        inquiryType: detail.inquiryType ?? 'presupuesto',
        message: buildPrefillMessage(
          detail.productCategory,
          detail.productName,
          detail.productCode
        ),
      }));

      setPrefilledProductLabel(
        detail.productName
          ? detail.productCode
            ? `${detail.productName} (${detail.productCode})`
            : detail.productName
          : getProductCategoryLabel(detail.productCategory)
      );
    };

    window.addEventListener(QUOTE_PREFILL_EVENT, handlePrefill);
    return () => {
      window.removeEventListener(QUOTE_PREFILL_EVENT, handlePrefill);
    };
  }, []);

  const setFieldValue = useCallback(
    <K extends keyof InquiryPayload>(field: K, value: InquiryPayload[K]) => {
      setValues((prev) => ({
        ...prev,
        [field]: value,
      }));

      const fieldKey: keyof InquiryPayload = field;
      if (fieldKey !== 'website') {
        setErrors((prev) => {
          if (!prev[fieldKey]) {
            return prev;
          }
          const next = { ...prev };
          delete next[fieldKey];
          return next;
        });
      }

      setErrorMessage((prev) => (prev ? null : prev));
      setStatus((prev) => (prev === 'error' ? 'idle' : prev));
    },
    []
  );

  const clearPrefillNotice = useCallback(() => {
    setPrefilledProductLabel(null);
  }, []);

  const submit = useCallback(async (): Promise<InquiryFieldName | null> => {
    const sanitized = sanitizeInquiryInput(values);
    const clientErrors = validateInquiry(sanitized);

    if (hasValidationErrors(clientErrors)) {
      setErrors(clientErrors);
      setStatus('error');
      setErrorMessage(
        'Revisá los campos señalados para poder enviar tu solicitud de cotización.'
      );
      const firstInvalidField = Object.keys(clientErrors)[0] as
        | InquiryFieldName
        | undefined;
      return firstInvalidField ?? null;
    }

    abortControllerRef.current?.abort();
    const controller = new AbortController();
    abortControllerRef.current = controller;

    setErrors({});
    setErrorMessage(null);
    setStatus('loading');

    try {
      const response = await fetch('/api/consultas', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(sanitized),
        signal: controller.signal,
      });

      if (response.status === 429) {
        const retryAfterHeader = response.headers.get('Retry-After');
        const retryMinutes = retryAfterHeader
          ? Math.max(1, Math.ceil(Number(retryAfterHeader) / 60))
          : 10;
        setErrorMessage(
          `Recibimos varias cotizaciones en poco tiempo desde tu conexión. Esperá aproximadamente ${retryMinutes} ${
            retryMinutes === 1 ? 'minuto' : 'minutos'
          } para volver a intentar o escribinos por WhatsApp.`
        );
        setStatus('error');
        return null;
      }

      const payload = (await response.json()) as InquiryApiResponse;

      if (!response.ok || !payload.ok) {
        if (!payload.ok && payload.fieldErrors) {
          setErrors(payload.fieldErrors);
          const firstServerError = Object.keys(payload.fieldErrors)[0] as
            | InquiryFieldName
            | undefined;
          setErrorMessage(
            payload.message ||
              'Revisá los campos señalados antes de continuar.'
          );
          setStatus('error');
          return firstServerError ?? null;
        }

        setErrorMessage(
          !payload.ok && payload.message
            ? payload.message
            : 'No pudimos registrar tu cotización en este momento. Podés reintentar o escribirnos por WhatsApp.'
        );
        setStatus('error');
        return null;
      }

      setReceipt(payload);
      setStatus('success');
      return null;
    } catch (error: unknown) {
      if (error instanceof DOMException && error.name === 'AbortError') {
        return null;
      }
      setErrorMessage(
        'Hubo un problema de conexión al enviar la cotización. Tus datos siguen guardados: podés reintentar o contactarnos por WhatsApp.'
      );
      setStatus('error');
      return null;
    }
  }, [values]);

  const reset = useCallback(() => {
    abortControllerRef.current?.abort();
    setValues(createInitialValues(options));
    setErrors({});
    setErrorMessage(null);
    setReceipt(null);
    setPrefilledProductLabel(null);
    setStatus('idle');
  }, [options]);

  return {
    values,
    errors,
    status,
    errorMessage,
    receipt,
    prefilledProductLabel,
    setFieldValue,
    clearPrefillNotice,
    submit,
    reset,
  };
}
