import type { Metadata } from 'next';
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import {
  CONTACT_CHANNELS,
  SITE_META,
  SOCIAL_LINKS,
} from '@/data/landing-content';
import { CONTACT_PREP_ITEMS } from '@/data/pages-content';
import {
  isValidEstimatedQuantity,
  isValidInquiryType,
  isValidProductCategory,
  isValidSegment,
} from '@/lib/validation/inquiry';
import { buildPageMetadata } from '@/lib/seo';
import { InquiryForm } from '@/components/forms';
import {
  Card,
  Container,
  LinkButton,
  PageHeader,
} from '@/components/ui';

export const metadata: Metadata = buildPageMetadata({
  title: 'Contacto — Presupuestos y Planta en Capitán Bermúdez, Santa Fe',
  description:
    'Contactá directamente a la fábrica Altamedic en 25 de Mayo 367, Capitán Bermúdez, Santa Fe. Teléfonos +54 341 3200336 / +54 341 4913682, email altamedic@netcoop.com.ar y formulario de cotización.',
  path: '/contacto',
});

interface ContactoPageProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

function getSingleParam(
  value: string | string[] | undefined
): string | undefined {
  return Array.isArray(value) ? value[0] : value;
}

function ContactChannelIcon({ kind }: { kind: 'whatsapp' | 'phone' | 'email' }) {
  if (kind === 'whatsapp') {
    return <MessageCircle className="h-5 w-5" aria-hidden="true" />;
  }
  if (kind === 'email') {
    return <Mail className="h-5 w-5" aria-hidden="true" />;
  }
  return <Phone className="h-5 w-5" aria-hidden="true" />;
}

export default async function ContactoPage({ searchParams }: ContactoPageProps) {
  const resolvedParams = await searchParams;
  const rawSegment = getSingleParam(resolvedParams.sector);
  const rawCategory = getSingleParam(resolvedParams.categoria);
  const rawQuantity = getSingleParam(resolvedParams.cantidad);
  const rawType = getSingleParam(resolvedParams.tipo);
  const rawProduct = getSingleParam(resolvedParams.producto);

  const defaultSegment = isValidSegment(rawSegment) ? rawSegment : 'hospitales';
  const defaultProductCategory = isValidProductCategory(rawCategory)
    ? rawCategory
    : 'camas-manuales';
  const defaultEstimatedQuantity = isValidEstimatedQuantity(rawQuantity)
    ? rawQuantity
    : '1-5';
  const defaultInquiryType = isValidInquiryType(rawType)
    ? rawType
    : 'presupuesto';
  const defaultProductName =
    rawProduct && rawProduct.trim().length > 0
      ? rawProduct.trim().slice(0, 100)
      : undefined;

  return (
    <>
      <PageHeader
        eyebrow="Contacto Directo de Fábrica"
        title="Solicitá tu presupuesto o asesoramiento en Capitán Bermúdez"
        description="Atendemos consultas de hospitales, clínicas, consultorios y licitaciones en todo el país. Completá el formulario o comunicate por WhatsApp, teléfono fijo o correo electrónico."
        breadcrumbs={[
          { label: 'Inicio', href: '/inicio' },
          { label: 'Contacto' },
        ]}
      />

      <section
        aria-label="Canales de contacto, formulario de cotización y ubicación en Capitán Bermúdez"
        className="bg-surface-canvas py-14 sm:py-16 lg:py-20"
      >
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            {/* Left column: Phones, Email, Socials, Address & Checklist */}
            <div className="space-y-6 lg:col-span-5">
              <div className="space-y-3.5">
                {CONTACT_CHANNELS.map((channel) => (
                  <a
                    key={channel.label}
                    href={channel.href}
                    target={channel.external ? '_blank' : undefined}
                    rel={channel.external ? 'noopener noreferrer' : undefined}
                    className="flex items-start gap-4 rounded-2xl border-2 border-slate-300 bg-white p-4 shadow-sm transition-colors hover:border-brand-600 hover:bg-brand-50/50"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-600 text-white">
                      <ContactChannelIcon kind={channel.kind} />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-xs font-bold tracking-wide text-slate-700 uppercase">
                        {channel.label}
                      </span>
                      <span className="mt-0.5 block break-all font-display text-lg font-bold text-slate-900 tabular-nums">
                        {channel.value}
                      </span>
                      <span className="mt-0.5 block text-xs text-slate-700">
                        {channel.helper}
                      </span>
                    </span>
                  </a>
                ))}
              </div>

              {/* Address, Hours & Socials Card */}
              <Card variant="default" className="p-5">
                <div className="flex items-start gap-3">
                  <MapPin
                    className="mt-0.5 h-5 w-5 shrink-0 text-clinical-600"
                    aria-hidden="true"
                  />
                  <div className="text-sm">
                    <p className="font-bold text-slate-900">Planta Industrial</p>
                    <p className="mt-0.5 font-medium text-slate-800">
                      {SITE_META.location}
                    </p>
                  </div>
                </div>
                <div className="mt-4 flex items-start gap-3 border-t border-slate-200 pt-4">
                  <Clock
                    className="mt-0.5 h-5 w-5 shrink-0 text-clinical-600"
                    aria-hidden="true"
                  />
                  <div className="text-sm">
                    <p className="font-bold text-slate-900">Horario de atención</p>
                    <p className="mt-0.5 text-slate-700">
                      {SITE_META.businessHours}
                    </p>
                  </div>
                </div>

                <div className="mt-4 border-t border-slate-200 pt-4">
                  <p className="text-xs font-bold tracking-wide text-slate-700 uppercase">
                    Redes Sociales
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-2.5">
                    {SOCIAL_LINKS.map((social) => (
                      <a
                        key={social.name}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[40px] items-center gap-2 rounded-xl border-2 border-brand-600/30 bg-brand-50/70 px-3.5 py-1.5 text-xs font-bold text-brand-800 transition-colors hover:border-brand-600 hover:bg-brand-600 hover:text-white"
                      >
                        <span>{social.name}</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    ))}
                  </div>
                </div>
              </Card>

              {/* Quote prep guide */}
              <Card variant="clinical" className="p-5">
                <h2 className="font-display text-base font-bold text-slate-900">
                  Qué incluir para agilizar tu presupuesto
                </h2>
                <ul className="mt-4 space-y-3">
                  {CONTACT_PREP_ITEMS.map((item) => (
                    <li key={item.title} className="flex items-start gap-2.5 text-sm">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-clinical-600"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="font-bold text-slate-900">{item.title}</p>
                        <p className="text-xs leading-relaxed text-slate-700">
                          {item.detail}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
                <div className="mt-5 border-t border-brand-600/20 pt-4">
                  <LinkButton
                    href="/preguntas-frecuentes"
                    variant="ghost"
                    size="sm"
                    className="px-0 font-bold text-brand-800 hover:bg-transparent hover:text-brand-900"
                  >
                    Ver preguntas frecuentes
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </LinkButton>
                </div>
              </Card>
            </div>

            {/* Right column: Reusable validated InquiryForm */}
            <div className="lg:col-span-7">
              <InquiryForm
                key={`${defaultSegment}-${defaultProductCategory}-${defaultEstimatedQuantity}-${defaultInquiryType}-${defaultProductName ?? ''}`}
                headingAs="h2"
                defaultSegment={defaultSegment}
                defaultProductCategory={defaultProductCategory}
                defaultEstimatedQuantity={defaultEstimatedQuantity}
                defaultInquiryType={defaultInquiryType}
                defaultProductName={defaultProductName}
              />
            </div>
          </div>

          {/* Capitán Bermúdez Map Embed */}
          <div className="mt-12">
            <Card variant="elevated" className="overflow-hidden">
              <div className="flex flex-col justify-between gap-3 border-b border-slate-200 bg-brand-900 px-6 py-4 text-white sm:flex-row sm:items-center">
                <div>
                  <p className="text-xs font-bold tracking-wider text-cyanbrand-300 uppercase">
                    Ubicación de Planta Industrial
                  </p>
                  <h2 className="mt-0.5 font-display text-lg font-bold">
                    {SITE_META.location}
                  </h2>
                </div>
                <LinkButton
                  href={SITE_META.mapsExternalUrl}
                  variant="inverted"
                  size="sm"
                  external
                >
                  Abrir en Google Maps
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </LinkButton>
              </div>
              <div className="relative h-[320px] w-full bg-slate-100 sm:h-[380px]">
                <iframe
                  title="Mapa de ubicación de Altamedic en 25 de Mayo 367, Capitán Bermúdez, Santa Fe, Argentina"
                  src={SITE_META.mapsEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full w-full border-0"
                />
              </div>
            </Card>
          </div>
        </Container>
      </section>
    </>
  );
}
