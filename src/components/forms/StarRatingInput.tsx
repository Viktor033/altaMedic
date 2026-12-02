'use client';

import { useId, useState, type KeyboardEvent } from 'react';
import { Star } from 'lucide-react';
import type { StarRatingValue } from '@/types/opinion';
import { cn } from '@/lib/cn';

const STAR_VALUES: readonly StarRatingValue[] = [1, 2, 3, 4, 5];

const RATING_LABELS: Record<StarRatingValue, string> = {
  1: '1 de 5 — Mejorable',
  2: '2 de 5 — Regular',
  3: '3 de 5 — Bueno',
  4: '4 de 5 — Muy bueno',
  5: '5 de 5 — Excelente',
};

export interface StarRatingInputProps {
  id?: string;
  value: number;
  onChange: (rating: StarRatingValue) => void;
  label?: string;
  error?: string;
  errorId?: string;
  disabled?: boolean;
  required?: boolean;
  className?: string;
}

function isStarRatingValue(val: number): val is StarRatingValue {
  return val >= 1 && val <= 5;
}

/**
 * Accessible 1–5 star rating input with hover preview, keyboard arrow navigation,
 * and high-contrast visual states aligned with Altamedic's brand palette.
 */
export function StarRatingInput({
  id,
  value,
  onChange,
  label = 'Calificación general',
  error,
  errorId,
  disabled = false,
  required = true,
  className,
}: StarRatingInputProps) {
  const generatedId = useId();
  const groupId = id ?? generatedId;
  const labelId = `${groupId}-label`;

  const [hoveredRating, setHoveredRating] = useState<number>(0);

  const previewValue = hoveredRating > 0 ? hoveredRating : value;
  const activeDescription = isStarRatingValue(previewValue)
    ? RATING_LABELS[previewValue]
    : 'Seleccioná de 1 a 5 estrellas';

  const handleKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    star: StarRatingValue
  ) => {
    if (disabled) {
      return;
    }

    let nextStar: StarRatingValue | null = null;

    if (event.key === 'ArrowRight' || event.key === 'ArrowUp') {
      nextStar = (star < 5 ? star + 1 : 5) as StarRatingValue;
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowDown') {
      nextStar = (star > 1 ? star - 1 : 1) as StarRatingValue;
    } else if (event.key === 'Home') {
      nextStar = 1;
    } else if (event.key === 'End') {
      nextStar = 5;
    }

    if (nextStar !== null) {
      event.preventDefault();
      onChange(nextStar);
      const target = document.getElementById(`${groupId}-star-${nextStar}`);
      target?.focus();
    }
  };

  return (
    <div className={cn('w-full', className)}>
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <span
          id={labelId}
          className="block text-sm font-semibold text-slate-900"
        >
          {label}{' '}
          {required ? (
            <span className="text-red-700" aria-hidden="true">
              *
            </span>
          ) : null}
        </span>
        <span
          aria-live="polite"
          className={cn(
            'text-xs font-bold transition-colors',
            previewValue > 0 ? 'text-clinical-700' : 'text-slate-600'
          )}
        >
          {activeDescription}
        </span>
      </div>

      <div
        id={groupId}
        role="radiogroup"
        aria-labelledby={labelId}
        aria-invalid={Boolean(error)}
        aria-describedby={error && errorId ? errorId : undefined}
        aria-required={required}
        onMouseLeave={() => setHoveredRating(0)}
        className={cn(
          'mt-2 inline-flex flex-wrap items-center gap-1.5 rounded-xl border bg-surface-canvas px-3 py-2 transition-colors',
          error ? 'border-red-500 bg-red-50/40' : 'border-slate-300'
        )}
      >
        {STAR_VALUES.map((star) => {
          const isFilled = star <= previewValue;
          const isSelected = value === star;
          const isHoverPreview =
            hoveredRating > 0 && star <= hoveredRating && star > value;

          const tabIndex =
            value === 0 ? (star === 1 ? 0 : -1) : isSelected ? 0 : -1;

          return (
            <button
              key={star}
              id={`${groupId}-star-${star}`}
              type="button"
              role="radio"
              aria-checked={isSelected}
              aria-label={RATING_LABELS[star]}
              tabIndex={disabled ? -1 : tabIndex}
              disabled={disabled}
              onClick={() => onChange(star)}
              onMouseEnter={() => {
                if (!disabled) {
                  setHoveredRating(star);
                }
              }}
              onFocus={() => {
                if (!disabled) {
                  setHoveredRating(0);
                }
              }}
              onKeyDown={(event) => handleKeyDown(event, star)}
              className={cn(
                'group inline-flex h-11 w-11 items-center justify-center rounded-xl transition-transform duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 disabled:cursor-not-allowed disabled:opacity-50',
                !disabled && 'cursor-pointer hover:scale-110 active:scale-95',
                isSelected && 'bg-brand-600/10 ring-1 ring-brand-600/30'
              )}
            >
              <Star
                aria-hidden="true"
                className={cn(
                  'h-7 w-7 transition-colors duration-150',
                  isFilled
                    ? isHoverPreview
                      ? 'fill-cyanbrand-400 text-brand-600'
                      : 'fill-amber-400 text-amber-500'
                    : 'fill-transparent text-slate-400 group-hover:text-brand-600'
                )}
              />
            </button>
          );
        })}
      </div>

      {error ? (
        <p id={errorId} className="mt-1.5 text-xs font-medium text-red-700">
          {error}
        </p>
      ) : null}
    </div>
  );
}
