import { ArrowLeft, Compass } from 'lucide-react';
import { Card, Container, LinkButton } from '@/components/ui';

export default function NotFound() {
  return (
    <section
      aria-labelledby="not-found-heading"
      className="bg-surface-canvas py-20 sm:py-28"
    >
      <Container className="max-w-2xl">
        <Card variant="elevated" className="p-8 text-center sm:p-10">
          <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-50 text-brand-700">
            <Compass className="h-6 w-6" aria-hidden="true" />
          </span>
          <p className="mt-4 text-xs font-semibold tracking-wider text-clinical-700 uppercase">
            Error 404
          </p>
          <h1
            id="not-found-heading"
            className="mt-2 font-display text-3xl font-extrabold tracking-tight text-navy-900"
          >
            No encontramos la página solicitada
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
            El enlace puede haber cambiado o ya no estar disponible. Podés volver
            al inicio o navegar directamente a nuestras secciones principales.
          </p>

          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <LinkButton href="/inicio" variant="primary" size="md">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Volver al inicio
            </LinkButton>
            <LinkButton href="/servicios" variant="outline" size="md">
              Servicios y especialidades
            </LinkButton>
            <LinkButton href="/contacto" variant="ghost" size="md">
              Contacto
            </LinkButton>
          </div>
        </Card>
      </Container>
    </section>
  );
}
