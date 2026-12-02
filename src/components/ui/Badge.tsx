import type { HTMLAttributes } from 'react';
import { cn } from '@/lib/cn';

export type BadgeVariant = 'brand' | 'clinical' | 'neutral' | 'dark';

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
}

const VARIANT_STYLES: Record<BadgeVariant, string> = {
  brand: 'bg-brand-600/10 text-brand-800 border-brand-600/35',
  clinical: 'bg-clinical-600/10 text-clinical-800 border-clinical-600/35',
  neutral: 'bg-slate-100 text-slate-800 border-slate-300',
  dark: 'bg-cyanbrand-500/15 text-cyanbrand-100 border-cyanbrand-400/40',
};

export function Badge({
  className,
  variant = 'brand',
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-bold tracking-wide',
        VARIANT_STYLES[variant],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
