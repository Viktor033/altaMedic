import { ArrowUpRight, Ruler } from 'lucide-react';
import { CATALOG_CATEGORIES } from '@/data/catalog';
import {
  Badge,
  Card,
  ClinicalIcon,
  Container,
  LinkButton,
  SectionHeading,
} from '@/components/ui';

export function ProductLinesSection() {
  const featuredCategories = CATALOG_CATEGORIES.filter((cat) => cat.featured);

  return (
    <section
      id="equipamiento"
      aria-labelledby="equipamiento-heading"
      className="border-y border-slate-200 bg-white py-16 sm:py-20 lg:py-24"
    >
      <Container>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            id="equipamiento-heading"
            eyebrow="Catálogo de Fabricación Propia"
            title="Categorías destacadas de amoblamiento hospitalario"
            description="Conocé nuestras líneas más solicitadas o navegá las 14 categorías completas en la sección Productos."
          />
          <div className="shrink-0">
            <LinkButton href="/productos" variant="primary" size="md">
              Ver las 14 categorías
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </LinkButton>
          </div>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featuredCategories.map((category) => (
            <Card
              key={category.id}
              variant="default"
              className="flex flex-col justify-between p-6 hover:border-brand-600 hover:shadow-clinical"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-600 text-white">
                    <ClinicalIcon name={category.icon} className="h-6 w-6" />
                  </span>
                  <Badge variant="clinical">Fábrica propia</Badge>
                </div>

                <h3 className="mt-5 font-display text-xl font-bold tracking-tight text-slate-900">
                  {category.label}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-700">
                  {category.shortDescription}
                </p>
              </div>

              <div className="mt-6 pt-2">
                <LinkButton
                  href={`/productos?categoria=${category.id}`}
                  variant="outline"
                  size="sm"
                  className="w-full justify-between"
                >
                  <span>Explorar línea</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </LinkButton>
              </div>
            </Card>
          ))}

          <Card
            variant="clinical"
            className="flex flex-col justify-between p-6"
          >
            <div>
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-900 text-white">
                <Ruler className="h-6 w-6" aria-hidden="true" />
              </span>
              <Badge variant="brand" className="mt-5">
                Diseños Personalizados
              </Badge>
              <h3 className="mt-3 font-display text-xl font-bold tracking-tight text-slate-900">
                ¿Necesitás medidas especiales o equipamiento a pedido?
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-800">
                Adaptamos cualquiera de nuestras 14 categorías o desarrollamos
                unidades según pliego y arquitectura hospitalaria.
              </p>
            </div>

            <div className="mt-6">
              <LinkButton
                href="/contacto?tipo=diseno-medida"
                variant="secondary"
                size="md"
                className="w-full"
              >
                Solicitar diseño personalizado
              </LinkButton>
            </div>
          </Card>
        </div>
      </Container>
    </section>
  );
}
