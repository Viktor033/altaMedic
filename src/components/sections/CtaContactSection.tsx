import {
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
import { InquiryForm } from '@/components/forms';
import { Container, SectionHeading } from '@/components/ui';

function ChannelIcon({ kind }: { kind: 'whatsapp' | 'phone' | 'email' }) {
  if (kind === 'whatsapp') {
    return <MessageCircle className="h-5 w-5" aria-hidden="true" />;
  }
  if (kind === 'email') {
    return <Mail className="h-5 w-5" aria-hidden="true" />;
  }
  return <Phone className="h-5 w-5" aria-hidden="true" />;
}

export function CtaContactSection() {
  return (
    <section
      id="contacto"
      aria-labelledby="contacto-heading"
      className="border-t border-slate-200 bg-white py-12 sm:py-16"
    >
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Direct contact and factory channels */}
          <div className="lg:col-span-5">
            <SectionHeading
              id="contacto-heading"
              eyebrow="Cotización B2B Directa de Fábrica"
              title="Solicitá presupuesto para tu institución o consultorio"
              description="Atención personalizada directamente desde nuestra planta en Capitán Bermúdez, Santa Fe. Cotizamos unidades, lotes, diseños personalizados y licitaciones."
            />

            <div className="mt-8 space-y-3.5">
              {CONTACT_CHANNELS.map((channel) => (
                <a
                  key={channel.label}
                  href={channel.href}
                  target={channel.external ? '_blank' : undefined}
                  rel={channel.external ? 'noopener noreferrer' : undefined}
                  className="flex items-start gap-4 rounded-2xl border-2 border-slate-300 bg-surface-canvas p-4 transition-colors hover:border-brand-600 hover:bg-brand-50/60"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-600 text-white">
                    <ChannelIcon kind={channel.kind} />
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

              <div className="rounded-2xl border border-slate-300 bg-white p-4 text-sm text-slate-800">
                <div className="flex items-start gap-3">
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-clinical-600"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-bold text-slate-900">Planta Industrial</p>
                    <p className="text-slate-700">{SITE_META.location}</p>
                  </div>
                </div>
                <div className="mt-3 flex items-start gap-3 border-t border-slate-200 pt-3">
                  <Clock
                    className="mt-0.5 h-4 w-4 shrink-0 text-clinical-600"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-bold text-slate-900">Horario de atención</p>
                    <p className="text-slate-700">{SITE_META.businessHours}</p>
                  </div>
                </div>
                <div className="mt-3 flex flex-wrap gap-2 border-t border-slate-200 pt-3">
                  {SOCIAL_LINKS.map((social) => (
                    <a
                      key={social.name}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-brand-600/30 bg-brand-50 px-3 py-1.5 text-xs font-bold text-brand-800 hover:bg-brand-600 hover:text-white"
                    >
                      <span>{social.name}</span>
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Shared InquiryForm */}
          <div className="lg:col-span-7">
            <InquiryForm />
          </div>
        </div>
      </Container>
    </section>
  );
}
