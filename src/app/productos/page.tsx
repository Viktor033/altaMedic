import type { Metadata } from 'next';
import { ArrowRight, MessageCircle } from 'lucide-react';
import {
  getCatalogProductById,
  isCatalogCategoryId,
} from '@/data/catalog';
import { SITE_META } from '@/data/landing-content';
import type { CatalogCategoryId } from '@/types/landing';
import { buildPageMetadata } from '@/lib/seo';
import { ProductCatalogSection } from '@/components/sections/ProductCatalogSection';
import { LinkButton, PageHeader } from '@/components/ui';

export const metadata: Metadata = buildPageMetadata({
  title: 'Productos — Catálogo de 14 Categorías y Fichas Técnicas',
  description:
    'Catálogo oficial de fábrica Altamedic con fichas técnicas completas: Camas Manuales, Camas y Mesas Eléctricas, Camillas de Transporte y Consultorios, Parto, Cunas, Carros, Porta Sueros, Porta Tubos, Biombos, Mesas, Taburetes, Pedicuría y Especial Kinesiología.',
  path: '/productos',
  keywords: [
    'camas manuales hospitalarias',
    'cama eléctrica de internación style',
    'camilla de transporte altura regulable',
    'sillón de parto',
    'cuna de segunda infancia',
    'carro de curaciones',
    'porta suero rodante',
    'porta tubo de o2',
    'biombo tres cuerpos',
  ],
});

interface ProductosPageProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

function getSingleParam(
  value: string | string[] | undefined
): string | undefined {
  return Array.isArray(value) ? value[0] : value;
}

export default async function ProductosPage({
  searchParams,
}: ProductosPageProps) {
  const resolved = await searchParams;
  const rawCategory = getSingleParam(resolved.categoria);
  const rawProduct = getSingleParam(resolved.producto);

  const matchedProduct = getCatalogProductById(rawProduct);
  const initialCategory: 'todas' | CatalogCategoryId = isCatalogCategoryId(
    rawCategory
  )
    ? rawCategory
    : matchedProduct
      ? matchedProduct.category
      : 'todas';

  return (
    <>
      <PageHeader
        eyebrow="Catálogo Oficial de Fábrica · 14 Categorías"
        title="Amoblamiento hospitalario y fichas técnicas"
        description="Explorá nuestras 14 categorías de fabricación propia en Capitán Bermúdez, Santa Fe. Consultá peso, carga dinámica, dimensiones, alturas y variantes en cada ficha técnica o solicitá tu presupuesto directo."
        breadcrumbs={[
          { label: 'Inicio', href: '/inicio' },
          { label: 'Productos' },
        ]}
        actions={
          <>
            <LinkButton href="/contacto" variant="primary" size="md">
              Solicitar cotización
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </LinkButton>
            <LinkButton
              href={SITE_META.whatsappHref}
              variant="outline"
              size="md"
              external
              className="border-clinical-600 text-clinical-800 hover:bg-clinical-600 hover:text-white"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              WhatsApp Ventas
            </LinkButton>
          </>
        }
      />

      <ProductCatalogSection
        key={`${initialCategory}-${matchedProduct?.id ?? ''}`}
        initialCategory={initialCategory}
        initialProductId={matchedProduct?.id}
        quoteMode="navigate-contact"
        showSearch
        hideHeading
      />
    </>
  );
}
