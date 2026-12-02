'use client';

import { useId, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Loader2,
  MessageCircle,
  PackageCheck,
  RotateCcw,
  Send,
  X,
} from 'lucide-react';
import {
  ARGENTINE_PROVINCES,
  AUDIENCE_SEGMENTS,
  SITE_META,
} from '@/data/landing-content';
import type {
  AudienceSegmentId,
  EstimatedQuantityRange,
  ProductCategoryId,
} from '@/types/landing';
import {
  ESTIMATED_QUANTITY_OPTIONS,
  INQUIRY_TYPE_OPTIONS,
  PRODUCT_CATEGORY_OPTIONS,
  buildWhatsappReferenceHref,
  getEstimatedQuantityLabel,
  getInquiryTypeLabel,
  getProductCategoryLabel,
  type InquiryType,
} from '@/lib/validation/inquiry';
import { useInquiryForm } from '@/hooks/useInquiryForm';
import { cn } from '@/lib/cn';
import { Badge, Button, Card, LinkButton } from '@/components/ui';

export interface InquiryFormProps {
  defaultSegment?: AudienceSegmentId;
  defaultProductCategory?: ProductCategoryId;
  defaultEstimatedQuantity?: EstimatedQuantityRange;
  defaultInquiryType?: InquiryType;
  defaultProductName?: string;
  heading?: string;
  headingAs?: 'h2' | 'h3';
  subheading?: string;
  className?: string;
}

export function InquiryForm({
  defaultSegment = 'hospitales',
  defaultProductCategory = 'camas-manuales',
  defaultEstimatedQuantity = '1-5',
  defaultInquiryType = 'presupuesto',
  defaultProductName,
  heading = 'Solicitar cotización B2B directa de fábrica',
  headingAs = 'h3',
  subheading = 'Completá los datos de tu institución, categoría y volumen estimado para recibir presupuesto técnico, plazo de producción y logística.',
  className,
}: InquiryFormProps) {
  const baseId = useId();
  const [copiedReference, setCopiedReference] = useState(false);
  const HeadingTag = headingAs;

  const {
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
  } = useInquiryForm({
    defaultSegment,
    defaultProductCategory,
    defaultEstimatedQuantity,
    defaultInquiryType,
    defaultProductName,
  });

  const isLoading = status === 'loading';
  const hasFieldErrors = Object.keys(errors).length > 0;

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const firstErrorField = await submit();
    if (firstErrorField) {
      const target = document.getElementById(`${baseId}-${firstErrorField}`);
      target?.focus();
    }
  };

  const inputBaseClass =
    'mt-1.5 block w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-slate-900 shadow-sm transition-colors placeholder:text-slate-400 focus:border-brand-600 focus:outline-none focus:ring-2 focus:ring-brand-600/20 disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-500';

  if (status === 'success' && receipt) {
    const segmentLabel =
      AUDIENCE_SEGMENTS.find((item) => item.id === receipt.summary.segment)
        ?.label ?? receipt.summary.segment;

    return (
      <Card variant="elevated" className={cn('p-6 sm:p-8', className)}>
        <div role="status" aria-live="polite" className="py-2">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-clinical-100 text-clinical-700">
              <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
            </div>
            <Badge variant="clinical" className="tabular-nums">
              Referencia: {receipt.referenceId}
            </Badge>
          </div>

          <HeadingTag className="mt-4 font-display text-2xl font-bold text-slate-900">
            Cotización institucional registrada
          </HeadingTag>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Gracias, <strong>{receipt.summary.fullName}</strong>. Recibimos el
            pedido de <strong>{receipt.summary.organization}</strong> (
            {receipt.summary.province}). Si deseás agilizar la respuesta en
            horario comercial, podés escribirnos por WhatsApp citando únicamente
            tu número de referencia (sin exponer tus datos personales en el
            enlace).
          </p>

          <dl className="mt-6 grid gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm sm:grid-cols-2">
            <div>
              <dt className="text-xs font-semibold text-slate-500 uppercase">
                Línea de producto
              </dt>
              <dd className="mt-0.5 font-medium text-slate-900">
                {getProductCategoryLabel(receipt.summary.productCategory)}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold text-slate-500 uppercase">
                Cantidad estimada
              </dt>
              <dd className="mt-0.5 font-medium text-slate-900">
                {getEstimatedQuantityLabel(receipt.summary.estimatedQuantity)}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold text-slate-500 uppercase">
                Segmento y destino
              </dt>
              <dd className="mt-0.5 font-medium text-slate-900">
                {segmentLabel} · {receipt.summary.province}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold text-slate-500 uppercase">
                Motivo
              </dt>
              <dd className="mt-0.5 font-medium text-slate-900">
                {getInquiryTypeLabel(receipt.summary.inquiryType)}
              </dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="text-xs font-semibold text-slate-500 uppercase">
                Detalle del pedido
              </dt>
              <dd className="mt-0.5 text-slate-700">
                {receipt.summary.message}
              </dd>
            </div>
          </dl>

          <div className="mt-6 flex flex-wrap gap-3">
            <LinkButton
              href={buildWhatsappReferenceHref(
                receipt.summary.inquiryType,
                receipt.referenceId
              )}
              variant="primary"
              size="md"
              external
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Seguimiento por WhatsApp
            </LinkButton>
            <Button
              variant="outline"
              size="md"
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(receipt.referenceId);
                  setCopiedReference(true);
                  window.setTimeout(() => setCopiedReference(false), 2500);
                } catch {
                  setCopiedReference(false);
                }
              }}
            >
              {copiedReference ? (
                <>
                  <Check
                    className="h-4 w-4 text-clinical-700"
                    aria-hidden="true"
                  />
                  Referencia copiada
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" aria-hidden="true" />
                  Copiar referencia
                </>
              )}
            </Button>
            <Button
              variant="ghost"
              size="md"
              onClick={() => {
                setCopiedReference(false);
                reset();
              }}
            >
              Enviar nueva cotización
            </Button>
          </div>
        </div>
      </Card>
    );
  }

  return (
    <Card variant="elevated" className={cn('p-6 sm:p-8', className)}>
      <form onSubmit={handleSubmit} noValidate aria-busy={isLoading}>
        <div className="border-b border-slate-100 pb-5">
          <HeadingTag className="font-display text-xl font-bold text-slate-900">
            {heading}
          </HeadingTag>
          <p className="mt-1 text-sm text-slate-600">{subheading}</p>
        </div>

        {/* Visual feedback when prefilled from the B2B Product Catalog */}
        {prefilledProductLabel ? (
          <div
            role="status"
            aria-live="polite"
            className="mt-5 flex items-center justify-between gap-3 rounded-xl border border-clinical-200 bg-clinical-50 px-4 py-3 text-sm text-clinical-800"
          >
            <span className="flex items-center gap-2 font-medium">
              <PackageCheck
                className="h-4 w-4 shrink-0 text-clinical-600"
                aria-hidden="true"
              />
              <span>
                Producto preseleccionado: <strong>{prefilledProductLabel}</strong>
              </span>
            </span>
            <button
              type="button"
              onClick={clearPrefillNotice}
              aria-label="Ocultar aviso de producto preseleccionado"
              className="rounded-lg p-1 text-clinical-700 hover:bg-clinical-100"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        ) : null}

        {/* Explicit error state banner */}
        {status === 'error' && errorMessage ? (
          <div
            role="alert"
            className="mt-5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-900"
          >
            <div className="flex items-start gap-2.5">
              <AlertCircle
                className="mt-0.5 h-4 w-4 shrink-0 text-red-700"
                aria-hidden="true"
              />
              <div className="flex-1">
                <p className="font-semibold">{errorMessage}</p>
                {!hasFieldErrors ? (
                  <div className="mt-3 flex flex-wrap items-center gap-2.5">
                    <Button
                      type="submit"
                      variant="outline"
                      size="sm"
                      className="border-red-300 bg-white text-red-800 hover:bg-red-100/60"
                    >
                      <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                      Reintentar envío
                    </Button>
                    <LinkButton
                      href={SITE_META.whatsappHref}
                      variant="ghost"
                      size="sm"
                      external
                      className="text-red-900 hover:bg-red-100/70"
                    >
                      <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      Escribir por WhatsApp
                    </LinkButton>
                  </div>
                ) : null}
              </div>
            </div>
          </div>
        ) : null}

        {/* Hidden anti-spam honeypot field */}
        <div className="hidden" aria-hidden="true">
          <label htmlFor={`${baseId}-website`}>Sitio web</label>
          <input
            id={`${baseId}-website`}
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={values.website ?? ''}
            onChange={(event) => setFieldValue('website', event.target.value)}
          />
        </div>

        <fieldset disabled={isLoading} className="mt-6 grid gap-5 sm:grid-cols-2">
          <legend className="sr-only">
            Datos institucionales para solicitud de cotización B2B
          </legend>

          <div>
            <label
              htmlFor={`${baseId}-organization`}
              className="block text-sm font-semibold text-slate-900"
            >
              Institución / Hospital / Clínica{' '}
              <span className="text-red-700">*</span>
            </label>
            <input
              id={`${baseId}-organization`}
              name="organization"
              type="text"
              autoComplete="organization"
              required
              value={values.organization}
              onChange={(event) =>
                setFieldValue('organization', event.target.value)
              }
              aria-invalid={Boolean(errors.organization)}
              aria-describedby={
                errors.organization ? `${baseId}-organization-error` : undefined
              }
              placeholder="Ej. Sanatorio del Litoral / Ministerio de Salud"
              className={cn(
                inputBaseClass,
                errors.organization ? 'border-red-500' : 'border-slate-300'
              )}
            />
            {errors.organization ? (
              <p
                id={`${baseId}-organization-error`}
                className="mt-1.5 text-xs font-medium text-red-700"
              >
                {errors.organization}
              </p>
            ) : null}
          </div>

          <div>
            <label
              htmlFor={`${baseId}-segment`}
              className="block text-sm font-semibold text-slate-900"
            >
              Segmento institucional
            </label>
            <select
              id={`${baseId}-segment`}
              name="segment"
              value={values.segment}
              onChange={(event) =>
                setFieldValue(
                  'segment',
                  event.target.value as AudienceSegmentId
                )
              }
              aria-invalid={Boolean(errors.segment)}
              aria-describedby={
                errors.segment ? `${baseId}-segment-error` : undefined
              }
              className={cn(
                inputBaseClass,
                errors.segment ? 'border-red-500' : 'border-slate-300'
              )}
            >
              {AUDIENCE_SEGMENTS.map((segment) => (
                <option key={segment.id} value={segment.id}>
                  {segment.label}
                </option>
              ))}
            </select>
            {errors.segment ? (
              <p
                id={`${baseId}-segment-error`}
                className="mt-1.5 text-xs font-medium text-red-700"
              >
                {errors.segment}
              </p>
            ) : null}
          </div>

          <div>
            <label
              htmlFor={`${baseId}-productCategory`}
              className="block text-sm font-semibold text-slate-900"
            >
              Categoría de producto
            </label>
            <select
              id={`${baseId}-productCategory`}
              name="productCategory"
              value={values.productCategory}
              onChange={(event) =>
                setFieldValue(
                  'productCategory',
                  event.target.value as ProductCategoryId
                )
              }
              aria-invalid={Boolean(errors.productCategory)}
              aria-describedby={
                errors.productCategory
                  ? `${baseId}-productCategory-error`
                  : undefined
              }
              className={cn(
                inputBaseClass,
                errors.productCategory ? 'border-red-500' : 'border-slate-300'
              )}
            >
              {PRODUCT_CATEGORY_OPTIONS.map((option) => (
                <option key={option.id} value={option.id}>
                  {option.label}
                </option>
              ))}
            </select>
            {errors.productCategory ? (
              <p
                id={`${baseId}-productCategory-error`}
                className="mt-1.5 text-xs font-medium text-red-700"
              >
                {errors.productCategory}
              </p>
            ) : null}
          </div>

          <div>
            <label
              htmlFor={`${baseId}-estimatedQuantity`}
              className="block text-sm font-semibold text-slate-900"
            >
              Cantidad estimada
            </label>
            <select
              id={`${baseId}-estimatedQuantity`}
              name="estimatedQuantity"
              value={values.estimatedQuantity}
              onChange={(event) =>
                setFieldValue(
                  'estimatedQuantity',
                  event.target.value as EstimatedQuantityRange
                )
              }
              aria-invalid={Boolean(errors.estimatedQuantity)}
              aria-describedby={
                errors.estimatedQuantity
                  ? `${baseId}-estimatedQuantity-error`
                  : undefined
              }
              className={cn(
                inputBaseClass,
                errors.estimatedQuantity ? 'border-red-500' : 'border-slate-300'
              )}
            >
              {ESTIMATED_QUANTITY_OPTIONS.map((option) => (
                <option key={option.id} value={option.id}>
                  {option.label}
                </option>
              ))}
            </select>
            {errors.estimatedQuantity ? (
              <p
                id={`${baseId}-estimatedQuantity-error`}
                className="mt-1.5 text-xs font-medium text-red-700"
              >
                {errors.estimatedQuantity}
              </p>
            ) : null}
          </div>

          <div>
            <label
              htmlFor={`${baseId}-fullName`}
              className="block text-sm font-semibold text-slate-900"
            >
              Responsable de contacto <span className="text-red-700">*</span>
            </label>
            <input
              id={`${baseId}-fullName`}
              name="fullName"
              type="text"
              autoComplete="name"
              required
              value={values.fullName}
              onChange={(event) => setFieldValue('fullName', event.target.value)}
              aria-invalid={Boolean(errors.fullName)}
              aria-describedby={
                errors.fullName ? `${baseId}-fullName-error` : undefined
              }
              placeholder="Ej. Ing. Martín López / Dra. Laura Gómez"
              className={cn(
                inputBaseClass,
                errors.fullName ? 'border-red-500' : 'border-slate-300'
              )}
            />
            {errors.fullName ? (
              <p
                id={`${baseId}-fullName-error`}
                className="mt-1.5 text-xs font-medium text-red-700"
              >
                {errors.fullName}
              </p>
            ) : null}
          </div>

          <div>
            <label
              htmlFor={`${baseId}-province`}
              className="block text-sm font-semibold text-slate-900"
            >
              Provincia de entrega
            </label>
            <select
              id={`${baseId}-province`}
              name="province"
              value={values.province}
              onChange={(event) => setFieldValue('province', event.target.value)}
              aria-invalid={Boolean(errors.province)}
              aria-describedby={
                errors.province ? `${baseId}-province-error` : undefined
              }
              className={cn(
                inputBaseClass,
                errors.province ? 'border-red-500' : 'border-slate-300'
              )}
            >
              {ARGENTINE_PROVINCES.map((province) => (
                <option key={province} value={province}>
                  {province}
                </option>
              ))}
            </select>
            {errors.province ? (
              <p
                id={`${baseId}-province-error`}
                className="mt-1.5 text-xs font-medium text-red-700"
              >
                {errors.province}
              </p>
            ) : null}
          </div>

          <div>
            <label
              htmlFor={`${baseId}-email`}
              className="block text-sm font-semibold text-slate-900"
            >
              Correo electrónico <span className="text-red-700">*</span>
            </label>
            <input
              id={`${baseId}-email`}
              name="email"
              type="email"
              autoComplete="email"
              required
              value={values.email}
              onChange={(event) => setFieldValue('email', event.target.value)}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={
                errors.email ? `${baseId}-email-error` : undefined
              }
              placeholder="compras@institucion.com.ar"
              className={cn(
                inputBaseClass,
                errors.email ? 'border-red-500' : 'border-slate-300'
              )}
            />
            {errors.email ? (
              <p
                id={`${baseId}-email-error`}
                className="mt-1.5 text-xs font-medium text-red-700"
              >
                {errors.email}
              </p>
            ) : null}
          </div>

          <div>
            <label
              htmlFor={`${baseId}-phone`}
              className="block text-sm font-semibold text-slate-900"
            >
              Teléfono o WhatsApp <span className="text-red-700">*</span>
            </label>
            <input
              id={`${baseId}-phone`}
              name="phone"
              type="tel"
              autoComplete="tel"
              required
              value={values.phone}
              onChange={(event) => setFieldValue('phone', event.target.value)}
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={
                errors.phone ? `${baseId}-phone-error` : undefined
              }
              placeholder="Ej. +54 9 341 ..."
              className={cn(
                inputBaseClass,
                errors.phone ? 'border-red-500' : 'border-slate-300'
              )}
            />
            {errors.phone ? (
              <p
                id={`${baseId}-phone-error`}
                className="mt-1.5 text-xs font-medium text-red-700"
              >
                {errors.phone}
              </p>
            ) : null}
          </div>

          <div className="sm:col-span-2">
            <label
              htmlFor={`${baseId}-inquiryType`}
              className="block text-sm font-semibold text-slate-900"
            >
              Tipo de requerimiento
            </label>
            <select
              id={`${baseId}-inquiryType`}
              name="inquiryType"
              value={values.inquiryType}
              onChange={(event) =>
                setFieldValue('inquiryType', event.target.value as InquiryType)
              }
              aria-invalid={Boolean(errors.inquiryType)}
              aria-describedby={
                errors.inquiryType ? `${baseId}-inquiryType-error` : undefined
              }
              className={cn(
                inputBaseClass,
                errors.inquiryType ? 'border-red-500' : 'border-slate-300'
              )}
            >
              {INQUIRY_TYPE_OPTIONS.map((option) => (
                <option key={option.id} value={option.id}>
                  {option.label} — {option.description}
                </option>
              ))}
            </select>
            {errors.inquiryType ? (
              <p
                id={`${baseId}-inquiryType-error`}
                className="mt-1.5 text-xs font-medium text-red-700"
              >
                {errors.inquiryType}
              </p>
            ) : null}
          </div>

          <div className="sm:col-span-2">
            <label
              htmlFor={`${baseId}-message`}
              className="block text-sm font-semibold text-slate-900"
            >
              Detalle técnico, modelos o medidas solicitadas{' '}
              <span className="text-red-700">*</span>
            </label>
            <textarea
              id={`${baseId}-message`}
              name="message"
              rows={4}
              required
              value={values.message}
              onChange={(event) => setFieldValue('message', event.target.value)}
              aria-invalid={Boolean(errors.message)}
              aria-describedby={
                errors.message ? `${baseId}-message-error` : undefined
              }
              placeholder="Indicá modelos de interés, medidas especiales, terminación (epoxi o acero inoxidable AISI 304) o número de pliego/licitación."
              className={cn(
                inputBaseClass,
                errors.message ? 'border-red-500' : 'border-slate-300'
              )}
            />
            {errors.message ? (
              <p
                id={`${baseId}-message-error`}
                className="mt-1.5 text-xs font-medium text-red-700"
              >
                {errors.message}
              </p>
            ) : null}
          </div>
        </fieldset>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-slate-600">
            Atención directa de planta industrial · Tus datos se tratan con
            confidencialidad.
          </p>
          <Button
            type="submit"
            variant="primary"
            size="lg"
            disabled={isLoading}
            className="min-w-[210px]"
          >
            {isLoading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                Enviando cotización...
              </>
            ) : (
              <>
                <Send className="h-4 w-4" aria-hidden="true" />
                Solicitar cotización
              </>
            )}
          </Button>
        </div>
      </form>
    </Card>
  );
}
