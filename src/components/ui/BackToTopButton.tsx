'use client';

import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { cn } from '@/lib/cn';

const SCROLL_THRESHOLD_PX = 350;

export interface BackToTopButtonProps {
  threshold?: number;
  className?: string;
}

/**
 * Floating, keyboard-accessible "Volver arriba" button that smoothly appears
 * after scrolling past `350px` and respects `prefers-reduced-motion`.
 */
export function BackToTopButton({
  threshold = SCROLL_THRESHOLD_PX,
  className,
}: BackToTopButtonProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const syncVisibility = () => {
      setIsVisible(window.scrollY > threshold);
    };

    syncVisibility();
    window.addEventListener('scroll', syncVisibility, { passive: true });
    return () => window.removeEventListener('scroll', syncVisibility);
  }, [threshold]);

  const handleScrollToTop = () => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <button
      type="button"
      onClick={handleScrollToTop}
      aria-label="Volver arriba"
      title="Volver arriba"
      aria-hidden={!isVisible}
      tabIndex={isVisible ? 0 : -1}
      className={cn(
        'fixed bottom-5 right-5 z-40 inline-flex h-12 w-12 items-center justify-center rounded-full border-2 border-white/25 bg-brand-600 text-white shadow-clinical-lg transition-all duration-200 hover:bg-clinical-600 hover:shadow-xl active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 sm:bottom-6 sm:right-6',
        isVisible
          ? 'pointer-events-auto translate-y-0 opacity-100'
          : 'pointer-events-none translate-y-4 opacity-0',
        className
      )}
    >
      <ArrowUp className="h-5 w-5" aria-hidden="true" />
    </button>
  );
}
