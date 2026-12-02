import { useId } from 'react';
import { cn } from '@/lib/cn';

interface BrandLogoProps {
  theme?: 'light' | 'dark';
  size?: 'md' | 'lg';
  compact?: boolean;
  className?: string;
}

/**
 * Modernized vector brand mark faithful to the official Altamedic identity:
 * flowing "a" ribbon (emerald -> cyan -> cobalt) framing the medical cross,
 * ascending innovation droplets, and dual-tone lowercase "altamedic" wordmark.
 */
export function BrandLogo({
  theme = 'light',
  size = 'md',
  compact = false,
  className,
}: BrandLogoProps) {
  const uid = useId();
  const isDark = theme === 'dark';
  const isLarge = size === 'lg';
  const arcGradId = `altamedic-arc-${uid}`;
  const stemGradId = `altamedic-stem-${uid}`;
  const crossGradId = `altamedic-cross-${uid}`;

  return (
    <span
      className={cn(
        'inline-flex items-center',
        isLarge ? 'gap-2.5 sm:gap-3 lg:gap-3.5' : 'gap-2.5 sm:gap-3',
        className
      )}
    >
      <svg
        width={isLarge ? 60 : 44}
        height={isLarge ? 54 : 40}
        viewBox="0 0 64 58"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className={cn(
          'shrink-0',
          isLarge
            ? 'h-11 w-12 sm:h-12 sm:w-[54px] lg:h-[54px] lg:w-[60px]'
            : 'h-9 w-10 sm:h-10 sm:w-11'
        )}
      >
        <defs>
          <linearGradient
            id={arcGradId}
            x1="8"
            y1="10"
            x2="44"
            y2="48"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#00A88A" />
            <stop offset="45%" stopColor="#008C72" />
            <stop offset="72%" stopColor="#00B4EC" />
            <stop offset="100%" stopColor="#0047AB" />
          </linearGradient>
          <linearGradient
            id={stemGradId}
            x1="48"
            y1="14"
            x2="38"
            y2="54"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#00A8E8" />
            <stop offset="55%" stopColor="#0052C2" />
            <stop offset="100%" stopColor="#003285" />
          </linearGradient>
          <linearGradient
            id={crossGradId}
            x1="24"
            y1="22"
            x2="37"
            y2="37"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor={isDark ? '#6AD7FF' : '#006AE6'} />
            <stop offset="100%" stopColor={isDark ? '#00A8E8' : '#003A8C'} />
          </linearGradient>
        </defs>

        {/* Sweeping "a" outer ribbon arc */}
        <path
          d="M42.5 22.8C40.2 15.6 33.4 12.2 25.5 13.8C16.2 15.7 10.6 24.4 11.8 33.8C13.1 44.3 21.8 50.6 32.1 48.8C38.2 47.7 43.3 43.4 46.8 37.6L50.4 20.6C48.2 28.4 43.5 39.2 35.1 41.8C26.5 44.4 18.7 39.4 18.2 31.3C17.7 23.8 23.3 18.6 30.8 18.8C35.8 18.9 39.4 21.6 40.4 25.4L42.5 22.8Z"
          fill={`url(#${arcGradId})`}
        />

        {/* Dynamic right stem of the "a" */}
        <path
          d="M50.6 18.5C47.4 28.4 42.1 39.4 39.8 46.6C38.9 49.4 40.7 51.6 44.2 51.4C47.8 51.2 51 50.2 53.2 49.2C49.5 46.5 48.2 41.8 49.4 34.4L52.6 17.8L50.6 18.5Z"
          fill={`url(#${stemGradId})`}
        />

        {/* Central bold medical cross */}
        <path
          d="M28.2 22.5H32.8V27.1H37.4V31.7H32.8V36.3H28.2V31.7H23.6V27.1H28.2V22.5Z"
          fill={`url(#${crossGradId})`}
        />

        {/* 5 ascending cyan/cobalt droplets */}
        <circle cx="48.2" cy="14.2" r="1.9" fill="#00A8E8" />
        <circle cx="52.4" cy="11.2" r="2.2" fill="#0089C2" />
        <circle cx="46.2" cy="9.2" r="1.7" fill="#00A88A" />
        <circle cx="50.6" cy="5.6" r="2.1" fill="#00A8E8" />
        <circle cx="56.4" cy="6.8" r="2.6" fill={isDark ? '#6AD7FF' : '#0047AB'} />
      </svg>

      <span className="flex flex-col leading-none">
        <span
          className={cn(
            'font-display font-extrabold tracking-tight leading-[0.95]',
            isLarge
              ? 'text-[1.55rem] sm:text-[1.8rem] lg:text-[2rem]'
              : 'text-[1.4rem] sm:text-[1.55rem]'
          )}
        >
          <span className={isDark ? 'text-clinical-300' : 'text-clinical-600'}>
            alta
          </span>
          <span className={isDark ? 'text-white' : 'text-brand-600'}>
            medic
          </span>
        </span>
        {!compact ? (
          <span
            className={cn(
              'mt-1 font-bold tracking-tight whitespace-nowrap',
              isLarge
                ? 'text-[10px] sm:text-[11px] lg:text-[12px]'
                : 'text-[10.5px]',
              isDark ? 'text-cyanbrand-200' : 'text-brand-800'
            )}
          >
            fábrica de amoblamientos hospitalarios
          </span>
        ) : null}
      </span>
    </span>
  );
}
