import { ArrowRight } from 'lucide-react';
import { CORE_SERVICES } from '@/data/landing-content';
import {
  Card,
  ClinicalIcon,
  Container,
  LinkButton,
  SectionDivider,
  SectionHeading,
} from '@/components/ui';

export function ServicesSection() {
  return (
    <section
      id="servicios"
      aria-labelledby="servicios-heading"
      className="bg-surface-canvas pt-16 sm:pt-20 lg:pt-24"
    >
      <Container className="pb-14 sm:pb-16 lg:pb-20">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            id="servicios-heading"
            eyebrow="Servicios Integrales"
            title="Acompañamos cada etapa: desde el proyecto hasta la postventa"
            description="No solo entregamos mobiliario médico: trabajamos junto a equipos de dirección médica, compras e ingeniería clínica para asegurar continuidad operativa."
          />
          <div className="shrink-0">
            <LinkButton href="/servicios" variant="outline" size="md">
              Ver servicios y especialidades
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </LinkButton>
          </div>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {CORE_SERVICES.map((service, index) => (
            <Card
              key={service.id}
              variant="default"
              className="flex flex-col justify-between p-6 hover:border-brand-200 hover:shadow-clinical"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-clinical-50 text-clinical-800">
                    <ClinicalIcon name={service.icon} className="h-5 w-5" />
                  </span>
                  <span
                    aria-hidden="true"
                    className="font-display text-sm font-bold text-slate-400 tabular-nums"
                  >
                    0{index + 1}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-lg font-bold tracking-tight text-navy-900">
                  {service.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  {service.description}
                </p>
              </div>

              <div className="mt-6 border-t border-slate-100 pt-4">
                <p className="text-xs font-semibold text-brand-700">
                  {service.deliverable}
                </p>
              </div>
            </Card>
          ))}
        </div>
      </Container>
      <SectionDivider fillClassName="text-navy-900" variant="angle" />
    </section>
  );
}
