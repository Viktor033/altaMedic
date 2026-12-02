'use client';

import { useState, type KeyboardEvent } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { AUDIENCE_SEGMENTS } from '@/data/landing-content';
import type { AudienceSegment } from '@/types/landing';
import { cn } from '@/lib/cn';
import {
  Card,
  ClinicalIcon,
  Container,
  LinkButton,
  SectionHeading,
} from '@/components/ui';

export function SegmentsSection() {
  const defaultSegment = AUDIENCE_SEGMENTS[0];
  const [activeId, setActiveId] = useState<AudienceSegment['id']>(
    defaultSegment ? defaultSegment.id : 'hospitales'
  );

  const activeSegment =
    AUDIENCE_SEGMENTS.find((segment) => segment.id === activeId) ??
    defaultSegment;

  if (!activeSegment) {
    return null;
  }

  const handleTabKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    currentIndex: number
  ) => {
    const total = AUDIENCE_SEGMENTS.length;
    let nextIndex: number | null = null;

    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      nextIndex = (currentIndex + 1) % total;
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      nextIndex = (currentIndex - 1 + total) % total;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = total - 1;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      const nextSegment = AUDIENCE_SEGMENTS[nextIndex];
      if (nextSegment) {
        setActiveId(nextSegment.id);
        const targetButton = document.getElementById(`tab-sector-${nextSegment.id}`);
        targetButton?.focus();
      }
    }
  };

  return (
    <section
      id="sectores"
      aria-labelledby="sectores-heading"
      className="bg-surface-canvas py-16 sm:py-20 lg:py-24"
    >
      <Container>
        <SectionHeading
          id="sectores-heading"
          eyebrow="Sectores y Especialidades"
          title="Soluciones pensadas para cada entorno asistencial"
          description="Cada institución tiene protocolos, volúmenes de tránsito y requerimientos normativos propios. Seleccioná tu sector para ver el equipamiento y el soporte recomendado."
        />

        {/* Accessible segment selector tabs */}
        <div
          role="tablist"
          aria-label="Sectores de salud atendidos por Altamedic"
          className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4"
        >
          {AUDIENCE_SEGMENTS.map((segment, index) => {
            const isSelected = segment.id === activeSegment.id;
            return (
              <button
                key={segment.id}
                id={`tab-sector-${segment.id}`}
                role="tab"
                type="button"
                aria-selected={isSelected}
                aria-controls={`panel-sector-${segment.id}`}
                tabIndex={isSelected ? 0 : -1}
                onClick={() => setActiveId(segment.id)}
                onKeyDown={(event) => handleTabKeyDown(event, index)}
                className={cn(
                  'group flex min-h-[68px] items-center gap-3.5 rounded-2xl border p-4 text-left transition-all',
                  isSelected
                    ? 'border-brand-600 bg-brand-600 text-white shadow-clinical'
                    : 'border-slate-200 bg-white text-navy-900 hover:border-brand-300 hover:bg-brand-50/40'
                )}
              >
                <span
                  className={cn(
                    'flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors',
                    isSelected
                      ? 'bg-white/15 text-white'
                      : 'bg-brand-50 text-brand-700 group-hover:bg-brand-100'
                  )}
                >
                  <ClinicalIcon name={segment.icon} className="h-5 w-5" />
                </span>
                <span className="font-display text-sm font-bold leading-snug">
                  {segment.label}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active segment detail panel */}
        <Card
          id={`panel-sector-${activeSegment.id}`}
          role="tabpanel"
          aria-labelledby={`tab-sector-${activeSegment.id}`}
          variant="elevated"
          className="mt-6 p-6 sm:p-8 lg:p-10"
        >
          <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold tracking-wider text-clinical-700 uppercase">
                Enfoque para {activeSegment.shortLabel}
              </p>
              <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-navy-900 sm:text-3xl">
                {activeSegment.headline}
              </h3>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                {activeSegment.description}
              </p>
              <div className="mt-6">
                <LinkButton
                  href={`/contacto?sector=${activeSegment.id}&tipo=${
                    activeSegment.id === 'licitaciones'
                      ? 'licitacion'
                      : 'presupuesto'
                  }`}
                  variant="primary"
                  size="md"
                >
                  {activeSegment.ctaLabel}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </LinkButton>
              </div>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:col-span-7">
              <div className="rounded-2xl border border-slate-200/90 bg-slate-50/80 p-5">
                <h4 className="font-display text-sm font-bold tracking-wide text-navy-900 uppercase">
                  Equipamiento clave
                </h4>
                <ul className="mt-4 space-y-3">
                  {activeSegment.recommendedEquipment.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm leading-snug text-slate-700"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-100 text-brand-700"
                      >
                        <Check className="h-3.5 w-3.5" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-clinical-200/80 bg-clinical-50/50 p-5">
                <h4 className="font-display text-sm font-bold tracking-wide text-clinical-800 uppercase">
                  Beneficios operativos
                </h4>
                <ul className="mt-4 space-y-3">
                  {activeSegment.operationalBenefits.map((benefit) => (
                    <li
                      key={benefit}
                      className="flex items-start gap-2.5 text-sm leading-snug text-slate-700"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-clinical-100 text-clinical-800"
                      >
                        <Check className="h-3.5 w-3.5" />
                      </span>
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Card>
      </Container>
    </section>
  );
}
