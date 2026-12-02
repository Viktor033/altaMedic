'use client';

import { useCallback, useId, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ClipboardList,
  FileSpreadsheet,
  Layers,
  RotateCcw,
  Search,
  X,
} from 'lucide-react';
import {
  CATALOG_CATEGORIES,
  CATALOG_PRODUCTS,
  getCatalogProductById,
} from '@/data/catalog';
import {
  buildTechnicalSpecRows,
  type CatalogProduct,
} from '@/types/catalog';
import type { CatalogCategoryId } from '@/types/landing';
import { dispatchQuotePrefill } from '@/lib/events/quote-prefill';
import { cn } from '@/lib/cn';
import {
  Badge,
  Button,
  Card,
  ClinicalIcon,
  Container,
  LinkButton,
  SectionHeading,
} from '@/components/ui';
import { ProductSpecDrawer } from './ProductSpecDrawer';

type SelectedCatalogFilter = 'todas' | CatalogCategoryId;

export interface ProductCatalogSectionProps {
  initialCategory?: SelectedCatalogFilter;
  initialProductId?: string;
  quoteMode?: 'prefill-inline' | 'navigate-contact';
  showSearch?: boolean;
  compactOnHome?: boolean;
  hideHeading?: boolean;
}

export function ProductCatalogSection({
  initialCategory = 'todas',
  initialProductId,
  quoteMode = 'prefill-inline',
  showSearch = false,
  compactOnHome = false,
  hideHeading = false,
}: ProductCatalogSectionProps) {
  const searchInputId = useId();
  const [selectedCategory, setSelectedCategory] =
    useState<SelectedCatalogFilter>(initialCategory);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeProduct, setActiveProduct] = useState<CatalogProduct | null>(
    () => getCatalogProductById(initialProductId) ?? null
  );
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredProducts = useMemo(() => {
    const base =
      selectedCategory === 'todas'
        ? CATALOG_PRODUCTS
        : CATALOG_PRODUCTS.filter(
            (product) => product.category === selectedCategory
          );

    const searched = normalizedQuery
      ? base.filter(
          (product) =>
            product.name.toLowerCase().includes(normalizedQuery) ||
            product.categoryLabel.toLowerCase().includes(normalizedQuery) ||
            product.summary.toLowerCase().includes(normalizedQuery) ||
            product.code.toLowerCase().includes(normalizedQuery) ||
            product.features.some((feature) =>
              feature.toLowerCase().includes(normalizedQuery)
            )
        )
      : base;

    if (
      compactOnHome &&
      selectedCategory === 'todas' &&
      normalizedQuery.length === 0
    ) {
      return searched.filter((product) => product.featured);
    }

    return searched;
  }, [selectedCategory, normalizedQuery, compactOnHome]);

  const scrollToContactForm = () => {
    const contactSection = document.getElementById('contacto');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleCloseDrawer = useCallback(() => {
    setActiveProduct(null);
    window.requestAnimationFrame(() => {
      lastTriggerRef.current?.focus();
    });
  }, []);

  const handleQuoteProduct = (product: CatalogProduct) => {
    setActiveProduct(null);
    dispatchQuotePrefill({
      productCategory: product.category,
      productName: product.name,
      productCode: product.code,
      inquiryType: 'presupuesto',
    });
    scrollToContactForm();
  };

  const handleQuoteTender = () => {
    dispatchQuotePrefill({
      productCategory: 'proyecto-integral',
      productName: 'Equipamiento integral / diseño personalizado',
      segment: 'licitaciones',
      inquiryType: 'licitacion',
    });
    scrollToContactForm();
  };

  const buildProductContactHref = (product: CatalogProduct): string => {
    const params = new URLSearchParams({
      categoria: product.category,
      producto: `${product.name} (${product.code})`,
      tipo: 'presupuesto',
    });
    return `/contacto?${params.toString()}`;
  };

  return (
    <section
      id="catalogo"
      aria-labelledby={hideHeading ? undefined : 'catalogo-heading'}
      aria-label={
        hideHeading
          ? 'Catálogo de 14 categorías de productos hospitalarios Altamedic'
          : undefined
      }
      className="border-y border-slate-200 bg-white py-14 sm:py-16 lg:py-20"
    >
      <Container>
        {!hideHeading ? (
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              id="catalogo-heading"
              eyebrow="Catálogo Real · 14 Categorías de Fábrica"
              title="Amoblamiento hospitalario con fichas técnicas detalladas"
              description="Filtrá entre nuestras 14 categorías de fabricación propia, inspeccioná peso, carga dinámica, dimensiones y alturas en cada ficha técnica y solicitá presupuesto en un clic."
            />
            <div className="flex shrink-0 flex-wrap gap-2.5">
              <LinkButton href="/productos" variant="outline" size="md">
                Ver catálogo completo ({CATALOG_PRODUCTS.length} equipos)
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </LinkButton>
            </div>
          </div>
        ) : null}

        {/* Search input on /productos */}
        {showSearch ? (
          <div className="mb-6 max-w-xl">
            <label htmlFor={searchInputId} className="sr-only">
              Buscar productos, características o categorías del catálogo
            </label>
            <div className="relative">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500"
                aria-hidden="true"
              />
              <input
                id={searchInputId}
                type="search"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder="Buscar por modelo, categoría o código (ej. Style, Parto, O2, Biombo, AM-CE10)..."
                className="block w-full rounded-xl border-2 border-slate-300 bg-white py-3 pl-10 pr-10 text-sm font-medium text-slate-900 shadow-sm placeholder:text-slate-500 focus:border-brand-600 focus:outline-none focus:ring-2 focus:ring-brand-600/20"
              />
              {searchQuery ? (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Limpiar búsqueda de catálogo"
                  className="absolute right-2.5 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-lg text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              ) : null}
            </div>
          </div>
        ) : null}

        {/* High-contrast 14-category filter bar */}
        <div
          role="group"
          aria-label="Filtrar catálogo por las 14 categorías de amoblamiento hospitalario"
          className={cn('flex flex-wrap gap-2', !hideHeading && 'mt-8')}
        >
          <button
            type="button"
            aria-pressed={selectedCategory === 'todas'}
            onClick={() => setSelectedCategory('todas')}
            className={cn(
              'inline-flex min-h-[40px] items-center gap-2 rounded-xl border-2 px-3.5 py-1.5 text-sm font-bold transition-colors',
              selectedCategory === 'todas'
                ? 'border-brand-600 bg-brand-600 text-white shadow-sm'
                : 'border-slate-300 bg-white text-slate-900 hover:border-brand-600 hover:bg-brand-50 hover:text-brand-800'
            )}
          >
            <span>
              {compactOnHome
                ? 'Destacados (6 de 14 líneas)'
                : `Todas (${CATALOG_PRODUCTS.length})`}
            </span>
          </button>

          {CATALOG_CATEGORIES.map((category) => {
            const isActive = selectedCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => setSelectedCategory(category.id)}
                className={cn(
                  'inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border-2 px-3.5 py-1.5 text-sm font-semibold transition-colors',
                  isActive
                    ? 'border-brand-600 bg-brand-600 text-white shadow-sm'
                    : 'border-slate-300 bg-white text-slate-900 hover:border-brand-600 hover:bg-brand-50 hover:text-brand-800'
                )}
              >
                <span>{category.label}</span>
              </button>
            );
          })}
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-slate-700">
          <p aria-live="polite">
            Mostrando {filteredProducts.length}{' '}
            {filteredProducts.length === 1 ? 'equipo' : 'equipos'} con ficha
            técnica disponible
          </p>
          {selectedCategory !== 'todas' || searchQuery ? (
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('todas');
                setSearchQuery('');
              }}
              className="inline-flex items-center gap-1 text-brand-700 underline-offset-2 hover:underline"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Restablecer filtro
            </button>
          ) : null}
        </div>

        {/* Empty state */}
        {filteredProducts.length === 0 ? (
          <Card variant="default" className="mt-6 p-8 text-center">
            <p className="font-display text-lg font-bold text-slate-900">
              No encontramos modelos que coincidan con &ldquo;{searchQuery}&rdquo;
            </p>
            <p className="mt-2 text-sm text-slate-700">
              Fabricamos diseños personalizados bajo pedido. Restablecé los
              filtros o consultanos directamente por tu especificación.
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-3">
              <Button
                variant="outline"
                size="md"
                onClick={() => {
                  setSelectedCategory('todas');
                  setSearchQuery('');
                }}
              >
                Ver todo el catálogo
              </Button>
              <LinkButton
                href="/contacto?tipo=diseno-medida"
                variant="primary"
                size="md"
              >
                Consultar diseño personalizado
              </LinkButton>
            </div>
          </Card>
        ) : (
          <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product) => {
              const previewSpecs = buildTechnicalSpecRows(
                product.technicalSpecs
              ).slice(0, 3);
              const previewFeatures = product.features.slice(0, 2);

              return (
                <Card
                  key={product.id}
                  variant="default"
                  className="flex flex-col justify-between overflow-hidden border-slate-300 hover:border-brand-600 hover:shadow-clinical"
                >
                  <div>
                    {/* High-contrast brand header band */}
                    <div className="border-b border-slate-200 bg-brand-900 px-5 py-4 text-white">
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-3 min-w-0">
                          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-gradient text-white ring-1 ring-white/25">
                            <ClinicalIcon
                              name={product.icon}
                              className="h-5 w-5"
                            />
                          </span>
                          <div className="min-w-0">
                            <span className="block font-mono text-[11px] font-bold tracking-wider text-cyanbrand-300 uppercase">
                              {product.code}
                            </span>
                            <span className="block truncate text-xs font-bold text-clinical-300">
                              {product.categoryLabel}
                            </span>
                          </div>
                        </div>
                        {product.badge ? (
                          <Badge variant="dark" className="shrink-0">
                            {product.badge}
                          </Badge>
                        ) : null}
                      </div>
                    </div>

                    <div className="p-6">
                      <h3 className="font-display text-lg font-bold leading-snug text-slate-900">
                        {product.name}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-700">
                        {product.summary}
                      </p>

                      {/* Responsive key specs preview (wraps safely without clipping) */}
                      <dl className="mt-4 divide-y divide-slate-200 rounded-xl border border-slate-300/90 bg-surface-canvas px-3.5 py-1 text-xs">
                        {previewSpecs.map((spec) => (
                          <div
                            key={spec.key}
                            className="flex flex-col gap-0.5 py-2 sm:flex-row sm:items-start sm:justify-between sm:gap-3"
                          >
                            <dt className="shrink-0 font-bold text-slate-700">
                              {spec.label}
                            </dt>
                            <dd className="break-words font-semibold text-slate-900 tabular-nums sm:text-right">
                              {spec.value}
                            </dd>
                          </div>
                        ))}
                      </dl>

                      <ul className="mt-4 space-y-1.5">
                        {previewFeatures.map((feature) => (
                          <li
                            key={feature}
                            className="flex items-start gap-2 text-xs font-semibold text-slate-800"
                          >
                            <CheckCircle2
                              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-clinical-600"
                              aria-hidden="true"
                            />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Dual CTA footer: Technical Spec Sheet + Quote */}
                  <div className="grid grid-cols-2 gap-2.5 border-t border-slate-200 bg-surface-canvas px-5 py-4">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={(event) => {
                        lastTriggerRef.current = event.currentTarget;
                        setActiveProduct(product);
                      }}
                      className="w-full"
                    >
                      <ClipboardList className="h-4 w-4" aria-hidden="true" />
                      <span>Ficha técnica</span>
                    </Button>

                    {quoteMode === 'prefill-inline' ? (
                      <Button
                        variant="primary"
                        size="sm"
                        onClick={() => handleQuoteProduct(product)}
                        className="w-full"
                      >
                        <span>Cotizar</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Button>
                    ) : (
                      <LinkButton
                        href={buildProductContactHref(product)}
                        variant="primary"
                        size="sm"
                        className="w-full"
                      >
                        <span>Cotizar</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </LinkButton>
                    )}
                  </div>
                </Card>
              );
            })}
          </div>
        )}

        {/* Custom designs & tenders banner */}
        <div className="mt-10 overflow-hidden rounded-2xl border-2 border-brand-600 bg-brand-gradient p-6 text-white shadow-clinical sm:p-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/15 px-3 py-1 text-xs font-bold text-white">
                <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                Diseños Personalizados y Licitaciones
              </div>
              <h3 className="mt-3 font-display text-2xl font-bold tracking-tight">
                ¿Necesitás medidas especiales o fichas para pliego licitatorio?
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-100 sm:text-base">
                Adaptamos cualquiera de nuestras 14 categorías o desarrollamos
                unidades según requerimientos técnicos, con envíos a todo el
                país y asistencia técnica directa.
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-3">
              {quoteMode === 'prefill-inline' ? (
                <Button variant="inverted" size="lg" onClick={handleQuoteTender}>
                  <FileSpreadsheet className="h-4 w-4" aria-hidden="true" />
                  Cotizar proyecto integral
                </Button>
              ) : (
                <LinkButton
                  href="/contacto?categoria=proyecto-integral&tipo=diseno-medida"
                  variant="inverted"
                  size="lg"
                >
                  <FileSpreadsheet className="h-4 w-4" aria-hidden="true" />
                  Cotizar proyecto integral
                </LinkButton>
              )}
            </div>
          </div>
        </div>
      </Container>

      {/* Accessible technical specification drawer */}
      <ProductSpecDrawer
        product={activeProduct}
        onClose={handleCloseDrawer}
        onQuoteInline={
          quoteMode === 'prefill-inline' ? handleQuoteProduct : undefined
        }
        quoteHref={
          quoteMode === 'navigate-contact' && activeProduct
            ? buildProductContactHref(activeProduct)
            : undefined
        }
      />
    </section>
  );
}
