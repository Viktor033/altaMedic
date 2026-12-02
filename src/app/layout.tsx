import type { Metadata, Viewport } from 'next';
import { Inter, Plus_Jakarta_Sans } from 'next/font/google';
import type { ReactNode } from 'react';
import { SiteFooter, SiteHeader } from '@/components/layout';
import { BackToTopButton, SkipLink } from '@/components/ui';
import {
  SITE_URL,
  buildOrganizationJsonLd,
  serializeJsonLd,
} from '@/lib/seo';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  preload: true,
  adjustFontFallback: true,
  fallback: ['system-ui', '-apple-system', 'sans-serif'],
  variable: '--font-inter',
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['600', '700', '800'],
  display: 'swap',
  preload: true,
  adjustFontFallback: true,
  fallback: ['system-ui', '-apple-system', 'sans-serif'],
  variable: '--font-jakarta',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Altamedic | Amoblamiento Hospitalario y Equipamiento Médico',
    template: '%s | Altamedic',
  },
  description:
    'Más de 30 años fabricando amoblamiento hospitalario y equipamiento médico en Argentina: camas manuales y eléctricas, camillas, carros, diseños a medida y envíos a todo el país.',
  keywords: [
    'amoblamiento hospitalario',
    'equipamiento médico Argentina',
    'camas hospitalarias',
    'camillas de consultorio',
    'mobiliario clínico',
    'Altamedic Santa Fe',
  ],
  alternates: {
    canonical: '/inicio',
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: 'website',
    locale: 'es_AR',
    url: `${SITE_URL}/inicio`,
    siteName: 'Altamedic',
    title: 'Altamedic | Amoblamiento Hospitalario y Equipamiento Médico',
    description:
      'Fabricación nacional de camas, camillas, carros y mobiliario médico con diseños a medida, respaldo ANMAT y envíos a todo el país.',
    images: [
      {
        url: '/opengraph-image',
        width: 1200,
        height: 630,
        alt: 'Altamedic — Amoblamiento Hospitalario y Equipamiento Médico',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Altamedic | Amoblamiento Hospitalario y Equipamiento Médico',
    description:
      'Fabricación nacional de camas, camillas, carros y mobiliario médico con diseños a medida, respaldo ANMAT y envíos a todo el país.',
    images: ['/opengraph-image'],
  },
};

export const viewport: Viewport = {
  themeColor: '#0047AB',
  width: 'device-width',
  initialScale: 1,
};

interface RootLayoutProps {
  children: ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  const organizationJsonLd = serializeJsonLd(buildOrganizationJsonLd());

  return (
    <html
      lang="es-AR"
      className={`${inter.variable} ${plusJakartaSans.variable}`}
    >
      <body className="flex min-h-screen flex-col font-sans antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: organizationJsonLd }}
        />
        <SkipLink />
        <SiteHeader />
        <main id="contenido-principal" className="flex-1">
          {children}
        </main>
        <SiteFooter />
        <BackToTopButton />
      </body>
    </html>
  );
}
