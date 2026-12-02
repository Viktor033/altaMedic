'use client';

import { useId, useMemo, useState } from 'react';
import { ChevronDown, RotateCcw, Search, X } from 'lucide-react';
import { FAQ_CATEGORIES, FAQ_ITEMS } from '@/data/pages-content';
import type { FaqCategoryId } from '@/types/pages';
import { cn } from '@/lib/cn';
import { Badge, Button, Card, LinkButton } from '@/components/ui';

type SelectedCategory = 'todas' | FaqCategoryId;

export function FaqAccordion() {
  const searchId = useId();
  const [selectedCategory, setSelectedCategory] =
    useState<SelectedCategory>('todas');
  const [searchQuery, setSearchQuery] = useState('');
  const [openItemId, setOpenItemId] = useState<string | null>(
    FAQ_ITEMS[0]?.id ?? null
  );

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredItems = useMemo(() => {
    return FAQ_ITEMS.filter((item) => {
      const matchesCategory =
        selectedCategory === 'todas' || item.category === selectedCategory;
      if (!matchesCategory) {
        return false;
      }
      if (!normalizedQuery) {
        return true;
      }
      return (
        item.question.toLowerCase().includes(normalizedQuery) ||
        item.answer.toLowerCase().includes(normalizedQuery)
      );
    });
  }, [selectedCategory, normalizedQuery]);

  const categoryLabels = useMemo(() => {
    return new Map(FAQ_CATEGORIES.map((cat) => [cat.id, cat.label]));
  }, []);

  const handleResetFilters = () => {
    setSelectedCategory('todas');
    setSearchQuery('');
    setOpenItemId(FAQ_ITEMS[0]?.id ?? null);
  };

  return (
    <div>
      {/* Search + category filters */}
      <div className="space-y-4">
        <div className="relative">
          <label htmlFor={searchId} className="sr-only">
            Buscar en preguntas frecuentes
          </label>
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <input
            id={searchId}
            type="search"
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            placeholder="Buscar por palabra clave (ej. ANMAT, envíos, reparación, camas eléctricas)..."
            className="block w-full rounded-xl border border-slate-300 bg-white py-3 pl-10 pr-10 text-sm text-navy-900 shadow-sm placeholder:text-slate-400 focus:border-brand-600 focus:outline-none focus:ring-2 focus:ring-brand-600/20"
          />
          {searchQuery ? (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Limpiar búsqueda"
              className="absolute right-2.5 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-navy-900"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          ) : null}
        </div>

        <div
          role="group"
          aria-label="Filtrar preguntas por categoría"
          className="flex flex-wrap gap-2"
        >
          <button
            type="button"
            aria-pressed={selectedCategory === 'todas'}
            onClick={() => setSelectedCategory('todas')}
            className={cn(
              'min-h-[38px] rounded-xl border px-3.5 py-1.5 text-sm font-semibold transition-colors',
              selectedCategory === 'todas'
                ? 'border-brand-600 bg-brand-600 text-white shadow-sm'
                : 'border-slate-200 bg-white text-slate-700 hover:border-brand-300 hover:bg-brand-50/50 hover:text-navy-900'
            )}
          >
            Todas ({FAQ_ITEMS.length})
          </button>
          {FAQ_CATEGORIES.map((category) => {
            const isActive = selectedCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => setSelectedCategory(category.id)}
                className={cn(
                  'min-h-[38px] rounded-xl border px-3.5 py-1.5 text-sm font-semibold transition-colors',
                  isActive
                    ? 'border-brand-600 bg-brand-600 text-white shadow-sm'
                    : 'border-slate-200 bg-white text-slate-700 hover:border-brand-300 hover:bg-brand-50/50 hover:text-navy-900'
                )}
              >
                {category.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Live result count announcement */}
      <p
        aria-live="polite"
        className="mt-5 text-xs font-medium text-slate-600"
      >
        {filteredItems.length === 0
          ? 'No se encontraron preguntas que coincidan con el filtro aplicado.'
          : `Mostrando ${filteredItems.length} ${
              filteredItems.length === 1 ? 'pregunta frecuente' : 'preguntas frecuentes'
            }.`}
      </p>

      {/* Accordion list or empty state */}
      {filteredItems.length === 0 ? (
        <Card variant="default" className="mt-4 p-8 text-center">
          <p className="font-display text-lg font-bold text-navy-900">
            No encontramos coincidencias para &ldquo;{searchQuery}&rdquo;
          </p>
          <p className="mt-2 text-sm text-slate-600">
            Probá con otro término, restablecé los filtros o enviá tu consulta
            directamente a nuestro equipo técnico.
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <Button variant="outline" size="md" onClick={handleResetFilters}>
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              Restablecer filtros
            </Button>
            <LinkButton href="/contacto?tipo=consulta-general" variant="primary" size="md">
              Hacer una consulta directa
            </LinkButton>
          </div>
        </Card>
      ) : (
        <div className="mt-4 space-y-3">
          {filteredItems.map((item) => {
            const isOpen = openItemId === item.id;
            const panelId = `faq-panel-${item.id}`;
            const buttonId = `faq-trigger-${item.id}`;
            const categoryLabel =
              categoryLabels.get(item.category) ?? item.category;

            return (
              <Card
                key={item.id}
                variant="default"
                className={cn(
                  'overflow-hidden transition-colors',
                  isOpen && 'border-brand-300 shadow-clinical'
                )}
              >
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() =>
                      setOpenItemId((prev) =>
                        prev === item.id ? null : item.id
                      )
                    }
                    className="flex w-full items-start justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-slate-50/80 sm:px-6 sm:py-5"
                  >
                    <span className="space-y-1.5">
                      <Badge variant="neutral" className="text-[11px]">
                        {categoryLabel}
                      </Badge>
                      <span className="block font-display text-base font-bold text-navy-900 sm:text-lg">
                        {item.question}
                      </span>
                    </span>
                    <span
                      aria-hidden="true"
                      className={cn(
                        'mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition-transform duration-200',
                        isOpen && 'rotate-180 border-brand-200 bg-brand-50 text-brand-700'
                      )}
                    >
                      <ChevronDown className="h-4 w-4" />
                    </span>
                  </button>
                </h3>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  hidden={!isOpen}
                  className="border-t border-slate-100 bg-slate-50/50 px-5 py-4 text-sm leading-relaxed text-slate-700 sm:px-6 sm:py-5 sm:text-base"
                >
                  {item.answer}
                </div>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
