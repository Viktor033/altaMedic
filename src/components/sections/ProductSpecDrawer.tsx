'use client';

import { useEffect, useRef } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ClipboardList,
  Info,
  MessageCircle,
  X,
} from 'lucide-react';
import { SITE_META } from '@/data/landing-content';
import {
  buildTechnicalSpecRows,
  type CatalogProduct,
} from '@/types/catalog';
import { Badge, Button, ClinicalIcon, LinkButton } from '@/components/ui';

export interface ProductSpecDrawerProps {
  product: CatalogProduct | null;
  onClose: () => void;
  onQuoteInline?: (product: CatalogProduct) => void;
  quoteHref?: string;
}

export function ProductSpecDrawer({
  product,
  onClose,
  onQuoteInline,
  quoteHref,
}: ProductSpecDrawerProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!product) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    // Move keyboard focus into the dialog for screen-reader and keyboard users
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [product, onClose]);

  if (!product) {
    return null;
  }

  const specRows = buildTechnicalSpecRows(product.technicalSpecs);
  const quickHighlights: Array<{ label: string; value: string }> = [];

  if (product.technicalSpecs.dynamicLoad) {
    quickHighlights.push({
      label: 'Carga dinámica',
      value: product.technicalSpecs.dynamicLoad,
    });
  }
  if (product.technicalSpecs.minHeight && product.technicalSpecs.maxHeight) {
    quickHighlights.push({
      label: 'Altura regulable',
      value: `${product.technicalSpecs.minHeight} – ${product.technicalSpecs.maxHeight}`,
    });
  } else if (product.technicalSpecs.fixedHeight) {
    quickHighlights.push({
      label: 'Altura',
      value: product.technicalSpecs.fixedHeight,
    });
  }
  if (product.technicalSpecs.weight) {
    quickHighlights.push({
      label: 'Peso aprox.',
      value: product.technicalSpecs.weight,
    });
  }

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-spec-drawer-title"
    >
      {/* Backdrop */}
      <div
        aria-hidden="true"
        onClick={onClose}
        className="fixed inset-0 bg-slate-900/65 backdrop-blur-[2px]"
      />

      {/* Drawer panel */}
      <div className="relative z-10 flex h-full w-full max-w-2xl flex-col bg-white shadow-2xl">
        {/* Sticky high-contrast drawer header */}
        <div className="flex items-start justify-between gap-4 border-b-2 border-brand-600 bg-brand-900 px-5 py-5 text-white sm:px-7">
          <div className="flex items-start gap-3.5 min-w-0">
            <span className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-gradient text-white ring-1 ring-white/25">
              <ClinicalIcon name={product.icon} className="h-5 w-5" />
            </span>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-xs font-bold tracking-wider text-cyanbrand-300 uppercase">
                  {product.code}
                </span>
                <span aria-hidden="true" className="text-brand-400">
                  ·
                </span>
                <span className="text-xs font-bold text-clinical-300">
                  {product.categoryLabel}
                </span>
                {product.badge ? (
                  <Badge variant="dark" className="py-0.5 text-[11px]">
                    {product.badge}
                  </Badge>
                ) : null}
              </div>
              <h2
                id="product-spec-drawer-title"
                className="mt-1.5 font-display text-xl font-extrabold leading-snug text-white sm:text-2xl"
              >
                {product.name}
              </h2>
            </div>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Cerrar ficha técnica"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/25 bg-white/10 text-white transition-colors hover:bg-white/20 focus-visible:outline-white"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Scrollable body */}
        <div className="flex-1 overflow-y-auto px-5 py-6 sm:px-7">
          <p className="text-sm leading-relaxed text-slate-700 sm:text-base">
            {product.summary}
          </p>

          {/* Key technical KPI chips */}
          {quickHighlights.length > 0 ? (
            <dl className="mt-5 grid gap-3 sm:grid-cols-3">
              {quickHighlights.map((item) => (
                <div
                  key={item.label}
                  className="rounded-xl border border-slate-300 bg-surface-canvas p-3.5"
                >
                  <dt className="text-[11px] font-bold tracking-wide text-clinical-700 uppercase">
                    {item.label}
                  </dt>
                  <dd className="mt-1 font-display text-sm font-extrabold text-slate-900 tabular-nums">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          ) : null}

          {/* Responsive technical specifications table (stacks cleanly on narrow screens; never clips horizontally) */}
          <section
            aria-labelledby="spec-table-heading"
            className="mt-7"
          >
            <div className="flex items-center gap-2">
              <ClipboardList
                className="h-4 w-4 text-brand-700"
                aria-hidden="true"
              />
              <h3
                id="spec-table-heading"
                className="font-display text-sm font-extrabold tracking-wide text-slate-900 uppercase"
              >
                Especificaciones técnicas
              </h3>
            </div>

            <div className="mt-3 overflow-hidden rounded-xl border border-slate-300">
              <table className="w-full border-collapse text-left text-sm">
                <caption className="sr-only">
                  Tabla de especificaciones técnicas de {product.name}
                </caption>
                <tbody className="divide-y divide-slate-200">
                  {specRows.map((row) => (
                    <tr
                      key={row.key}
                      className="block odd:bg-white even:bg-surface-canvas sm:table-row"
                    >
                      <th
                        scope="row"
                        className="block px-4 pt-3 pb-1 text-xs font-bold tracking-wide text-slate-700 uppercase sm:table-cell sm:w-[40%] sm:py-3 sm:text-sm sm:normal-case sm:tracking-normal"
                      >
                        {row.label}
                      </th>
                      <td className="block break-words px-4 pt-0 pb-3 text-sm font-semibold text-slate-900 tabular-nums sm:table-cell sm:py-3">
                        {row.value}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Constructive & clinical features */}
          <section
            aria-labelledby="spec-features-heading"
            className="mt-7"
          >
            <h3
              id="spec-features-heading"
              className="font-display text-sm font-extrabold tracking-wide text-slate-900 uppercase"
            >
              Características principales
            </h3>
            <ul className="mt-3 space-y-2.5">
              {product.features.map((feature) => (
                <li
                  key={feature}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-800"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-clinical-600"
                    aria-hidden="true"
                  />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Optional variants, notes & accessories */}
          {product.optionalNotes && product.optionalNotes.length > 0 ? (
            <section
              aria-labelledby="spec-notes-heading"
              className="mt-7 rounded-2xl border border-brand-600/30 bg-brand-50/60 p-4 sm:p-5"
            >
              <div className="flex items-center gap-2">
                <Info
                  className="h-4 w-4 shrink-0 text-brand-700"
                  aria-hidden="true"
                />
                <h3
                  id="spec-notes-heading"
                  className="font-display text-sm font-extrabold tracking-wide text-brand-900 uppercase"
                >
                  Variantes, accesorios y diseños a medida
                </h3>
              </div>
              <ul className="mt-3 space-y-2 text-sm text-slate-800">
                {product.optionalNotes.map((note) => (
                  <li key={note} className="flex items-start gap-2">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-600"
                    />
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}
        </div>

        {/* Sticky action footer */}
        <div className="border-t-2 border-slate-200 bg-surface-canvas px-5 py-4 sm:px-7">
          <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
            <LinkButton
              href={SITE_META.whatsappHref}
              variant="outline"
              size="md"
              external
              className="border-clinical-600 text-clinical-800 hover:bg-clinical-600 hover:text-white"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Consultar por WhatsApp
            </LinkButton>

            {onQuoteInline ? (
              <Button
                variant="primary"
                size="md"
                onClick={() => onQuoteInline(product)}
                className="sm:min-w-[210px]"
              >
                <span>Cotizar este producto</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            ) : quoteHref ? (
              <LinkButton
                href={quoteHref}
                variant="primary"
                size="md"
                className="sm:min-w-[210px]"
              >
                <span>Cotizar este producto</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </LinkButton>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}
