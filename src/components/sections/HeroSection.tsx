import Link from 'next/link';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ShieldCheck,
} from 'lucide-react';
import { HERO_METRICS } from '@/data/landing-content';
import { Badge, Container, LinkButton, SectionDivider } from '@/components/ui';

const QUICK_SHOWCASE_ITEMS = [
  {
    code: 'AM-CT10',
    label: 'Camilla Altura Regulable',
    meta: '58–88 cm · 200 kg',
    href: '/productos?producto=camilla-transporte-altura-regulable',
  },
  {
    code: 'AM-CA10',
    label: 'Carro de Curaciones',
    meta: 'AISI 304 · 80 kg',
    href: '/productos?producto=carro-de-curaciones',
  },
  {
    code: 'AM-KI10',
    label: 'Especial Kinesiología',
    meta: 'Reforzada · 240 kg',
    href: '/productos?producto=camilla-reforzada-especial-kinesiologia',
  },
] as const;

export function HeroSection() {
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

          {/* Right column: High-contrast Architectural Hospital Furniture Showcase */}
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-white/20 bg-white text-slate-900 shadow-2xl">
              <div className="flex items-center justify-between gap-3 bg-brand-600 px-5 py-3.5 text-white">
                <div className="min-w-0">
                  <p className="font-mono text-[11px] font-bold tracking-wider text-cyanbrand-200 uppercase">
                    AM-CE10 · Ficha de Ingeniería
                  </p>
                  <p className="truncate font-display text-sm font-extrabold">
                    Cama Eléctrica de Internación Style
                  </p>
                </div>
                <Link
                  href="/productos?producto=cama-electrica-internacion-style"
                  className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-white/15 px-2.5 py-1.5 text-xs font-bold text-white transition-colors hover:bg-white/25 focus-visible:outline-white"
                >
                  Ficha
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>

              {/* Crisp technical blueprint SVG with real engineering callouts */}
              <div className="p-4 sm:p-5">
                <div className="rounded-xl border border-slate-200 bg-surface-canvas p-3.5">
                  <svg
                    viewBox="0 0 420 205"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    role="img"
                    aria-label="Esquema técnico de la Cama Eléctrica de Internación Style Altamedic (215 por 98 centímetros, altura regulable de 44 a 82 centímetros y carga dinámica de 230 kilogramos)"
                    className="h-auto w-full"
                  >
                    {/* Blueprint grid & dimension rails */}
                    <line
                      x1="20"
                      y1="174"
                      x2="400"
                      y2="174"
                      stroke="#94A3B8"
                      strokeWidth="1.25"
                      strokeDasharray="4 4"
                    />
                    <line
                      x1="44"
                      y1="190"
                      x2="376"
                      y2="190"
                      stroke="#0047AB"
                      strokeWidth="1.25"
                    />
                    <line x1="44" y1="184" x2="44" y2="196" stroke="#0047AB" strokeWidth="1.5" />
                    <line x1="376" y1="184" x2="376" y2="196" stroke="#0047AB" strokeWidth="1.5" />
                    <rect x="166" y="182" width="88" height="16" rx="4" fill="#EEF5FF" />
                    <text
                      x="210"
                      y="193"
                      textAnchor="middle"
                      fill="#003A8C"
                      fontSize="10"
                      fontWeight="700"
                      fontFamily="system-ui, sans-serif"
                    >
                      215 × 98 cm
                    </text>

                    {/* Headboard and footboard */}
                    <rect x="44" y="60" width="13" height="86" rx="4" fill="#0F172A" />
                    <rect x="363" y="80" width="13" height="66" rx="4" fill="#0F172A" />

                    {/* Articulated clinical deck */}
                    <path
                      d="M62 108L138 64C142 61.5 147 62.5 150 66.5L162 84L254 84L354 100C358 101 360 104 360 108V120H62V108Z"
                      fill="#DBEAFE"
                      stroke="#0047AB"
                      strokeWidth="2.5"
                      strokeLinejoin="round"
                    />

                    {/* Main steel frame */}
                    <rect x="56" y="120" width="308" height="14" rx="4" fill="#0047AB" />

                    {/* Safety side rail in Medical Emerald */}
                    <rect
                      x="132"
                      y="86"
                      width="168"
                      height="30"
                      rx="6"
                      fill="#FFFFFF"
                      fillOpacity="0.92"
                      stroke="#008C72"
                      strokeWidth="2.4"
                    />
                    <line x1="168" y1="86" x2="168" y2="116" stroke="#008C72" strokeWidth="1.8" />
                    <line x1="216" y1="86" x2="216" y2="116" stroke="#008C72" strokeWidth="1.8" />
                    <line x1="264" y1="86" x2="264" y2="116" stroke="#008C72" strokeWidth="1.8" />

                    {/* Stainless steel IV pole */}
                    <line
                      x1="68"
                      y1="20"
                      x2="68"
                      y2="120"
                      stroke="#334155"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    />
                    <path
                      d="M56 24C56 19 68 19 68 24C68 19 80 19 80 24"
                      stroke="#008C72"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                    />

                    {/* Elevation scissor mechanism */}
                    <path
                      d="M120 134L190 160M190 134L120 160"
                      stroke="#475569"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                    <path
                      d="M230 134L300 160M300 134L230 160"
                      stroke="#475569"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                    <rect x="92" y="156" width="236" height="8" rx="4" fill="#1E293B" />

                    {/* Hospital castors Ø 125 mm */}
                    <circle cx="104" cy="170" r="9" fill="#0F172A" />
                    <circle cx="104" cy="170" r="3.5" fill="#00A8E8" />
                    <circle cx="316" cy="170" r="9" fill="#0F172A" />
                    <circle cx="316" cy="170" r="3.5" fill="#00A8E8" />

                    {/* Height & load engineering tags */}
                    <rect x="278" y="24" width="114" height="22" rx="6" fill="#008C72" />
                    <text
                      x="335"
                      y="39"
                      textAnchor="middle"
                      fill="#FFFFFF"
                      fontSize="10"
                      fontWeight="700"
                      fontFamily="system-ui, sans-serif"
                    >
                      Carga: 230 kg
                    </text>

                    <rect x="160" y="24" width="110" height="22" rx="6" fill="#0F172A" />
                    <text
                      x="215"
                      y="39"
                      textAnchor="middle"
                      fill="#A8E7FF"
                      fontSize="10"
                      fontWeight="700"
                      fontFamily="system-ui, sans-serif"
                    >
                      Altura: 44–82 cm
                    </text>
                  </svg>
                </div>

                {/* Quick links to other flagship hospital furniture models */}
                <div className="mt-4">
                  <p className="text-[11px] font-bold tracking-wider text-slate-600 uppercase">
                    Otras líneas de fabricación propia
                  </p>
                  <div className="mt-2 grid gap-2">
                    {QUICK_SHOWCASE_ITEMS.map((item) => (
                      <Link
                        key={item.code}
                        href={item.href}
                        className="group flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-surface-canvas px-3.5 py-2.5 text-xs transition-colors hover:border-brand-600 hover:bg-brand-50"
                      >
                        <span className="flex items-center gap-2.5 min-w-0">
                          <span className="rounded-md bg-brand-900 px-2 py-0.5 font-mono text-[10px] font-bold text-cyanbrand-200">
                            {item.code}
                          </span>
                          <span className="truncate font-bold text-slate-900 group-hover:text-brand-800">
                            {item.label}
                          </span>
                        </span>
                        <span className="flex shrink-0 items-center gap-1.5 font-semibold text-clinical-700 tabular-nums">
                          <span>{item.meta}</span>
                          <ArrowUpRight
                            className="h-3.5 w-3.5 text-brand-700"
                            aria-hidden="true"
                          />
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>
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
