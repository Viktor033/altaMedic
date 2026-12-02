import type { Metadata } from 'next';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Compass,
  MapPin,
  ShieldCheck,
  Target,
  Users,
} from 'lucide-react';
import { HERO_METRICS, SITE_META } from '@/data/landing-content';
import {
  COMPANY_CERTIFICATIONS,
  COMPANY_IDENTITY,
  COMPANY_PILLARS,
  COMPANY_VALUES,
  TRAJECTORY_MILESTONES,
} from '@/data/pages-content';
import { buildPageMetadata } from '@/lib/seo';
import {
  Badge,
  Card,
  ClinicalIcon,
  Container,
  LinkButton,
  PageHeader,
  SectionHeading,
} from '@/components/ui';

export const metadata: Metadata = buildPageMetadata({
  title: 'Empresa — Más de 30 Años Fabricando Amoblamiento Hospitalario',
  description:
    'Conocé la historia familiar de Altamedic en Capitán Bermúdez, Santa Fe: más de 30 años evolucionando de un taller local de sillas a proveer amoblamiento hospitalario a todo el país.',
  path: '/empresa',
});

export default function EmpresaPage() {
  return (
    <>
      <PageHeader
        eyebrow="Nuestra Empresa · +30 Años de Trayectoria"
        title="Una empresa familiar argentina que evolucionó junto al sistema de salud"
        description="Desde un taller local de sillas en Capitán Bermúdez, Santa Fe, hasta abastecer con 14 líneas de amoblamiento hospitalario a instituciones y clientes de generación en generación en todo el país."
        breadcrumbs={[
          { label: 'Inicio', href: '/inicio' },
          { label: 'Empresa' },
        ]}
        actions={
          <>
            <LinkButton href="/productos" variant="primary" size="md">
              Explorar catálogo (14 líneas)
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </LinkButton>
            <LinkButton href="/contacto" variant="outline" size="md">
              Contactar con planta
            </LinkButton>
          </>
        }
      />

      {/* Real Family History & Multi-Generational Relationships */}
      <section
        aria-labelledby="historia-heading"
        className="bg-surface-canvas py-14 sm:py-16 lg:py-20"
      >
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-7">
              <SectionHeading
                id="historia-heading"
                eyebrow="Nuestra Historia"
                title="De un taller local de sillas a abastecer instituciones de salud en toda la Argentina"
              />

              <div className="mt-6 space-y-4 text-base leading-relaxed text-slate-800">
                <p>{COMPANY_IDENTITY.historyLead}</p>
                <p>{COMPANY_IDENTITY.historyGenerations}</p>
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="flex items-start gap-3 rounded-xl border border-slate-300 bg-white p-4 shadow-sm">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-600 text-white">
                    <Users className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-sm font-bold text-slate-900">
                      Vínculos multigeneracionales
                    </p>
                    <p className="mt-0.5 text-xs leading-relaxed text-slate-700">
                      Instituciones y clientes que confían en nuestra palabra de
                      generación en generación.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3 rounded-xl border border-slate-300 bg-white p-4 shadow-sm">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-clinical-600 text-white">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-sm font-bold text-slate-900">
                      Planta en Santa Fe
                    </p>
                    <p className="mt-0.5 text-xs leading-relaxed text-slate-700">
                      {SITE_META.location} · Despachos a todo el país.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <dl className="grid gap-4 sm:grid-cols-2 lg:col-span-5">
              {HERO_METRICS.map((metric) => (
                <Card key={metric.label} variant="elevated" className="p-5">
                  <dt className="text-xs font-bold tracking-wide text-clinical-700 uppercase">
                    {metric.label}
                  </dt>
                  <dd className="mt-1 font-display text-2xl font-extrabold text-slate-900 tabular-nums">
                    {metric.value}
                  </dd>
                  <p className="mt-1.5 text-sm leading-snug text-slate-700">
                    {metric.detail}
                  </p>
                </Card>
              ))}
            </dl>
          </div>

          {/* Trajectory timeline */}
          <ol className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {TRAJECTORY_MILESTONES.map((milestone, index) => (
              <li key={milestone.period}>
                <Card variant="default" className="h-full p-5">
                  <div className="flex items-center justify-between gap-2">
                    <Badge variant="brand">{milestone.period}</Badge>
                    <span
                      aria-hidden="true"
                      className="font-display text-sm font-extrabold text-brand-700 tabular-nums"
                    >
                      0{index + 1}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-base font-bold text-slate-900">
                    {milestone.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-700">
                    {milestone.description}
                  </p>
                </Card>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* Misión y Visión */}
      <section
        aria-labelledby="mision-vision-heading"
        className="border-y border-slate-200 bg-white py-14 sm:py-16 lg:py-20"
      >
        <Container>
          <SectionHeading
            id="mision-vision-heading"
            eyebrow="Propósito Institucional"
            title="Misión y Visión"
          />

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <Card
              variant="elevated"
              className="border-t-4 border-t-brand-600 p-6 sm:p-8"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-600 text-white">
                <Target className="h-6 w-6" aria-hidden="true" />
              </span>
              <h3 className="mt-5 font-display text-2xl font-bold text-slate-900">
                Misión
              </h3>
              <p className="mt-3 text-base leading-relaxed text-slate-700">
                {COMPANY_IDENTITY.mission}
              </p>
            </Card>

            <Card
              variant="elevated"
              className="border-t-4 border-t-clinical-600 p-6 sm:p-8"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-clinical-600 text-white">
                <Compass className="h-6 w-6" aria-hidden="true" />
              </span>
              <h3 className="mt-5 font-display text-2xl font-bold text-slate-900">
                Visión
              </h3>
              <p className="mt-3 text-base leading-relaxed text-slate-700">
                {COMPANY_IDENTITY.vision}
              </p>
            </Card>
          </div>
        </Container>
      </section>

      {/* Valores (Honestidad, Confianza, Responsabilidad) & Pilares (Calidad, Confianza, Innovación) */}
      <section
        aria-labelledby="valores-pilares-heading"
        className="bg-surface-canvas py-14 sm:py-16 lg:py-20"
      >
        <Container>
          <div className="space-y-14">
            <div>
              <SectionHeading
                id="valores-pilares-heading"
                eyebrow="Nuestros Valores"
                title="Honestidad, Confianza y Responsabilidad"
                description="Principios familiares que guían nuestra forma de fabricar, cotizar y cumplir con cada institución."
              />
              <div className="mt-8 grid gap-6 md:grid-cols-3">
                {COMPANY_VALUES.map((value) => (
                  <Card key={value.id} variant="elevated" className="p-6">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-600 text-white">
                      <ClinicalIcon name={value.icon} className="h-5 w-5" />
                    </span>
                    <h3 className="mt-5 font-display text-xl font-bold text-slate-900">
                      {value.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-700">
                      {value.description}
                    </p>
                  </Card>
                ))}
              </div>
            </div>

            <div>
              <SectionHeading
                eyebrow="Pilares Industriales"
                title="Calidad, Confianza e Innovación"
                description="La base productiva sobre la que consolidamos nuestra presencia nacional en amoblamiento hospitalario."
              />
              <div className="mt-8 grid gap-6 md:grid-cols-3">
                {COMPANY_PILLARS.map((pillar) => (
                  <Card
                    key={pillar.id}
                    variant="default"
                    className="border-clinical-600/35 bg-white p-6"
                  >
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-clinical-600 text-white">
                      <ClinicalIcon name={pillar.icon} className="h-5 w-5" />
                    </span>
                    <h3 className="mt-5 font-display text-xl font-bold text-slate-900">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-700">
                      {pillar.description}
                    </p>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Certificaciones & Respaldo Regulatorio */}
      <section
        id="certificaciones"
        aria-labelledby="certificaciones-heading"
        className="bg-navy-900 bg-navy-grid py-14 text-white sm:py-16 lg:py-20"
      >
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <SectionHeading
                id="certificaciones-heading"
                theme="dark"
                eyebrow="Certificaciones y Respaldo"
                title="Cumplimiento sanitario y trazabilidad industrial"
                description="Nuestros procesos de fabricación responden a las exigencias del sistema de salud argentino para compras privadas y licitaciones públicas."
              />

              <div className="mt-6 flex items-center gap-3 rounded-2xl border border-cyanbrand-400/35 bg-brand-900/70 p-4">
                <Award
                  className="h-8 w-8 shrink-0 text-cyanbrand-300"
                  aria-hidden="true"
                />
                <div className="text-sm">
                  <p className="font-bold text-white">
                    Marco Regulatorio ANMAT
                  </p>
                  <p className="text-slate-200">
                    Documentación y fichas técnicas disponibles para instituciones.
                  </p>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <LinkButton href="/contacto" variant="inverted" size="md">
                  Solicitar documentación técnica
                </LinkButton>
                <LinkButton
                  href="/servicios"
                  variant="outline"
                  size="md"
                  className="border-white/30 bg-transparent text-white hover:bg-white/10 hover:text-white"
                >
                  Ver servicios
                </LinkButton>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
              {COMPANY_CERTIFICATIONS.map((cert) => (
                <Card key={cert.title} variant="dark" className="p-6">
                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-clinical-600 text-white">
                      <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="font-display text-base font-bold text-white">
                        {cert.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-200">
                        {cert.detail}
                      </p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-4 border-t border-white/15 pt-6 text-sm text-slate-200">
            <span className="inline-flex items-center gap-2 font-semibold text-clinical-300">
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              Fabricación 100% argentina
            </span>
            <span className="inline-flex items-center gap-2 font-semibold text-cyanbrand-200">
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              Envíos a las 24 provincias
            </span>
            <span className="inline-flex items-center gap-2 font-semibold text-white">
              <CheckCircle2 className="h-4 w-4 text-clinical-300" aria-hidden="true" />
              Asistencia técnica y repuestos propios
            </span>
          </div>
        </Container>
      </section>
    </>
  );
}
