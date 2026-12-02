import { ArrowRight, CheckCircle2, ShieldCheck } from 'lucide-react';
import { HERO_METRICS } from '@/data/landing-content';
import { resolveHeroShowcaseSlides } from '@/lib/media/resolve-hero-images';
import { Badge, Container, LinkButton, SectionDivider } from '@/components/ui';
import { HeroShowcaseCarousel } from './HeroShowcaseCarousel';

export function HeroSection() {
  const showcaseSlides = resolveHeroShowcaseSlides();

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative overflow-hidden bg-navy-950 text-white"
    >
      {/* Full-width crisp industrial cobalt / emerald / cyan architectural backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-br from-brand-900 via-navy-900 to-navy-950"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-navy-grid opacity-80"
      />
      {/* Subtle flat-vector corner brand ribbon inspired by Altamedic's official banner */}
      <svg
        aria-hidden="true"
        viewBox="0 0 640 220"
        fill="none"
        preserveAspectRatio="none"
        className="pointer-events-none absolute left-0 top-0 h-28 w-[55%] max-w-xl opacity-45 sm:h-36"
      >
        <path
          d="M0 0H560C410 42 210 92 0 192V0Z"
          fill="#0047AB"
          fillOpacity="0.65"
        />
        <path
          d="M0 0H480C340 40 175 84 0 162V0Z"
          fill="#00A8E8"
          fillOpacity="0.32"
        />
        <path
          d="M0 0H390C275 34 140 72 0 132V0Z"
          fill="#008C72"
          fillOpacity="0.4"
        />
      </svg>

      <Container className="relative pt-10 pb-10 sm:pt-14 sm:pb-12 lg:pt-16 lg:pb-14">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-10">
          {/* Left column: Clear B2B Manufacturer Value Proposition */}
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="dark">
                <ShieldCheck
                  className="h-3.5 w-3.5 text-clinical-300"
                  aria-hidden="true"
                />
                Fábrica Argentina · +30 años
              </Badge>
              <span className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-bold tracking-wide text-white">
                Normativa ANMAT · Venta Directa B2B
              </span>
            </div>

            <h1
              id="hero-heading"
              className="mt-5 font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-[3.35rem] lg:leading-[1.08]"
            >
              Fábrica de{' '}
              <span className="text-cyanbrand-300">
                amoblamientos hospitalarios
              </span>{' '}
              con alcance nacional
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
              Desde nuestra planta en{' '}
              <strong className="text-white">
                Capitán Bermúdez, Santa Fe
              </strong>
              , diseñamos y fabricamos 14 líneas de equipamiento médico —camas
              manuales y eléctricas, camillas, partos, cunas, carros y
              kinesiología— para hospitales, clínicas, consultorios y
              licitaciones en las 24 provincias.
            </p>

            {/* High-contrast CTA group */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <LinkButton href="/productos" variant="inverted" size="lg">
                Explorar catálogo (14 líneas)
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </LinkButton>
              <LinkButton
                href="#contacto"
                variant="primary"
                size="lg"
                className="bg-clinical-600 text-white hover:bg-clinical-500 active:bg-clinical-700 focus-visible:outline-white"
              >
                Solicitar cotización
              </LinkButton>
              <LinkButton
                href="/empresa"
                variant="ghost"
                size="lg"
                className="border border-white/25 text-white hover:bg-white/10 hover:text-white focus-visible:outline-white"
              >
                Conocer la empresa
              </LinkButton>
            </div>

            {/* Concrete industrial proof bullets */}
            <ul className="mt-7 grid gap-2.5 text-sm font-medium text-slate-100 sm:grid-cols-2">
              <li className="flex items-center gap-2">
                <CheckCircle2
                  className="h-4 w-4 shrink-0 text-clinical-300"
                  aria-hidden="true"
                />
                <span>Trato directo de fábrica sin intermediarios</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2
                  className="h-4 w-4 shrink-0 text-clinical-300"
                  aria-hidden="true"
                />
                <span>Diseños personalizados y fabricación por pliego</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2
                  className="h-4 w-4 shrink-0 text-clinical-300"
                  aria-hidden="true"
                />
                <span>Acero inoxidable AISI 304 y epoxi sanitario</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2
                  className="h-4 w-4 shrink-0 text-clinical-300"
                  aria-hidden="true"
                />
                <span>Asistencia técnica y reparación hospitalaria</span>
              </li>
            </ul>
          </div>

          {/* Right column: Synchronized Accessible Product Showcase Carousel */}
          <div className="lg:col-span-5">
            <HeroShowcaseCarousel slides={showcaseSlides} />
          </div>
        </div>
      </Container>

      {/* Integrated full-width B2B credibility bar */}
      <div className="relative border-t border-white/15 bg-black/25">
        <Container className="py-5">
          <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-white/15">
            {HERO_METRICS.map((metric, index) => (
              <div
                key={metric.label}
                className={index > 0 ? 'lg:pl-6' : undefined}
              >
                <dt className="text-[11px] font-bold tracking-wider text-cyanbrand-300 uppercase">
                  {metric.label}
                </dt>
                <dd className="mt-0.5 font-display text-xl font-extrabold text-white tabular-nums sm:text-2xl">
                  {metric.value}
                </dd>
                <p className="mt-1 text-xs leading-snug text-slate-300">
                  {metric.detail}
                </p>
              </div>
            ))}
          </dl>
        </Container>
      </div>

      <SectionDivider fillClassName="text-white" variant="brand-ribbon" />
    </section>
  );
}
