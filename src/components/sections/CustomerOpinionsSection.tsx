'use client';

import { useState } from 'react';
import { Quote, Star } from 'lucide-react';
import type { CustomerOpinion, StarRatingValue } from '@/types/opinion';
import { OpinionForm } from '@/components/forms';
import { Badge, Card, Container, SectionHeading } from '@/components/ui';

const DISPLAY_STARS: readonly StarRatingValue[] = [1, 2, 3, 4, 5];

const INITIAL_OPINIONS: readonly CustomerOpinion[] = [
  {
    id: 'op-seed-1',
    authorName: 'Sanatorio Regional · Área de Compras (Santa Fe)',
    rating: 5,
    comment:
      'Equipamos dos pisos de internación con camas eléctricas y mesas de luz. Destacamos el cumplimiento en la fecha de entrega y la terminación de la pintura epoxi.',
    createdAtLabel: 'Cliente institucional',
  },
  {
    id: 'op-seed-2',
    authorName: 'Centro de Kinesiología Integral (Córdoba)',
    rating: 5,
    comment:
      'Solicitamos camillas de kinesiología con medidas personalizadas y orificio facial. Llegaron perfectamente embaladas y con excelente firmeza estructural.',
    createdAtLabel: 'Envío al interior',
  },
  {
    id: 'op-seed-3',
    authorName: 'Clínica Privada del Norte (Buenos Aires)',
    rating: 5,
    comment:
      'Contratamos el servicio de asistencia técnica para reacondicionar camillas de traslado y carros de curaciones. Respuesta rápida y repuestos directos de fábrica.',
    createdAtLabel: 'Asistencia técnica',
  },
];

function StaticStarRating({ rating }: { rating: StarRatingValue }) {
  return (
    <div
      className="inline-flex items-center gap-0.5"
      aria-label={`Calificación: ${rating} de 5 estrellas`}
    >
      {DISPLAY_STARS.map((star) => (
        <Star
          key={star}
          aria-hidden="true"
          className={
            star <= rating
              ? 'h-4 w-4 fill-amber-400 text-amber-500'
              : 'h-4 w-4 fill-transparent text-slate-300'
          }
        />
      ))}
    </div>
  );
}

export function CustomerOpinionsSection() {
  const [opinions, setOpinions] = useState<CustomerOpinion[]>([
    ...INITIAL_OPINIONS,
  ]);

  const totalCount = opinions.length;
  const averageNumeric =
    totalCount > 0
      ? opinions.reduce((sum, item) => sum + item.rating, 0) / totalCount
      : 5;
  const averageRating = averageNumeric.toFixed(1);
  const roundedAverageStar = Math.max(
    1,
    Math.min(5, Math.round(averageNumeric))
  ) as StarRatingValue;

  const handleOpinionSubmitted = (newOpinion: CustomerOpinion) => {
    setOpinions((prev) => [newOpinion, ...prev]);
  };

  return (
    <section
      id="opiniones"
      aria-labelledby="opiniones-heading"
      className="border-t border-slate-200 bg-surface-canvas py-14 sm:py-16 lg:py-20"
    >
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left column: Rating overview + verified client opinions */}
          <div className="lg:col-span-6">
            <SectionHeading
              id="opiniones-heading"
              eyebrow="Opiniones de Clientes"
              title="Experiencias reales de instituciones y profesionales"
              description="Conocé qué destacan nuestros clientes sobre la fabricación a medida, los envíos a todo el país y nuestro servicio de asistencia técnica."
            />

            {/* Aggregate score summary pill */}
            <div className="mt-6 flex flex-wrap items-center gap-4 rounded-2xl border border-brand-600/25 bg-white p-4 shadow-sm">
              <div className="flex items-baseline gap-1.5">
                <span className="font-display text-3xl font-extrabold text-brand-700 tabular-nums">
                  {averageRating}
                </span>
                <span className="text-sm font-bold text-slate-600">/ 5</span>
              </div>
              <div className="h-8 w-px bg-slate-200" aria-hidden="true" />
              <div>
                <StaticStarRating rating={roundedAverageStar} />
                <p className="mt-0.5 text-xs font-semibold text-slate-700 tabular-nums">
                  Basado en {totalCount}{' '}
                  {totalCount === 1 ? 'opinión registrada' : 'opiniones registradas'}
                </p>
              </div>
            </div>

            {/* Opinions list */}
            <ul className="mt-6 space-y-4">
              {opinions.map((opinion) => (
                <li key={opinion.id}>
                  <Card variant="default" className="p-5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <StaticStarRating rating={opinion.rating} />
                      <Badge variant="clinical">{opinion.createdAtLabel}</Badge>
                    </div>
                    <p className="mt-3 flex items-start gap-2 text-sm leading-relaxed text-slate-800">
                      <Quote
                        className="mt-0.5 h-4 w-4 shrink-0 text-cyanbrand-500"
                        aria-hidden="true"
                      />
                      <span>{opinion.comment}</span>
                    </p>
                    <p className="mt-3 border-t border-slate-100 pt-2.5 text-xs font-bold text-slate-900">
                      {opinion.authorName}
                    </p>
                  </Card>
                </li>
              ))}
            </ul>
          </div>

          {/* Right column: Accessible Opinion & Star Rating Form */}
          <div className="lg:sticky lg:top-28 lg:col-span-6">
            <OpinionForm onOpinionSubmitted={handleOpinionSubmitted} />
          </div>
        </div>
      </Container>
    </section>
  );
}
