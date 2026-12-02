import { existsSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { getCatalogProductById } from '@/data/catalog';

export type HeroVisualVariant = 'bed' | 'stretcher' | 'cart' | 'kinesiology';

export interface HeroShowcaseSlide {
  productId: string;
  code: string;
  title: string;
  shortLabel: string;
  categoryLabel: string;
  dimensionsLabel: string;
  loadLabel: string;
  heightLabel: string;
  metaSummary: string;
  href: string;
  imageSrc: string | null;
  imageAlt: string;
  visualVariant: HeroVisualVariant;
}

interface HeroSlideConfig {
  productId: string;
  fallbackCode: string;
  fallbackTitle: string;
  shortLabel: string;
  fallbackCategory: string;
  fallbackDimensions: string;
  fallbackLoad: string;
  fallbackHeight: string;
  metaSummary: string;
  visualVariant: HeroVisualVariant;
  matchTokens: readonly string[];
}

const IMAGE_EXTENSIONS = new Set(['.webp', '.avif', '.png', '.jpg', '.jpeg']);

const HERO_SLIDE_CONFIGS: readonly HeroSlideConfig[] = [
  {
    productId: 'cama-electrica-internacion-style',
    fallbackCode: 'AM-CE10',
    fallbackTitle: 'Cama Eléctrica de Internación Style',
    shortLabel: 'Cama Eléctrica Style',
    fallbackCategory: 'Camas y Mesas Eléctricas',
    fallbackDimensions: '215 × 98 cm',
    fallbackLoad: '230 kg',
    fallbackHeight: '44–82 cm',
    metaSummary: '44–82 cm · 230 kg',
    visualVariant: 'bed',
    matchTokens: ['am-ce10', 'ce10', 'style', 'cama-electrica', 'cama_electrica', 'cama'],
  },
  {
    productId: 'camilla-transporte-altura-regulable',
    fallbackCode: 'AM-CT10',
    fallbackTitle: 'Camilla de Transporte Altura Regulable',
    shortLabel: 'Camilla Altura Regulable',
    fallbackCategory: 'Camillas de Transporte',
    fallbackDimensions: '204 × 74 cm',
    fallbackLoad: '200 kg',
    fallbackHeight: '58–88 cm',
    metaSummary: '58–88 cm · 200 kg',
    visualVariant: 'stretcher',
    matchTokens: ['am-ct10', 'ct10', 'transporte', 'camilla-transporte', 'camilla_transporte', 'camilla'],
  },
  {
    productId: 'carro-de-curaciones',
    fallbackCode: 'AM-CA10',
    fallbackTitle: 'Carro de Curaciones',
    shortLabel: 'Carro de Curaciones',
    fallbackCategory: 'Carros',
    fallbackDimensions: '80 × 52 cm',
    fallbackLoad: '80 kg',
    fallbackHeight: '88 cm',
    metaSummary: 'AISI 304 · 80 kg',
    visualVariant: 'cart',
    matchTokens: ['am-ca10', 'ca10', 'curaciones', 'carro-curaciones', 'carro_curaciones', 'carro'],
  },
  {
    productId: 'camilla-reforzada-especial-kinesiologia',
    fallbackCode: 'AM-KI10',
    fallbackTitle: 'Camilla Reforzada Especial Kinesiología',
    shortLabel: 'Especial Kinesiología',
    fallbackCategory: 'Especial Kinesiología',
    fallbackDimensions: '195 × 72 cm',
    fallbackLoad: '240 kg',
    fallbackHeight: '55–85 cm',
    metaSummary: 'Reforzada · 240 kg',
    visualVariant: 'kinesiology',
    matchTokens: ['am-ki10', 'ki10', 'kinesiologia', 'kinesio', 'rehabilitacion'],
  },
];

function collectPublicImages(
  rootDir: string,
  currentDir: string,
  depth = 0
): string[] {
  if (depth > 3 || !existsSync(currentDir)) {
    return [];
  }

  const results: string[] = [];

  try {
    const entries = readdirSync(currentDir, { withFileTypes: true });
    for (const entry of entries) {
      if (entry.name.startsWith('.')) {
        continue;
      }

      const fullPath = path.join(currentDir, entry.name);
      if (entry.isDirectory()) {
        results.push(...collectPublicImages(rootDir, fullPath, depth + 1));
      } else if (entry.isFile()) {
        const ext = path.extname(entry.name).toLowerCase();
        if (IMAGE_EXTENSIONS.has(ext)) {
          const relative = path.relative(rootDir, fullPath).split(path.sep);
          const webPath = `/${relative.map((segment) => encodeURIComponent(segment)).join('/')}`;
          results.push(webPath);
        }
      }
    }
  } catch {
    return results;
  }

  return results;
}

function normalizeForMatch(value: string): string {
  return decodeURIComponent(value)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
}

function findBestMatchingImage(
  candidatePaths: readonly string[],
  usedPaths: Set<string>,
  tokens: readonly string[]
): string | null {
  // Ignore logo/brand/favicon banners when matching product photos
  const productCandidates = candidatePaths.filter((candidate) => {
    const normalized = normalizeForMatch(candidate);
    return (
      !normalized.includes('logo') &&
      !normalized.includes('favicon') &&
      !normalized.includes('icon') &&
      !normalized.includes('og-') &&
      !normalized.includes('opengraph')
    );
  });

  for (const token of tokens) {
    const match = productCandidates.find((candidate) => {
      if (usedPaths.has(candidate)) {
        return false;
      }
      return normalizeForMatch(candidate).includes(token);
    });

    if (match) {
      usedPaths.add(match);
      return match;
    }
  }

  return null;
}

/**
 * Resolves Hero showcase slides on the server by matching real image assets inside `public/`
 * against Altamedic's flagship catalog models. Falls back cleanly to `imageSrc: null`
 * (rendering technical SVG blueprints) whenever a matching file is not present yet.
 */
export function resolveHeroShowcaseSlides(): HeroShowcaseSlide[] {
  const publicDir = path.join(process.cwd(), 'public');
  const discoveredImages = collectPublicImages(publicDir, publicDir);
  const usedPaths = new Set<string>();

  return HERO_SLIDE_CONFIGS.map((config) => {
    const catalogProduct = getCatalogProductById(config.productId);
    const code = catalogProduct?.code ?? config.fallbackCode;
    const title = catalogProduct?.name ?? config.fallbackTitle;
    const categoryLabel =
      catalogProduct?.categoryLabel ?? config.fallbackCategory;

    const specs = catalogProduct?.technicalSpecs;
    const rawDimensions = specs?.dimensions ?? config.fallbackDimensions;
    const dimensionsLabel = rawDimensions.split('(')[0]?.trim() || config.fallbackDimensions;
    const loadLabel = specs?.dynamicLoad ?? config.fallbackLoad;
    const heightLabel =
      specs?.minHeight && specs?.maxHeight
        ? `${specs.minHeight.replace(' cm', '')}–${specs.maxHeight}`
        : specs?.fixedHeight ?? config.fallbackHeight;

    const matchedImage = findBestMatchingImage(
      discoveredImages,
      usedPaths,
      config.matchTokens
    );

    return {
      productId: config.productId,
      code,
      title,
      shortLabel: config.shortLabel,
      categoryLabel,
      dimensionsLabel,
      loadLabel,
      heightLabel,
      metaSummary: config.metaSummary,
      href: `/productos?producto=${config.productId}`,
      imageSrc: matchedImage,
      imageAlt: `${title} (${code}) — ${categoryLabel} fabricada por Altamedic`,
      visualVariant: config.visualVariant,
    };
  });
}
