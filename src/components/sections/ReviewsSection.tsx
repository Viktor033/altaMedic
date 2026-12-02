'use client';

import { useState } from 'react';
import { ShieldCheck, Star } from 'lucide-react';
import { APPROVED_CLIENT_REVIEWS } from '@/data/reviews';
import type { CustomerOpinion, StarRatingValue } from '@/types/opinion';
import { OpinionForm } from '@/components/forms';
import { Container, SectionHeading } from '@/components/ui';
import { OpinionCard } from './OpinionCard';

const DISPLAY_STARS: readonly StarRatingValue[] = [1, 2, 3, 4, 5];

export interface ReviewsSectionProps {
  id?: string;
  eyebrow?: string;
  title?: string;
  description?: string;
}

export function ReviewsSection({
  id = 'opiniones',
  eyebrow = 'Reseñas y Calificaciones B2B',
  title = 'Lo que opinan las instituciones que equipan con Altamedic',
  description = 'Hospitales, sanatorios, clínicas y centros médicos de todo el país comparten su experiencia con nuestras 14 líneas de fabricación, envíos federales y asistencia técnica.',
}: ReviewsSectionProps) {
  const [reviews, setReviews] = useState<CustomerOpinion[]>([
    ...APPROVED_CLIENT_REVIEWS,
  ]);

  const totalCount = reviews.length;
  const averageNumeric =
    totalCount > 0
      ? reviews.reduce((sum, item) => sum + item.rating, 0) / totalCount
      : 5;
  const averageLabel = averageNumeric.toFixed(1);
  const roundedStars = Math.max(
    1,
    Math.min(5, Math.round(averageNumeric))
  ) as StarRatingValue;

  const handleOpinionSubmitted = (newOpinion: CustomerOpinion) => {
    setReviews((prev) => [newOpinion, ...prev]);
  };

  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className="bg-surface-canvas py-14 sm:py-16 lg:py-20"
    >
      <Container>
        {/* Top header + aggregate institutional rating summary */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            id={`${id}-heading`}
            eyebrow={eyebrow}
            title={title}
            description={description}
          />

          <div className="flex shrink-0 flex-wrap items-center gap-4 rounded-2xl border-2 border-brand-600/25 bg-white px-5 py-4 shadow-sm">
            <div className="flex items-baseline gap-1">
              <span className="font-display text-3xl font-extrabold text-brand-700 tabular-nums">
                {averageLabel}
              </span>
              <span className="text-sm font-bold text-slate-600">/ 5</span>
            </div>
            <div className="h-9 w-px bg-slate-200" aria-hidden="true" />
            <div>
              <div
                className="inline-flex items-center gap-0.5"
                aria-label={`Promedio general: ${averageLabel} de 5 estrellas`}
              >
                {DISPLAY_STARS.map((star) => (
                  <Star
                    key={star}
                    aria-hidden="true"
                    className={
                      star <= roundedStars
                        ? 'h-4 w-4 fill-amber-400 text-amber-500'
                        : 'h-4 w-4 fill-transparent text-slate-300'
                    }
                  />
                ))}
              </div>
              <p className="mt-1 flex items-center gap-1.5 text-xs font-bold text-slate-700 tabular-nums">
                <ShieldCheck
                  className="h-3.5 w-3.5 text-clinical-600"
                  aria-hidden="true"
                />
                <span>
                  {totalCount}{' '}
                  {totalCount === 1
                    ? 'reseña aprobada'
                    : 'reseñas aprobadas'}
                </span>
              </p>
            </div>
          </div>
        </div>

        {/* Balanced responsive layout: Approved reviews grid + OpinionForm */}
        <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-7">
            <ul className="grid gap-5 md:grid-cols-2">
              {reviews.map((opinion) => (
                <li key={opinion.id} className="h-full">
                  <OpinionCard opinion={opinion} />
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:sticky lg:top-28 lg:col-span-5">
            <OpinionForm onOpinionSubmitted={handleOpinionSubmitted} />
          </div>
        </div>
      </Container>
    </section>
  );
}
