'use client';

import { useId, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  MessageSquarePlus,
  Send,
} from 'lucide-react';
import type {
  CustomerOpinion,
  OpinionFieldErrors,
  OpinionFormValues,
  StarRatingValue,
} from '@/types/opinion';
import { cn } from '@/lib/cn';
import { Button, Card } from '@/components/ui';
import { StarRatingInput } from './StarRatingInput';

const MAX_COMMENT_LENGTH = 600;

const INITIAL_VALUES: OpinionFormValues = {
  authorName: '',
  rating: 0,
  comment: '',
};

function validateOpinionForm(values: OpinionFormValues): OpinionFieldErrors {
  const errors: OpinionFieldErrors = {};

  if (values.authorName.trim().length < 2) {
    errors.authorName = 'Ingresá tu nombre o el de tu institución / empresa.';
  } else if (values.authorName.trim().length > 100) {
    errors.authorName = 'El nombre no puede superar los 100 caracteres.';
  }

  if (values.rating < 1 || values.rating > 5) {
    errors.rating = 'Seleccioná una calificación de 1 a 5 estrellas.';
  }

  if (values.comment.trim().length < 10) {
    errors.comment =
      'Escribí un breve comentario sobre tu experiencia (mínimo 10 caracteres).';
  } else if (values.comment.trim().length > MAX_COMMENT_LENGTH) {
    errors.comment = `El comentario no puede superar los ${MAX_COMMENT_LENGTH} caracteres.`;
  }

  return errors;
}

function formatCurrentReviewDate(): string {
  const formatted = new Intl.DateTimeFormat('es-AR', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(new Date());

  return formatted.replace(/\./g, '');
}

async function submitOpinionMock(
  values: OpinionFormValues
): Promise<CustomerOpinion> {
  // Simulated network latency for a responsive B2B submission UX
  await new Promise((resolve) => window.setTimeout(resolve, 350));

  const createdOpinion: CustomerOpinion = {
    id: `op-${Date.now()}`,
    authorName: values.authorName.trim(),
    categoryTag: 'Opinión verificada',
    rating: values.rating as StarRatingValue,
    comment: values.comment.trim(),
    dateLabel: formatCurrentReviewDate(),
  };

  console.info('[Altamedic Opinion Submitted]', {
    id: createdOpinion.id,
    authorName: createdOpinion.authorName,
    rating: createdOpinion.rating,
    comment: createdOpinion.comment,
  });

  return createdOpinion;
}

export interface OpinionFormProps {
  onOpinionSubmitted?: (opinion: CustomerOpinion) => void;
  headingAs?: 'h2' | 'h3';
  className?: string;
}

export function OpinionForm({
  onOpinionSubmitted,
  headingAs = 'h3',
  className,
}: OpinionFormProps) {
  const baseId = useId();
  const HeadingTag = headingAs;

  const [values, setValues] = useState<OpinionFormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<OpinionFieldErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedNotice, setSubmittedNotice] = useState<string | null>(null);

  const clearError = (field: keyof OpinionFormValues) => {
    setErrors((prev) => {
      if (!prev[field]) {
        return prev;
      }
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmittedNotice(null);

    const validationErrors = validateOpinionForm(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      if (validationErrors.authorName) {
        document.getElementById(`${baseId}-authorName`)?.focus();
      } else if (validationErrors.rating) {
        document.getElementById(`${baseId}-rating-star-1`)?.focus();
      } else if (validationErrors.comment) {
        document.getElementById(`${baseId}-comment`)?.focus();
      }
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    try {
      const savedOpinion = await submitOpinionMock(values);
      onOpinionSubmitted?.(savedOpinion);
      setValues(INITIAL_VALUES);
      setSubmittedNotice(
        `¡Gracias, ${savedOpinion.authorName}! Registramos tu calificación de ${savedOpinion.rating} ${
          savedOpinion.rating === 1 ? 'estrella' : 'estrellas'
        }.`
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputBaseClass =
    'mt-1.5 block w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-slate-900 shadow-sm transition-colors placeholder:text-slate-400 focus:border-brand-600 focus:outline-none focus:ring-2 focus:ring-brand-600/20 disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-500';

  return (
    <Card
      variant="elevated"
      className={cn('border-t-4 border-t-clinical-600 p-6 sm:p-8', className)}
    >
      <form onSubmit={handleSubmit} noValidate aria-busy={isSubmitting}>
        <div className="flex items-start gap-3 border-b border-slate-200 pb-5">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-gradient text-white shadow-sm">
            <MessageSquarePlus className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <HeadingTag className="font-display text-xl font-bold text-slate-900">
              Compartí tu experiencia con Altamedic
            </HeadingTag>
            <p className="mt-1 text-sm text-slate-600">
              Tu opinión sobre nuestros equipos, diseños a medida, envíos o
              asistencia técnica nos ayuda a mejorar día a día.
            </p>
          </div>
        </div>

        {submittedNotice ? (
          <div
            role="status"
            aria-live="polite"
            className="mt-5 flex items-start gap-2.5 rounded-xl border border-clinical-600/35 bg-clinical-50 p-4 text-sm font-semibold text-clinical-800"
          >
            <CheckCircle2
              className="mt-0.5 h-4 w-4 shrink-0 text-clinical-600"
              aria-hidden="true"
            />
            <span>{submittedNotice}</span>
          </div>
        ) : null}

        {Object.keys(errors).length > 0 ? (
          <div
            role="alert"
            className="mt-5 flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 p-3.5 text-sm font-semibold text-red-900"
          >
            <AlertCircle
              className="mt-0.5 h-4 w-4 shrink-0 text-red-700"
              aria-hidden="true"
            />
            <span>
              Revisá los campos señalados para publicar tu calificación.
            </span>
          </div>
        ) : null}

        <fieldset disabled={isSubmitting} className="mt-6 space-y-5">
          <legend className="sr-only">
            Formulario de opinión y calificación con estrellas
          </legend>

          <div>
            <label
              htmlFor={`${baseId}-authorName`}
              className="block text-sm font-semibold text-slate-900"
            >
              Nombre / Empresa <span className="text-red-700">*</span>
            </label>
            <input
              id={`${baseId}-authorName`}
              name="authorName"
              type="text"
              autoComplete="organization"
              required
              value={values.authorName}
              onChange={(event) => {
                setValues((prev) => ({
                  ...prev,
                  authorName: event.target.value,
                }));
                clearError('authorName');
              }}
              aria-invalid={Boolean(errors.authorName)}
              aria-describedby={
                errors.authorName ? `${baseId}-authorName-error` : undefined
              }
              placeholder="Ej. Clínica Regional / Lic. Marcos Pereyra"
              className={cn(
                inputBaseClass,
                errors.authorName ? 'border-red-500' : 'border-slate-300'
              )}
            />
            {errors.authorName ? (
              <p
                id={`${baseId}-authorName-error`}
                className="mt-1.5 text-xs font-medium text-red-700"
              >
                {errors.authorName}
              </p>
            ) : null}
          </div>

          <StarRatingInput
            id={`${baseId}-rating`}
            value={values.rating}
            onChange={(nextRating) => {
              setValues((prev) => ({ ...prev, rating: nextRating }));
              clearError('rating');
            }}
            label="Calificación del servicio y equipamiento"
            error={errors.rating}
            errorId={`${baseId}-rating-error`}
            disabled={isSubmitting}
          />

          <div>
            <div className="flex items-baseline justify-between gap-2">
              <label
                htmlFor={`${baseId}-comment`}
                className="block text-sm font-semibold text-slate-900"
              >
                Comentario <span className="text-red-700">*</span>
              </label>
              <span className="text-xs font-medium text-slate-500 tabular-nums">
                {values.comment.length}/{MAX_COMMENT_LENGTH}
              </span>
            </div>
            <textarea
              id={`${baseId}-comment`}
              name="comment"
              rows={4}
              required
              maxLength={MAX_COMMENT_LENGTH}
              value={values.comment}
              onChange={(event) => {
                setValues((prev) => ({
                  ...prev,
                  comment: event.target.value,
                }));
                clearError('comment');
              }}
              aria-invalid={Boolean(errors.comment)}
              aria-describedby={
                errors.comment ? `${baseId}-comment-error` : undefined
              }
              placeholder="Contanos cómo fue la atención, la calidad del mobiliario entregado o el servicio de asistencia técnica..."
              className={cn(
                inputBaseClass,
                errors.comment ? 'border-red-500' : 'border-slate-300'
              )}
            />
            {errors.comment ? (
              <p
                id={`${baseId}-comment-error`}
                className="mt-1.5 text-xs font-medium text-red-700"
              >
                {errors.comment}
              </p>
            ) : null}
          </div>
        </fieldset>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-slate-600">
            Valoramos cada devolución para seguir mejorando nuestros estándares.
          </p>
          <Button
            type="submit"
            variant="primary"
            size="md"
            disabled={isSubmitting}
            className="min-w-[185px]"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                Enviando...
              </>
            ) : (
              <>
                <Send className="h-4 w-4" aria-hidden="true" />
                Enviar opinión
              </>
            )}
          </Button>
        </div>
      </form>
    </Card>
  );
}
