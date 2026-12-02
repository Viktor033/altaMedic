import { cn } from '@/lib/cn';
import { Badge } from './Badge';

interface SectionHeadingProps {
  id?: string;
  eyebrow: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  theme?: 'light' | 'dark';
  className?: string;
}

export function SectionHeading({
  id,
  eyebrow,
  title,
  description,
  align = 'left',
  theme = 'light',
  className,
}: SectionHeadingProps) {
  const isCentered = align === 'center';
  const isDark = theme === 'dark';

  return (
    <div
      className={cn(
        'max-w-3xl',
        isCentered && 'mx-auto text-center',
        className
      )}
    >
      <Badge variant={isDark ? 'dark' : 'clinical'} className="mb-4">
        {eyebrow}
      </Badge>
      <h2
        id={id}
        className={cn(
          'font-display text-3xl font-bold tracking-tight sm:text-4xl',
          isDark ? 'text-white' : 'text-slate-900'
        )}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={cn(
            'mt-4 text-base leading-relaxed sm:text-lg',
            isDark ? 'text-slate-300' : 'text-slate-600'
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
