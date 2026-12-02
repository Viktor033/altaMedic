import Link from 'next/link';
import {
  ArrowRight,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import { CATALOG_CATEGORIES } from '@/data/catalog';
import {
  PRIMARY_NAV_ITEMS,
  SITE_META,
  SOCIAL_LINKS,
} from '@/data/landing-content';
import { Container, LinkButton } from '@/components/ui';
import { BrandLogo } from './BrandLogo';

function SocialIcon({ name }: { name: 'Facebook' | 'Instagram' }) {
  if (name === 'Facebook') {
    return (
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M13.5 22v-8.2h2.8l.4-3.2h-3.2V8.5c0-.9.3-1.6 1.6-1.6h1.7V4c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.4H7.3v3.2h2.8V22h3.4Z" />
      </svg>
    );
  }

  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37Z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

export function SiteFooter() {
  const currentYear = new Date().getFullYear();
  const featuredCategories = CATALOG_CATEGORIES.slice(0, 6);

  return (
    <footer className="bg-navy-950 text-slate-200">
      {/* Compact full-width B2B closing CTA band (eliminates awkward bottom whitespace) */}
      <div className="bg-brand-gradient text-white">
        <Container className="flex flex-col items-start justify-between gap-4 py-6 sm:flex-row sm:items-center">
          <div>
            <p className="font-display text-lg font-extrabold tracking-tight sm:text-xl">
              ¿Necesitás equipar un hospital, clínica o consultorio?
            </p>
            <p className="mt-0.5 text-sm text-slate-100">
              Fabricación directa en Santa Fe · Diseños personalizados · Envíos a todo el país.
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <LinkButton href="/contacto" variant="inverted" size="sm">
              Solicitar presupuesto
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </LinkButton>
            <LinkButton
              href={SITE_META.whatsappHref}
              variant="outline"
              size="sm"
              external
              className="border-white/40 bg-white/10 text-white hover:bg-white hover:text-brand-800"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              WhatsApp
            </LinkButton>
          </div>
        </Container>
      </div>

      {/* Balanced 4-column institutional footer */}
      <Container className="py-10 lg:py-12">
        <h2 className="sr-only">
          Información institucional, catálogo, contacto y redes de Altamedic
        </h2>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-12">
          {/* Institutional column */}
          <div className="lg:col-span-4">
            <Link
              href="/inicio"
              className="inline-block rounded-xl focus-visible:outline-white"
              aria-label="Altamedic — Volver al inicio"
            >
              <BrandLogo theme="dark" />
            </Link>
            <p className="mt-3.5 max-w-sm text-sm leading-relaxed text-slate-300">
              Empresa familiar argentina con más de 30 años de trayectoria
              fabricando amoblamiento hospitalario para instituciones de salud
              en todo el país.
            </p>
            <div className="mt-4 inline-flex items-center gap-2 rounded-lg border border-cyanbrand-400/35 bg-brand-900/70 px-3 py-1.5 text-xs font-semibold text-cyanbrand-100">
              <ShieldCheck
                className="h-4 w-4 shrink-0 text-clinical-300"
                aria-hidden="true"
              />
              <span>Industria Argentina · Marco ANMAT</span>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${social.name} de Altamedic (${social.handle})`}
                  className="inline-flex min-h-[36px] items-center gap-2 rounded-lg border border-white/20 bg-white/5 px-3 py-1 text-xs font-semibold text-white transition-colors hover:border-cyanbrand-400 hover:bg-brand-600 focus-visible:outline-white"
                >
                  <SocialIcon name={social.name} />
                  <span>{social.name}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Navigation column */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-xs font-extrabold tracking-wider text-cyanbrand-300 uppercase">
              Navegación
            </h3>
            <ul className="mt-3.5 space-y-2 text-sm">
              {PRIMARY_NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="font-medium text-slate-200 transition-colors hover:text-white focus-visible:outline-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/preguntas-frecuentes"
                  className="font-medium text-slate-200 transition-colors hover:text-white focus-visible:outline-white"
                >
                  Preguntas Frecuentes
                </Link>
              </li>
            </ul>
          </div>

          {/* Product categories column */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-xs font-extrabold tracking-wider text-cyanbrand-300 uppercase">
              Productos (14 Líneas)
            </h3>
            <ul className="mt-3.5 space-y-2 text-sm">
              {featuredCategories.map((category) => (
                <li key={category.id}>
                  <Link
                    href={`/productos?categoria=${category.id}`}
                    className="text-slate-200 transition-colors hover:text-white focus-visible:outline-white"
                  >
                    {category.label}
                  </Link>
                </li>
              ))}
              <li className="pt-0.5">
                <Link
                  href="/productos"
                  className="font-bold text-clinical-300 transition-colors hover:text-white focus-visible:outline-white"
                >
                  Ver todas las categorías →
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact details column */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-xs font-extrabold tracking-wider text-cyanbrand-300 uppercase">
              Planta y Contacto
            </h3>
            <ul className="mt-3.5 space-y-2.5 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-cyanbrand-400"
                  aria-hidden="true"
                />
                <span>{SITE_META.location}</span>
              </li>
              <li className="flex items-start gap-2.5 tabular-nums">
                <MessageCircle
                  className="mt-0.5 h-4 w-4 shrink-0 text-clinical-400"
                  aria-hidden="true"
                />
                <a
                  href={SITE_META.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-clinical-300 transition-colors hover:text-white focus-visible:outline-white"
                >
                  {SITE_META.whatsappDisplay}
                </a>
              </li>
              <li className="flex items-start gap-2.5 tabular-nums">
                <Phone
                  className="mt-0.5 h-4 w-4 shrink-0 text-cyanbrand-400"
                  aria-hidden="true"
                />
                <a
                  href={SITE_META.phoneHref}
                  className="transition-colors hover:text-white focus-visible:outline-white"
                >
                  {SITE_META.phoneDisplay}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail
                  className="mt-0.5 h-4 w-4 shrink-0 text-cyanbrand-400"
                  aria-hidden="true"
                />
                <a
                  href={SITE_META.emailHref}
                  className="break-all transition-colors hover:text-white focus-visible:outline-white"
                >
                  {SITE_META.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock
                  className="mt-0.5 h-4 w-4 shrink-0 text-cyanbrand-400"
                  aria-hidden="true"
                />
                <span>{SITE_META.businessHours}</span>
              </li>
            </ul>
          </div>
        </div>
      </Container>

      {/* Flush bottom legal bar */}
      <div className="border-t border-white/15 bg-black/30">
        <Container className="flex flex-col gap-2 py-4 text-xs text-slate-300 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {currentYear} {SITE_META.brandName}. Todos los derechos reservados.
          </p>
          <p>
            Fábrica de Amoblamientos Hospitalarios · {SITE_META.location} ·{' '}
            {SITE_META.domain}
          </p>
        </Container>
      </div>
    </footer>
  );
}
