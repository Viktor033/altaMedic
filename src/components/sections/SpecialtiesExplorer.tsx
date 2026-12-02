'use client';

import { useState } from 'react';
import { ArrowRight, CheckCircle2, ShieldCheck } from 'lucide-react';
import {
  SPECIALTY_FILTER_TABS,
  SPECIALTY_ITEMS,
} from '@/data/pages-content';
import type { SpecialtyItem } from '@/types/pages';
import { cn } from '@/lib/cn';
import {
  Badge,
  Card,
  ClinicalIcon,
  LinkButton,
} from '@/components/ui';

type FilterCategory = 'todas' | SpecialtyItem['category'];

export function SpecialtiesExplorer() {
  const [selectedCategory, setSelectedCategory] =
    useState<FilterCategory>('todas');

  const filteredItems =
    selectedCategory === 'todas'
      ? SPECIALTY_ITEMS
      : SPECIALTY_ITEMS.filter((item) => item.category === selectedCategory);

  return (
    <div>
      {/* Accessible category filter controls */}
      <div
        role="group"
        aria-label="Filtrar especialidades clínicas"
        className="flex flex-wrap gap-2"
      >
        {SPECIALTY_FILTER_TABS.map((tab) => {
          const isActive = selectedCategory === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              aria-pressed={isActive}
              onClick={() => setSelectedCategory(tab.id)}
              className={cn(
                'min-h-[40px] rounded-xl border px-4 py-2 text-sm font-semibold transition-colors',
                isActive
                  ? 'border-brand-600 bg-brand-600 text-white shadow-sm'
                  : 'border-slate-200 bg-white text-slate-700 hover:border-brand-300 hover:bg-brand-50/50 hover:text-navy-900'
              )}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      <p
        aria-live="polite"
        className="mt-4 text-xs font-medium text-slate-600"
      >
        Mostrando {filteredItems.length}{' '}
        {filteredItems.length === 1
          ? 'área clínica'
          : 'áreas clínicas'}
      </p>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        {filteredItems.map((specialty) => (
          <Card
            key={specialty.id}
            variant="elevated"
            className="flex flex-col justify-between p-6 sm:p-7"
          >
            <div>
              <div className="flex items-start justify-between gap-3">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-700">
                  <ClinicalIcon name={specialty.icon} className="h-6 w-6" />
                </span>
                <Badge variant="clinical">{specialty.categoryLabel}</Badge>
              </div>

              <h3 className="mt-5 font-display text-xl font-bold tracking-tight text-navy-900">
                {specialty.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                {specialty.summary}
              </p>

              <div className="mt-5 border-t border-slate-100 pt-4">
                <h4 className="text-xs font-semibold tracking-wide text-navy-900 uppercase">
                  Equipamiento principal
                </h4>
                <ul className="mt-3 space-y-2">
                  {specialty.equipmentList.map((equipment) => (
                    <li
                      key={equipment}
                      className="flex items-start gap-2 text-sm text-slate-700"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-clinical-700"
                        aria-hidden="true"
                      />
                      <span>{equipment}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5 rounded-xl border border-slate-200/80 bg-slate-50/80 p-3.5">
                <ul className="space-y-1.5 text-xs font-medium text-slate-700">
                  {specialty.standards.map((standard) => (
                    <li key={standard} className="flex items-center gap-2">
                      <ShieldCheck
                        className="h-3.5 w-3.5 shrink-0 text-brand-700"
                        aria-hidden="true"
                      />
                      <span>{standard}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-6 pt-2">
              <LinkButton
                href={`/contacto?sector=${specialty.recommendedSegment}&tipo=${specialty.recommendedInquiryType}`}
                variant="outline"
                size="md"
                className="w-full justify-between"
              >
                <span>Cotizar equipamiento para esta área</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </LinkButton>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
