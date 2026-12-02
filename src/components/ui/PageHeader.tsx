import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import type { ReactNode } from 'react';
import { Badge } from './Badge';
import { Container } from './Container';

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  description: string;
  breadcrumbs: readonly BreadcrumbItem[];
  actions?: ReactNode;
}

export function PageHeader({
  eyebrow,
  title,
  description,
  breadcrumbs,
  actions,
}: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden border-b border-slate-300 bg-white bg-clinical-grid">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-hero-glow"
      />
      {/* Subtle flat-vector top-right tri-tone Altamedic brand ribbon */}
      <svg
        aria-hidden="true"
        viewBox="0 0 420 120"
        fill="none"
        preserveAspectRatio="none"
        className="pointer-events-none absolute right-0 top-0 hidden h-24 w-72 sm:block lg:h-28 lg:w-96"
      >
        <path d="M120 0H420V92C310 56 220 26 120 0Z" fill="#0047AB" fillOpacity="0.14" />
        <path d="M190 0H420V68C335 42 260 18 190 0Z" fill="#00A8E8" fillOpacity="0.22" />
        <path d="M260 0H420V44C360 28 310 12 260 0Z" fill="#008C72" fillOpacity="0.25" />
      </svg>
      <Container className="relative py-10 sm:py-14 lg:py-16">
        <nav aria-label="Ruta de navegación" className="mb-5">
          <ol className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-slate-600 sm:text-sm">
            {breadcrumbs.map((crumb, index) => {
              const isLast = index === breadcrumbs.length - 1;
              return (
                <li key={`${crumb.label}-${index}`} className="flex items-center gap-1.5">
                  {index > 0 ? (
                    <ChevronRight
                      className="h-3.5 w-3.5 text-slate-400"
                      aria-hidden="true"
                    />
                  ) : null}
                  {crumb.href && !isLast ? (
                    <Link
                      href={crumb.href}
                      className="transition-colors hover:text-brand-700"
                    >
                      {crumb.label}
                    </Link>
                  ) : (
                    <span
                      aria-current={isLast ? 'page' : undefined}
                      className={isLast ? 'font-semibold text-navy-900' : undefined}
                    >
                      {crumb.label}
                    </span>
                  )}
                </li>
              );
            })}
          </ol>
        </nav>

        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <Badge variant="clinical" className="mb-4">
              {eyebrow}
            </Badge>
            <h1 className="font-display text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl lg:text-5xl">
              {title}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-700 sm:text-lg">
              {description}
            </p>
          </div>
          {actions ? <div className="flex shrink-0 flex-wrap gap-3">{actions}</div> : null}
        </div>
      </Container>
    </section>
  );
}
