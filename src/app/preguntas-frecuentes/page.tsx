import type { Metadata } from 'next';
import { ArrowRight, HelpCircle, MessageCircle, Phone } from 'lucide-react';
import { SITE_META } from '@/data/landing-content';
import { FAQ_ITEMS } from '@/data/pages-content';
import { buildPageMetadata, serializeJsonLd } from '@/lib/seo';
import { FaqAccordion } from '@/components/sections/FaqAccordion';
import {
  Card,
  Container,
  LinkButton,
  PageHeader,
} from '@/components/ui';

export const metadata: Metadata = buildPageMetadata({
  title: 'Preguntas Frecuentes',
  description:
    'Respuestas claras sobre fabricación a medida, envíos a todo el país, garantía, reparación de amoblamiento hospitalario y normativa sanitaria ANMAT en Altamedic.',
  path: '/preguntas-frecuentes',
});

export default function PreguntasFrecuentesPage() {
  const faqJsonLd = serializeJsonLd({
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQ_ITEMS.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: faqJsonLd }}
      />

      <PageHeader
        eyebrow="Centro de Consultas"
        title="Preguntas frecuentes sobre equipamiento, envíos y servicio técnico"
        description="Reunimos las consultas más habituales de hospitales, clínicas, profesionales de la salud y residencias para ayudarte a planificar tu compra con claridad."
        breadcrumbs={[
          { label: 'Inicio', href: '/inicio' },
          { label: 'Preguntas Frecuentes' },
        ]}
        actions={
          <LinkButton href="/contacto" variant="primary" size="md">
            Hacer una consulta
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </LinkButton>
        }
      />

      <section
        aria-labelledby="faq-list-heading"
        className="bg-surface-canvas py-14 sm:py-16 lg:py-20"
      >
        <Container>
          <h2 id="faq-list-heading" className="sr-only">
            Buscador y listado de preguntas frecuentes
          </h2>
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-8">
              <FaqAccordion />
            </div>

            {/* Sticky institutional support sidebar */}
            <aside className="space-y-5 lg:sticky lg:top-28 lg:col-span-4">
              <Card variant="elevated" className="p-6">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-700">
                  <HelpCircle className="h-5 w-5" aria-hidden="true" />
                </span>
                <h2 className="mt-4 font-display text-xl font-bold text-navy-900">
                  ¿No encontraste tu respuesta?
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Nuestro equipo técnico y comercial atiende consultas
                  específicas sobre pliegos, medidas a pedido y reparaciones.
                </p>

                <div className="mt-5 space-y-2.5">
                  <LinkButton
                    href="/contacto?tipo=consulta-general"
                    variant="primary"
                    size="md"
                    className="w-full"
                  >
                    Ir al formulario de contacto
                  </LinkButton>
                  <LinkButton
                    href={SITE_META.whatsappHref}
                    variant="outline"
                    size="md"
                    external
                    className="w-full"
                  >
                    <MessageCircle
                      className="h-4 w-4 text-clinical-700"
                      aria-hidden="true"
                    />
                    WhatsApp: {SITE_META.whatsappDisplay}
                  </LinkButton>
                </div>

                <div className="mt-5 border-t border-slate-100 pt-4 text-xs text-slate-600">
                  <a
                    href={SITE_META.phoneHref}
                    className="inline-flex items-center gap-1.5 font-semibold text-navy-900 hover:text-brand-700 tabular-nums"
                  >
                    <Phone className="h-3.5 w-3.5 text-clinical-700" aria-hidden="true" />
                    {SITE_META.phoneDisplay}
                  </a>
                  <p className="mt-1">{SITE_META.businessHours}</p>
                </div>
              </Card>

              <Card variant="clinical" className="p-5">
                <h3 className="font-display text-sm font-bold text-navy-900">
                  ¿Buscás equipamiento por especialidad?
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-700">
                  Explorá nuestras soluciones para internación, consultorios,
                  maternidad, kinesiología y soporte clínico.
                </p>
                <div className="mt-3">
                  <LinkButton href="/servicios" variant="secondary" size="sm" className="w-full">
                    Ver servicios y especialidades
                  </LinkButton>
                </div>
              </Card>
            </aside>
          </div>
        </Container>
      </section>
    </>
  );
}
