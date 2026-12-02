import type { CatalogCategoryId, IconName } from './landing';

export interface ProductSpecRow {
  key: string;
  label: string;
  value: string;
}

/**
 * Strongly typed dynamic technical specifications for hospital furniture.
 * Only populated dimensions/attributes are rendered in spec tables.
 */
export interface ProductTechnicalSpecs {
  weight?: string;
  dynamicLoad?: string;
  dimensions?: string;
  minHeight?: string;
  maxHeight?: string;
  fixedHeight?: string;
  wheels?: string;
  extra?: readonly ProductSpecRow[];
}

export interface CatalogCategoryMeta {
  id: CatalogCategoryId;
  label: string;
  shortDescription: string;
  group: 'internacion' | 'consultorios' | 'auxiliares';
  icon: IconName;
  featured?: boolean;
}

export interface CatalogProduct {
  id: string;
  code: string;
  name: string;
  category: CatalogCategoryId;
  categoryLabel: string;
  badge?: string;
  summary: string;
  features: readonly string[];
  optionalNotes?: readonly string[];
  technicalSpecs: ProductTechnicalSpecs;
  icon: IconName;
  featured?: boolean;
}

/**
 * Converts a strongly typed `ProductTechnicalSpecs` object into ordered rows
 * for responsive specification tables without empty or placeholder cells.
 */
export function buildTechnicalSpecRows(
  specs: ProductTechnicalSpecs
): ProductSpecRow[] {
  const rows: ProductSpecRow[] = [];

  if (specs.dimensions) {
    rows.push({
      key: 'dimensions',
      label: 'Dimensiones',
      value: specs.dimensions,
    });
  }

  if (specs.minHeight && specs.maxHeight) {
    rows.push({
      key: 'height-range',
      label: 'Altura mín. / máx.',
      value: `${specs.minHeight} a ${specs.maxHeight}`,
    });
  } else {
    if (specs.minHeight) {
      rows.push({
        key: 'min-height',
        label: 'Altura mínima',
        value: specs.minHeight,
      });
    }
    if (specs.maxHeight) {
      rows.push({
        key: 'max-height',
        label: 'Altura máxima',
        value: specs.maxHeight,
      });
    }
  }

  if (specs.fixedHeight) {
    rows.push({
      key: 'fixed-height',
      label: 'Altura de trabajo',
      value: specs.fixedHeight,
    });
  }

  if (specs.dynamicLoad) {
    rows.push({
      key: 'dynamic-load',
      label: 'Carga dinámica',
      value: specs.dynamicLoad,
    });
  }

  if (specs.weight) {
    rows.push({
      key: 'weight',
      label: 'Peso aproximado',
      value: specs.weight,
    });
  }

  if (specs.wheels) {
    rows.push({
      key: 'wheels',
      label: 'Ruedas / apoyos',
      value: specs.wheels,
    });
  }

  if (specs.extra && specs.extra.length > 0) {
    rows.push(...specs.extra);
  }

  return rows;
}
