'use client';

import {
  useCallback,
  useEffect,
  useState,
  type FocusEvent,
  type KeyboardEvent,
} from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
} from 'lucide-react';
import type { HeroShowcaseSlide } from '@/lib/media/resolve-hero-images';
import { cn } from '@/lib/cn';
import { HeroBlueprintIllustration } from './HeroBlueprintIllustration';

const AUTOPLAY_INTERVAL_MS = 4500;

export interface HeroShowcaseCarouselProps {
  slides: readonly HeroShowcaseSlide[];
}

export function HeroShowcaseCarousel({ slides }: HeroShowcaseCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocusedWithin, setIsFocusedWithin] = useState(false);
  const [isManuallyPaused, setIsManuallyPaused] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const totalSlides = slides.length;
  const safeIndex = totalSlides > 0 ? activeIndex % totalSlides : 0;
  const activeSlide = slides[safeIndex];

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const syncPreference = () => setPrefersReducedMotion(mediaQuery.matches);
    syncPreference();

    mediaQuery.addEventListener('change', syncPreference);
    return () => mediaQuery.removeEventListener('change', syncPreference);
  }, []);

  const goToIndex = useCallback(
    (index: number) => {
      if (totalSlides === 0) {
        return;
      }
      const normalized = ((index % totalSlides) + totalSlides) % totalSlides;
      setActiveIndex(normalized);
    },
    [totalSlides]
  );

  const goToPrevious = useCallback(() => {
    goToIndex(safeIndex - 1);
  }, [goToIndex, safeIndex]);

  const goToNext = useCallback(() => {
    goToIndex(safeIndex + 1);
  }, [goToIndex, safeIndex]);

  const isAutoplayActive =
    totalSlides > 1 &&
    !isHovered &&
    !isFocusedWithin &&
    !isManuallyPaused &&
    !prefersReducedMotion;

  useEffect(() => {
    if (!isAutoplayActive) {
      return;
    }

    const timerId = window.setTimeout(() => {
      setActiveIndex((safeIndex + 1) % totalSlides);
    }, AUTOPLAY_INTERVAL_MS);

    return () => window.clearTimeout(timerId);
  }, [isAutoplayActive, safeIndex, totalSlides]);

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      goToPrevious();
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      goToNext();
    }
  };

  const handleBlur = (event: FocusEvent<HTMLDivElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
      setIsFocusedWithin(false);
    }
  };

  const handleImageError = useCallback((productId: string) => {
    setFailedImages((prev) =>
      prev[productId] ? prev : { ...prev, [productId]: true }
    );
  }, []);

  if (!activeSlide) {
    return null;
  }

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Carrusel de productos destacados de fabricación propia Altamedic"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocus={() => setIsFocusedWithin(true)}
      onBlur={handleBlur}
      onKeyDown={handleKeyDown}
      className="overflow-hidden rounded-2xl border border-white/20 bg-white text-slate-900 shadow-2xl"
    >
      {/* Synchronized header: code, category, product title, and Ficha link */}
      <div className="flex items-center justify-between gap-3 bg-brand-600 px-5 py-3.5 text-white">
        <div className="min-w-0">
          <p className="truncate font-mono text-[11px] font-bold tracking-wider text-cyanbrand-200 uppercase">
            {activeSlide.code} · {activeSlide.categoryLabel}
          </p>
          <p
            aria-live={isAutoplayActive ? 'off' : 'polite'}
            className="truncate font-display text-sm font-extrabold sm:text-[15px]"
          >
            {activeSlide.title}
          </p>
        </div>
        <Link
          href={activeSlide.href}
          className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-white/15 px-3 py-1.5 text-xs font-bold text-white transition-colors hover:bg-white hover:text-brand-800 focus-visible:outline-white"
        >
          Ficha
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>

      <div className="p-4 sm:p-5">
        {/* Fixed-aspect media frame (prevents CLS across images and SVG fallbacks) */}
        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-slate-200 bg-surface-canvas">
          {slides.map((slide, index) => {
            const isActive = index === safeIndex;
            const showRealImage =
              Boolean(slide.imageSrc) && !failedImages[slide.productId];

            return (
              <div
                key={slide.productId}
                role="group"
                aria-roledescription="slide"
                aria-label={`${index + 1} de ${totalSlides}: ${slide.title}`}
                aria-hidden={!isActive}
                className={cn(
                  'absolute inset-0 flex items-center justify-center p-3 transition-all duration-300 ease-out',
                  isActive
                    ? 'z-10 translate-x-0 opacity-100'
                    : 'pointer-events-none z-0 translate-x-2 opacity-0'
                )}
              >
                {showRealImage && slide.imageSrc ? (
                  <Image
                    src={slide.imageSrc}
                    alt={slide.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 460px"
                    priority={index === 0}
                    onError={() => handleImageError(slide.productId)}
                    className="object-contain p-3"
                  />
                ) : (
                  <HeroBlueprintIllustration
                    variant={slide.visualVariant}
                    title={slide.title}
                    dimensionsLabel={slide.dimensionsLabel}
                    loadLabel={slide.loadLabel}
                    heightLabel={slide.heightLabel}
                  />
                )}
              </div>
            );
          })}

          {/* Previous / Next controls */}
          {totalSlides > 1 ? (
            <>
              <button
                type="button"
                onClick={goToPrevious}
                aria-label="Producto anterior"
                className="absolute left-2.5 top-1/2 z-20 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-slate-300 bg-white/95 text-slate-900 shadow-sm transition-colors hover:border-brand-600 hover:bg-brand-600 hover:text-white"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={goToNext}
                aria-label="Siguiente producto"
                className="absolute right-2.5 top-1/2 z-20 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-slate-300 bg-white/95 text-slate-900 shadow-sm transition-colors hover:border-brand-600 hover:bg-brand-600 hover:text-white"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </>
          ) : null}
        </div>

        {/* Dot indicators + pause toggle + slide counter */}
        <div className="mt-3 flex items-center justify-between gap-3">
          <div
            role="group"
            aria-label="Seleccionar producto del carrusel"
            className="flex items-center gap-1.5"
          >
            {slides.map((slide, index) => {
              const isActive = index === safeIndex;
              return (
                <button
                  key={slide.productId}
                  type="button"
                  onClick={() => goToIndex(index)}
                  aria-label={`Ver ${slide.title} (${slide.code})`}
                  aria-current={isActive ? 'true' : undefined}
                  className={cn(
                    'h-2.5 rounded-full transition-all duration-200',
                    isActive
                      ? 'w-7 bg-brand-600'
                      : 'w-2.5 bg-slate-300 hover:bg-brand-400'
                  )}
                />
              );
            })}
          </div>

          <div className="flex items-center gap-2 text-[11px] font-bold text-slate-600 tabular-nums">
            <span>
              {safeIndex + 1} / {totalSlides}
            </span>
            {!prefersReducedMotion ? (
              <button
                type="button"
                onClick={() => setIsManuallyPaused((prev) => !prev)}
                aria-label={
                  isManuallyPaused
                    ? 'Reanudar reproducción automática del carrusel'
                    : 'Pausar reproducción automática del carrusel'
                }
                aria-pressed={isManuallyPaused}
                className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-slate-300 bg-white text-slate-700 transition-colors hover:border-brand-600 hover:text-brand-700"
              >
                {isManuallyPaused ? (
                  <Play className="h-3 w-3" aria-hidden="true" />
                ) : (
                  <Pause className="h-3 w-3" aria-hidden="true" />
                )}
              </button>
            ) : null}
          </div>
        </div>

        {/* Synchronized key spec badges (dimensions, load, height) */}
        <dl className="mt-3.5 grid grid-cols-3 gap-2">
          <div className="rounded-xl border border-slate-200 bg-surface-canvas px-2.5 py-2">
            <dt className="text-[10px] font-bold tracking-wide text-slate-600 uppercase">
              Dimensiones
            </dt>
            <dd className="mt-0.5 truncate text-xs font-extrabold text-slate-900 tabular-nums">
              {activeSlide.dimensionsLabel}
            </dd>
          </div>
          <div className="rounded-xl border border-clinical-600/30 bg-clinical-50 px-2.5 py-2">
            <dt className="text-[10px] font-bold tracking-wide text-clinical-800 uppercase">
              Carga
            </dt>
            <dd className="mt-0.5 truncate text-xs font-extrabold text-clinical-800 tabular-nums">
              {activeSlide.loadLabel}
            </dd>
          </div>
          <div className="rounded-xl border border-brand-600/25 bg-brand-50 px-2.5 py-2">
            <dt className="text-[10px] font-bold tracking-wide text-brand-800 uppercase">
              Altura
            </dt>
            <dd className="mt-0.5 truncate text-xs font-extrabold text-brand-900 tabular-nums">
              {activeSlide.heightLabel}
            </dd>
          </div>
        </dl>

        {/* Clickable product selector list synchronized with the carousel */}
        <div className="mt-4 border-t border-slate-200 pt-3.5">
          <p className="text-[11px] font-bold tracking-wider text-slate-600 uppercase">
            Otras líneas de fabricación propia
          </p>
          <div className="mt-2 grid gap-1.5">
            {slides.map((slide, index) => {
              const isSelected = index === safeIndex;
              return (
                <button
                  key={slide.code}
                  type="button"
                  onClick={() => goToIndex(index)}
                  aria-pressed={isSelected}
                  className={cn(
                    'group flex w-full items-center justify-between gap-3 rounded-xl border px-3 py-2 text-left text-xs transition-colors',
                    isSelected
                      ? 'border-brand-600 bg-brand-50 ring-1 ring-brand-600/25'
                      : 'border-slate-200 bg-surface-canvas hover:border-brand-600 hover:bg-brand-50/60'
                  )}
                >
                  <span className="flex min-w-0 items-center gap-2.5">
                    <span
                      className={cn(
                        'shrink-0 rounded-md px-2 py-0.5 font-mono text-[10px] font-bold',
                        isSelected
                          ? 'bg-brand-600 text-white'
                          : 'bg-brand-900 text-cyanbrand-200'
                      )}
                    >
                      {slide.code}
                    </span>
                    <span
                      className={cn(
                        'truncate font-bold',
                        isSelected
                          ? 'text-brand-900'
                          : 'text-slate-900 group-hover:text-brand-800'
                      )}
                    >
                      {slide.shortLabel}
                    </span>
                  </span>
                  <span className="shrink-0 font-semibold text-clinical-700 tabular-nums">
                    {slide.metaSummary}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
