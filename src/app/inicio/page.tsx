import type { Metadata } from 'next';
import { LandingPage } from '@/components/sections';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Inicio — Amoblamiento Hospitalario y Equipamiento Médico',
  description:
    'Fabricamos camas hospitalarias manuales y eléctricas, camillas, carros y mobiliario médico a medida en Capitán Bermúdez, Santa Fe, con respaldo ANMAT y envíos a todo el país.',
  path: '/inicio',
});

/**
 * `/inicio` mirrors the primary Altamedic entry URL with full SSR/SSG content.
 */
export default function InicioPage() {
  return <LandingPage />;
}
