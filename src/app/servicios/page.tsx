import type { Metadata } from 'next';
import { ArrowRight, CheckCircle2, MessageCircle } from 'lucide-react';
import { SITE_META } from '@/data/landing-content';
import {
  SERVICE_DETAILS,
  SERVICE_WORKFLOW_STEPS,
} from '@/data/pages-content';
import { buildPageMetadata } from '@/lib/seo';
import { CustomerOpinionsSection } from '@/components/sections/CustomerOpinionsSection';
import { SpecialtiesExplorer } from '@/components/sections/SpecialtiesExplorer';
import {
  Card,
  ClinicalIcon,
  Container,
  LinkButton,
  PageHeader,
  SectionHeading,
} from '@/components/ui';

export const metadata: Metadata = buildPageMetadata({
  title: 'Servicios — Atención Personalizada, Diseños a Medida, Envíos y Asistencia Técnica',
  description:
    'Servicios industriales de Altamedic: Atención Personalizada, Diseños Personalizados, Envíos a Todo el País y Asistencia Técnica con reparación para todo tipo de amoblamiento hospitalario.',
  path: '/servicios',
  keywords: [
    'atención personalizada amoblamiento hospitalario',
    'diseños personalizados mobiliario médico',
    'envíos equipamiento hospitalario Argentina',
    'asistencia técnica y reparación hospitalaria',
  ],
});

export default function ServiciosPage() {
  return (
    <>
      <PageHeader
        eyebrow="Servicios Directos de Fábrica"
        title="Atención personalizada, diseños a medida, envíos nacionales y asistencia técnica"
        description="Acompañamos cada proyecto de salud en toda la Argentina con fabricación propia, logística segura y servicio especializado de reparación para todo tipo de amoblamiento hospitalario."
        breadcrumbs={[
          { label: 'Inicio', href: '/inicio' },
          { label: 'Servicios' },
        ]}
        actions={
          <>
            <LinkButton href="/contacto" variant="primary" size="md">
              Solicitar cotización
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </LinkButton>
            <LinkButton
              href={SITE_META.whatsappHref}
              variant="outline"
              size="md"
              external
              className="border-clinical-600 text-clinical-800 hover:bg-clinical-600 hover:text-white"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              WhatsApp directo
            </LinkButton>
          </>
        }
      />

      {/* 4 Exact Core Services */}
      <section
        aria-labelledby="servicios-detalle-heading"
        className="bg-surface-canvas py-14 sm:py-16 lg:py-20"
      >
        <Container>
          <SectionHeading
            id="servicios-detalle-heading"
            eyebrow="Cuatro Pilares de Servicio"
            title="Soluciones integrales para hospitales, clínicas y profesionales"
            description="Respaldamos cada venta con asesoramiento técnico real, flexibilidad de diseño, cobertura federal y reparación postventa."
          />

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {SERVICE_DETAILS.map((service) => (
              <Card
                key={service.id}
                variant="elevated"
                className="flex flex-col justify-between border-t-4 border-t-brand-600 p-6 sm:p-8"
              >
                <div>
                  <div className="flex items-center gap-3.5">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-gradient text-white shadow-sm">
                      <ClinicalIcon name={service.icon} className="h-6 w-6" />
                    </span>
                    <div>
                      <p className="text-xs font-bold tracking-wide text-clinical-700 uppercase">
                        {service.subtitle}
                      </p>
                      <h3 className="mt-0.5 font-display text-xl font-bold text-slate-900">
                        {service.title}
                      </h3>
                    </div>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-slate-700 sm:text-base">
                    {service.description}
                  </p>

                  <ul className="mt-5 space-y-2.5 border-t border-slate-200 pt-4">
                    {service.includedItems.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm font-medium text-slate-800"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-clinical-600"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-2">
                  <LinkButton
                    href={`/contacto?tipo=${service.inquiryType}`}
                    variant="primary"
                    size="md"
                  >
                    {service.ctaLabel}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </LinkButton>
                </div>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      {/* Clinical Specialties Explorer */}
      <section
        id="especialidades"
        aria-labelledby="especialidades-heading"
        className="border-y border-slate-200 bg-white py-14 sm:py-16 lg:py-20"
      >
        <Container>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              id="especialidades-heading"
              eyebrow="Aplicación por Área Clínica"
              title="Equipamiento recomendado según especialidad"
              description="Filtrá por entorno asistencial o visitá nuestro catálogo de 14 categorías para elegir el equipamiento exacto."
            />
            <div className="shrink-0">
              <LinkButton href="/productos" variant="outline" size="md">
                Ver catálogo de 14 categorías
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </LinkButton>
            </div>
          </div>

          <div className="mt-10">
            <SpecialtiesExplorer />
          </div>
        </Container>
      </section>

      {/* Customer opinions & 1-5 star rating module */}
      <CustomerOpinionsSection />

      {/* 4-step workflow strip */}
      <section
        aria-labelledby="proceso-trabajo-heading"
        className="bg-navy-900 bg-navy-grid py-14 text-white sm:py-16 lg:py-20"
      >
        <Container>
          <SectionHeading
            id="proceso-trabajo-heading"
            theme="dark"
            eyebrow="Cómo Trabajamos"
            title="Un proceso claro y previsible de fábrica a tu institución"
            description="Definimos especificaciones, fechas de entrega y logística con total transparencia desde el primer contacto."
          />

          <ol className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICE_WORKFLOW_STEPS.map((step) => (
              <li key={step.stepNumber}>
                <Card variant="dark" className="h-full p-6">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-brand-600 font-display text-sm font-bold text-white tabular-nums">
                    {step.stepNumber}
                  </span>
                  <h3 className="mt-4 font-display text-lg font-bold text-white">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-200">
                    {step.description}
                  </p>
                </Card>
              </li>
            ))}
          </ol>

          <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-2xl border border-cyanbrand-400/35 bg-brand-900/70 p-6 sm:flex-row sm:items-center">
            <div>
              <h3 className="font-display text-lg font-bold text-white">
                ¿Necesitás reparar amoblamiento existente o pedir un diseño a medida?
              </h3>
              <p className="mt-1 text-sm text-slate-200">
                Consultá nuestras preguntas frecuentes o escribinos directamente desde la sección Contacto.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <LinkButton
                href="/preguntas-frecuentes"
                variant="outline"
                size="md"
                className="border-white/30 bg-transparent text-white hover:bg-white/10 hover:text-white"
              >
                Preguntas frecuentes
              </LinkButton>
              <LinkButton href="/contacto" variant="inverted" size="md">
                Ir a Contacto
              </LinkButton>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
