import { Building2, Calendar, Quote, Star } from 'lucide-react';
import type { CustomerOpinion, StarRatingValue } from '@/types/opinion';
import { cn } from '@/lib/cn';
import { Badge, Card } from '@/components/ui';

const DISPLAY_STARS: readonly StarRatingValue[] = [1, 2, 3, 4, 5];

export interface OpinionCardProps {
  opinion: CustomerOpinion;
  className?: string;
}

/**
 * High-contrast institutional B2B review card displaying 1-5 star rating,
 * organization name, date, category badge, and verified review text.
 */
export function OpinionCard({ opinion, className }: OpinionCardProps) {
  return (
    <Card
      variant="default"
      className={cn(
        'flex h-full flex-col justify-between border-t-4 border-t-brand-600/80 p-5 sm:p-6 hover:border-brand-600 hover:shadow-clinical',
        className
      )}
    >
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div
            className="inline-flex items-center gap-1"
            aria-label={`Calificación: ${opinion.rating} de 5 estrellas`}
          >
            {DISPLAY_STARS.map((star) => (
              <Star
                key={star}
                aria-hidden="true"
                className={
                  star <= opinion.rating
                    ? 'h-4 w-4 fill-amber-400 text-amber-500'
                    : 'h-4 w-4 fill-transparent text-slate-300'
                }
              />
            ))}
            <span className="ml-1 text-xs font-extrabold text-slate-900 tabular-nums">
              {opinion.rating}.0
            </span>
          </div>

          {opinion.categoryTag ? (
            <Badge variant="clinical" className="text-[11px]">
              {opinion.categoryTag}
            </Badge>
          ) : null}
        </div>

        <blockquote className="mt-4 flex items-start gap-2.5 text-sm leading-relaxed text-slate-800">
          <Quote
            className="mt-0.5 h-4 w-4 shrink-0 text-cyanbrand-500"
            aria-hidden="true"
          />
          <p>{opinion.comment}</p>
        </blockquote>
      </div>

      <footer className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 pt-3.5 text-xs">
        <div className="flex min-w-0 items-center gap-2">
          <span
            aria-hidden="true"
            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-700"
          >
            <Building2 className="h-3.5 w-3.5" />
          </span>
          <div className="min-w-0">
            <p className="truncate font-bold text-slate-900">
              {opinion.authorName}
            </p>
            {opinion.organizationLocation ? (
              <p className="truncate text-[11px] font-medium text-slate-600">
                {opinion.organizationLocation}
              </p>
            ) : null}
          </div>
        </div>

        <span className="inline-flex shrink-0 items-center gap-1 font-semibold text-slate-600 tabular-nums">
          <Calendar className="h-3.5 w-3.5 text-clinical-600" aria-hidden="true" />
          <span>{opinion.dateLabel}</span>
        </span>
      </footer>
    </Card>
  );
}
