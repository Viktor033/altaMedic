import { cn } from '@/lib/cn';

interface SectionDividerProps {
  /** Background color class of the section below the divider */
  fillClassName?: string;
  variant?: 'wave' | 'angle' | 'brand-ribbon';
  flip?: boolean;
  className?: string;
}

/**
 * Modern flat-vector section dividers echoing Altamedic's signature tri-tone
 * cobalt (#0047AB), cyan (#00A8E8), and medical emerald (#008C72) sweeping ribbons.
 */
export function SectionDivider({
  fillClassName = 'text-surface-canvas',
  variant = 'brand-ribbon',
  flip = false,
  className,
}: SectionDividerProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        'pointer-events-none w-full overflow-hidden leading-none select-none',
        flip && 'scale-x-[-1]',
        className
      )}
    >
      {variant === 'brand-ribbon' || variant === 'wave' ? (
        <svg
          viewBox="0 0 1440 68"
          fill="none"
          preserveAspectRatio="none"
          className={cn('block h-9 w-full sm:h-12 lg:h-14', fillClassName)}
        >
          {/* Upper emerald accent curve */}
          <path
            d="M0 44C280 10 560 8 860 32C1110 52 1295 44 1440 16V68H0V44Z"
            fill="#008C72"
            fillOpacity="0.88"
          />
          {/* Middle vivid cyan accent ribbon */}
          <path
            d="M0 50C310 18 610 16 910 38C1150 56 1320 48 1440 24V68H0V50Z"
            fill="#00A8E8"
            fillOpacity="0.92"
          />
          {/* Lower deep cobalt curve */}
          <path
            d="M0 56C340 28 660 24 960 44C1180 58 1340 52 1440 34V68H0V56Z"
            fill="#0047AB"
          />
          {/* Clean foreground fill matching next section */}
          <path
            d="M0 61C360 36 700 32 1000 50C1200 62 1350 58 1440 44V68H0V61Z"
            fill="currentColor"
          />
        </svg>
      ) : (
        <svg
          viewBox="0 0 1440 44"
          fill="none"
          preserveAspectRatio="none"
          className={cn('block h-6 w-full sm:h-9', fillClassName)}
        >
          <path d="M0 40L1440 2V44H0Z" fill="#00A8E8" fillOpacity="0.45" />
          <path d="M0 44L1440 10V44H0Z" fill="currentColor" />
        </svg>
      )}
    </div>
  );
}
