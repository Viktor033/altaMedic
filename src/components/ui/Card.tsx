import type { HTMLAttributes } from 'react';
import { cn } from '@/lib/cn';

export type CardVariant = 'default' | 'elevated' | 'clinical' | 'dark';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: CardVariant;
}

const VARIANT_STYLES: Record<CardVariant, string> = {
  default: 'bg-white border border-slate-300/90 shadow-sm',
  elevated: 'bg-white border border-slate-300 shadow-clinical',
  clinical: 'bg-brand-50/70 border border-brand-600/30',
  dark: 'bg-navy-800/95 border border-cyanbrand-400/25 text-white',
};

export function Card({
  variant = 'default',
  className,
  children,
  ...props
}: CardProps) {
  return (
    <div
      className={cn(
        'rounded-2xl transition-shadow duration-200',
        VARIANT_STYLES[variant],
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
