import { CheckCircle2, ShieldCheck } from 'lucide-react';
import { TRUST_PILLARS } from '@/data/landing-content';
import {
  Badge,
  Card,
  ClinicalIcon,
  Container,
  LinkButton,
  SectionDivider,
  SectionHeading,
} from '@/components/ui';

const QUALITY_CHECKLIST = [
  'Documentación técnica y respaldo regulatorio ANMAT para licitaciones públicas y privadas',
  'Acero inoxidable AISI 304 y pintura epoxi horneada aptos para desinfección hospitalaria',
  'Cronogramas de producción y entrega previsibles con trato directo con planta industrial',
  'Mantenimiento, provisión de repuestos originales y recuperación de amoblamiento existente',
] as const;

export function TrustSecuritySection() {
  return (
    <section
      id="respaldo"
      aria-labelledby="respaldo-heading"
      className="relative overflow-hidden bg-navy-900 bg-navy-grid text-white"
    >
      {/* Subtle brand cobalt / cyan top aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-72 bg-gradient-to-b from-brand-600/20 via-clinical-600/10 to-transparent"
      />

      <div className="relative py-16 sm:py-20 lg:py-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            {/* Left institutional authority column */}
            <div className="lg:col-span-5">
              <SectionHeading
                id="respaldo-heading"
                theme="dark"
                eyebrow="Calidad Industrial y Normativa"
                title="Respaldo de fábrica verificable para compras institucionales"
                description="Cuando equipás una institución de salud, la solidez del fabricante define la seguridad clínica, la vida útil de la inversión y la disponibilidad de repuestos."
              />

              <Card variant="dark" className="mt-8 border-cyanbrand-400/20 p-6">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-clinical-500/20 text-clinical-300">
                    <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-display text-base font-bold text-white">
                      Estándar de Fabricación Altamedic
                    </h3>
                    <p className="text-xs text-slate-300">
                      Planta propia en Capitán Bermúdez, Santa Fe
                    </p>
                  </div>
                </div>

                <ul className="mt-5 space-y-3 text-sm text-slate-200">
                  {QUALITY_CHECKLIST.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-cyanbrand-300"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 border-t border-white/10 pt-5">
                  <LinkButton
                    href="#contacto"
                    variant="inverted"
                    size="md"
                    className="w-full"
                  >
                    Solicitar documentación y fichas técnicas
                  </LinkButton>
                </div>
              </Card>
            </div>

            {/* Right 4 trust pillars grid */}
            <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
              {TRUST_PILLARS.map((pillar) => (
                <Card
                  key={pillar.id}
                  variant="dark"
                  className="flex flex-col justify-between p-6 backdrop-blur-sm"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-500/25 text-cyanbrand-200">
                        <ClinicalIcon name={pillar.icon} className="h-5 w-5" />
                      </span>
                      <Badge variant="dark">{pillar.tag}</Badge>
                    </div>

                    <h3 className="mt-5 font-display text-lg font-bold text-white">
                      {pillar.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                      {pillar.description}
                    </p>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </Container>
      </div>

      <SectionDivider fillClassName="text-surface-canvas" variant="wave" flip />
    </section>
  );
}
