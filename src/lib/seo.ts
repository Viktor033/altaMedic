import type { Metadata } from 'next';
import { SITE_META } from '@/data/landing-content';

const rawSiteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  process.env.URL ||
  'https://altamedic.com.ar';

export const SITE_URL = rawSiteUrl.replace(/\/+$/, '');

interface BuildPageMetadataInput {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
}

/**
 * Generates consistent, route-specific SEO, Open Graph, and Twitter Card metadata.
 */
export function buildPageMetadata({
  title,
  description,
  path,
  keywords,
}: BuildPageMetadataInput): Metadata {
  const fullTitle = `${title} | ${SITE_META.brandName}`;
  const canonicalUrl = `${SITE_URL}${path}`;

  return {
    title,
    description,
    ...(keywords ? { keywords } : {}),
    alternates: {
      canonical: path,
    },
    openGraph: {
      type: 'website',
      locale: 'es_AR',
      url: canonicalUrl,
      siteName: SITE_META.brandName,
      title: fullTitle,
      description,
      images: [
        {
          url: '/opengraph-image',
          width: 1200,
          height: 630,
          alt: `${SITE_META.brandName} — ${SITE_META.tagline}`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images: ['/opengraph-image'],
    },
  };
}

/**
 * Safely serializes JSON-LD payloads, escaping HTML-sensitive characters to prevent script breakouts.
 */
export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data)
    .replace(/</g, '\\u003c')
    .replace(/>/g, '\\u003e')
    .replace(/&/g, '\\u0026')
    .replace(/\u2028/g, '\\u2028')
    .replace(/\u2029/g, '\\u2029');
}

export function buildOrganizationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: SITE_META.brandName,
    url: SITE_URL,
    email: SITE_META.email,
    description:
      'Empresa familiar argentina con más de 30 años fabricando amoblamiento hospitalario y equipamiento médico en Capitán Bermúdez, Santa Fe, con envíos a todo el país.',
    telephone: '+54-341-4913682',
    address: {
      '@type': 'PostalAddress',
      streetAddress: SITE_META.streetAddress,
      addressLocality: 'Capitán Bermúdez',
      addressRegion: 'Santa Fe',
      addressCountry: 'AR',
    },
    areaServed: {
      '@type': 'Country',
      name: 'Argentina',
    },
    contactPoint: [
      {
        '@type': 'ContactPoint',
        contactType: 'sales',
        telephone: '+54-341-3200336',
        email: SITE_META.email,
        areaServed: 'AR',
        availableLanguage: ['Spanish'],
      },
      {
        '@type': 'ContactPoint',
        contactType: 'customer support',
        telephone: '+54-341-4913682',
        email: SITE_META.email,
        areaServed: 'AR',
        availableLanguage: ['Spanish'],
      },
    ],
  };
}
