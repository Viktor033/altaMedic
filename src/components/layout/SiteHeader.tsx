'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  ArrowRight,
  ChevronDown,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  X,
} from 'lucide-react';
import { CATALOG_CATEGORIES } from '@/data/catalog';
import { PRIMARY_NAV_ITEMS, SITE_META } from '@/data/landing-content';
import { cn } from '@/lib/cn';
import { ClinicalIcon, Container, LinkButton } from '@/components/ui';
import { BrandLogo } from './BrandLogo';

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false);
  const [megaMenuOpen, setMegaMenuOpen] = useState(false);

  const toggleButtonRef = useRef<HTMLButtonElement>(null);
  const productsTriggerRef = useRef<HTMLButtonElement>(null);
  const megaMenuContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMobileMenuOpen(false);
    setMegaMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileMenuOpen && !megaMenuOpen) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        if (megaMenuOpen) {
          setMegaMenuOpen(false);
          productsTriggerRef.current?.focus();
        }
        if (mobileMenuOpen) {
          setMobileMenuOpen(false);
          toggleButtonRef.current?.focus();
        }
      }
    };

    const handlePointerDown = (event: MouseEvent) => {
      if (
        megaMenuOpen &&
        megaMenuContainerRef.current &&
        !megaMenuContainerRef.current.contains(event.target as Node)
      ) {
        setMegaMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handlePointerDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handlePointerDown);
    };
  }, [mobileMenuOpen, megaMenuOpen]);

  const isHomeRoute = pathname === '/' || pathname === '/inicio';

  const isItemCurrent = (href: string): boolean => {
    if (href === '/inicio') {
      return isHomeRoute;
    }
    if (href === '/empresa') {
      return pathname === '/empresa' || pathname === '/nosotros';
    }
    return pathname === href;
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-300 bg-white shadow-sm">
      {/* Crisp deep navy-cobalt top utility bar */}
      <div className="hidden border-b border-brand-600/40 bg-navy-950 text-white md:block">
        <Container className="flex h-9 items-center justify-between gap-4 text-xs font-medium">
          <div className="flex items-center gap-3.5">
            <span className="inline-flex items-center gap-1.5 text-slate-100">
              <MapPin
                className="h-3.5 w-3.5 text-cyanbrand-400"
                aria-hidden="true"
              />
              {SITE_META.location}
            </span>
            <span aria-hidden="true" className="text-slate-600">
              |
            </span>
            <span className="font-semibold text-clinical-300">
              +30 años · Envíos a todo el país
            </span>
          </div>
          <div className="flex items-center gap-5 tabular-nums">
            <a
              href={SITE_META.phoneHref}
              className="inline-flex items-center gap-1.5 text-slate-100 transition-colors hover:text-cyanbrand-300 focus-visible:outline-white"
            >
              <Phone
                className="h-3.5 w-3.5 text-cyanbrand-400"
                aria-hidden="true"
              />
              {SITE_META.phoneDisplay}
            </a>
            <a
              href={SITE_META.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-semibold text-clinical-300 transition-colors hover:text-white focus-visible:outline-white"
            >
              <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
              {SITE_META.whatsappDisplay}
            </a>
            <a
              href={SITE_META.emailHref}
              className="hidden items-center gap-1.5 text-slate-100 transition-colors hover:text-cyanbrand-300 focus-visible:outline-white xl:inline-flex"
            >
              <Mail
                className="h-3.5 w-3.5 text-cyanbrand-400"
                aria-hidden="true"
              />
              {SITE_META.email}
            </a>
          </div>
        </Container>
      </div>

      {/* Primary navbar + floating desktop mega-menu container */}
      <div ref={megaMenuContainerRef} className="relative bg-white">
        <Container className="flex h-[72px] items-center justify-between gap-3 sm:h-[82px] lg:h-[88px] lg:gap-4">
          <Link
            href="/inicio"
            className="shrink-0 rounded-xl py-1.5 focus-visible:outline-offset-4"
            aria-label="Altamedic — Ir al inicio"
          >
            <BrandLogo size="lg" />
          </Link>

          <nav aria-label="Navegación principal" className="hidden lg:block">
            <ul className="flex items-center gap-1 xl:gap-1.5">
              {PRIMARY_NAV_ITEMS.map((item) => {
                const isCurrent = isItemCurrent(item.href);

                if (item.hasMegaMenu) {
                  return (
                    <li
                      key={item.href}
                      onMouseEnter={() => setMegaMenuOpen(true)}
                      onMouseLeave={() => setMegaMenuOpen(false)}
                    >
                      <div className="inline-flex items-center">
                        <Link
                          href={item.href}
                          aria-current={isCurrent ? 'page' : undefined}
                          className={cn(
                            'rounded-l-lg px-2.5 py-2 text-sm font-bold transition-colors xl:px-3.5',
                            isCurrent || megaMenuOpen
                              ? 'bg-brand-600 text-white'
                              : 'text-slate-900 hover:bg-slate-100 hover:text-brand-700'
                          )}
                        >
                          {item.label}
                        </Link>
                        <button
                          ref={productsTriggerRef}
                          type="button"
                          aria-expanded={megaMenuOpen}
                          aria-controls="mega-menu-productos"
                          aria-label="Desplegar las 14 categorías de productos"
                          onClick={() => setMegaMenuOpen((prev) => !prev)}
                          className={cn(
                            'inline-flex h-9 items-center justify-center rounded-r-lg px-2 transition-colors',
                            isCurrent || megaMenuOpen
                              ? 'border-l border-white/25 bg-brand-600 text-white hover:bg-brand-700'
                              : 'text-slate-800 hover:bg-slate-100 hover:text-brand-700'
                          )}
                        >
                          <ChevronDown
                            className={cn(
                              'h-4 w-4 transition-transform duration-150',
                              megaMenuOpen && 'rotate-180'
                            )}
                            aria-hidden="true"
                          />
                        </button>
                      </div>
                    </li>
                  );
                }

                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={isCurrent ? 'page' : undefined}
                      className={cn(
                        'rounded-lg px-2.5 py-2 text-sm font-bold transition-colors xl:px-3.5',
                        isCurrent
                          ? 'bg-brand-600 text-white'
                          : 'text-slate-900 hover:bg-slate-100 hover:text-brand-700'
                      )}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="hidden shrink-0 items-center gap-2 lg:flex xl:gap-2.5">
            <LinkButton
              href={SITE_META.whatsappHref}
              variant="outline"
              size="sm"
              external
              className="border-2 border-clinical-600 font-bold text-clinical-800 hover:bg-clinical-600 hover:text-white"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              WhatsApp
            </LinkButton>
            <LinkButton href="/contacto" variant="primary" size="sm">
              Cotizar ahora
            </LinkButton>
          </div>

          {/* Mobile menu trigger */}
          <button
            ref={toggleButtonRef}
            type="button"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border-2 border-slate-300 bg-white text-slate-900 transition-colors hover:border-brand-600 hover:bg-brand-50 lg:hidden"
            aria-expanded={mobileMenuOpen}
            aria-controls="menu-navegacion-movil"
            aria-label={
              mobileMenuOpen
                ? 'Cerrar menú de navegación'
                : 'Abrir menú de navegación'
            }
            onClick={() => setMobileMenuOpen((prev) => !prev)}
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </Container>

        {/* Floating Desktop Productos Mega-Menu (overlay prevents hero layout shift) */}
        {megaMenuOpen ? (
          <div
            id="mega-menu-productos"
            onMouseEnter={() => setMegaMenuOpen(true)}
            onMouseLeave={() => setMegaMenuOpen(false)}
            className="absolute inset-x-0 top-full z-50 hidden border-t-4 border-brand-600 border-b border-slate-300 bg-white shadow-2xl lg:block"
          >
            <Container className="py-6">
              <div className="flex items-center justify-between border-b border-slate-200 pb-4">
                <div>
                  <p className="text-xs font-bold tracking-wider text-clinical-700 uppercase">
                    Catálogo de Fabricación Propia · 14 Categorías
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-slate-900">
                    Seleccioná una línea para consultar fichas técnicas y solicitar presupuesto
                  </p>
                </div>
                <LinkButton
                  href="/productos"
                  variant="primary"
                  size="sm"
                  onClick={() => setMegaMenuOpen(false)}
                >
                  Ver catálogo completo
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </LinkButton>
              </div>

              <ul className="mt-5 grid grid-cols-3 gap-2.5 xl:grid-cols-4">
                {CATALOG_CATEGORIES.map((category) => (
                  <li key={category.id}>
                    <Link
                      href={`/productos?categoria=${category.id}`}
                      onClick={() => setMegaMenuOpen(false)}
                      className="group flex items-start gap-3 rounded-xl border border-slate-200 bg-surface-canvas px-3.5 py-2.5 transition-colors hover:border-brand-600 hover:bg-brand-600 hover:text-white"
                    >
                      <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-600/10 text-brand-700 transition-colors group-hover:bg-white/20 group-hover:text-white">
                        <ClinicalIcon name={category.icon} className="h-4 w-4" />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-sm font-bold leading-snug text-slate-900 group-hover:text-white">
                          {category.label}
                        </span>
                        <span className="mt-0.5 line-clamp-1 block text-xs text-slate-600 group-hover:text-brand-100">
                          {category.shortDescription}
                        </span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex items-center justify-between rounded-xl bg-navy-900 px-5 py-3.5 text-white">
                <p className="text-sm font-medium">
                  ¿Necesitás{' '}
                  <strong className="text-cyanbrand-300">
                    diseños personalizados
                  </strong>{' '}
                  o cotización por pliego licitatorio?
                </p>
                <LinkButton
                  href="/contacto?tipo=diseno-medida"
                  variant="inverted"
                  size="sm"
                  onClick={() => setMegaMenuOpen(false)}
                >
                  Hablar con fábrica
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </LinkButton>
              </div>
            </Container>
          </div>
        ) : null}
      </div>

      {/* Mobile navigation drawer */}
      {mobileMenuOpen ? (
        <div
          id="menu-navegacion-movil"
          className="max-h-[calc(100vh-4.5rem)] overflow-y-auto border-t-2 border-brand-600 bg-white shadow-2xl lg:hidden"
        >
          <Container className="py-4">
            <nav aria-label="Navegación móvil">
              <ul className="space-y-1.5">
                {PRIMARY_NAV_ITEMS.map((item) => {
                  const isCurrent = isItemCurrent(item.href);

                  if (item.hasMegaMenu) {
                    return (
                      <li
                        key={item.href}
                        className="rounded-xl border border-slate-300 bg-surface-canvas p-1.5"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <Link
                            href={item.href}
                            aria-current={isCurrent ? 'page' : undefined}
                            onClick={() => setMobileMenuOpen(false)}
                            className={cn(
                              'flex min-h-[44px] flex-1 items-center rounded-lg px-3 py-2 text-base font-bold transition-colors',
                              isCurrent
                                ? 'bg-brand-600 text-white'
                                : 'text-slate-900 hover:bg-brand-50'
                            )}
                          >
                            {item.label} (14 categorías)
                          </Link>
                          <button
                            type="button"
                            aria-expanded={mobileProductsOpen}
                            aria-controls="mobile-productos-lista"
                            aria-label={
                              mobileProductsOpen
                                ? 'Ocultar categorías de productos'
                                : 'Mostrar las 14 categorías de productos'
                            }
                            onClick={() =>
                              setMobileProductsOpen((prev) => !prev)
                            }
                            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-slate-300 bg-white text-slate-900"
                          >
                            <ChevronDown
                              className={cn(
                                'h-4 w-4 transition-transform',
                                mobileProductsOpen && 'rotate-180'
                              )}
                              aria-hidden="true"
                            />
                          </button>
                        </div>

                        {mobileProductsOpen ? (
                          <ul
                            id="mobile-productos-lista"
                            className="mt-2 grid gap-1 border-t border-slate-200 pt-2 sm:grid-cols-2"
                          >
                            {CATALOG_CATEGORIES.map((category) => (
                              <li key={category.id}>
                                <Link
                                  href={`/productos?categoria=${category.id}`}
                                  onClick={() => setMobileMenuOpen(false)}
                                  className="flex min-h-[40px] items-center gap-2 rounded-lg px-3 py-1.5 text-sm font-semibold text-slate-800 hover:bg-brand-600 hover:text-white"
                                >
                                  <ClinicalIcon
                                    name={category.icon}
                                    className="h-4 w-4 shrink-0 text-clinical-600"
                                  />
                                  <span>{category.label}</span>
                                </Link>
                              </li>
                            ))}
                          </ul>
                        ) : null}
                      </li>
                    );
                  }

                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        aria-current={isCurrent ? 'page' : undefined}
                        onClick={() => setMobileMenuOpen(false)}
                        className={cn(
                          'flex min-h-[44px] items-center rounded-xl px-3.5 py-2.5 text-base font-bold transition-colors',
                          isCurrent
                            ? 'bg-brand-600 text-white'
                            : 'text-slate-900 hover:bg-slate-100 hover:text-brand-700'
                        )}
                      >
                        {item.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className="mt-4 grid gap-2.5 border-t border-slate-200 pt-4 sm:grid-cols-2">
              <LinkButton
                href="/contacto"
                variant="primary"
                size="md"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full"
              >
                Cotizar ahora
              </LinkButton>
              <LinkButton
                href={SITE_META.whatsappHref}
                variant="outline"
                size="md"
                external
                className="w-full border-2 border-clinical-600 font-bold text-clinical-800"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                {SITE_META.whatsappDisplay}
              </LinkButton>
            </div>

            <div className="mt-4 space-y-1 border-t border-slate-200 pt-3 text-xs font-medium text-slate-700">
              <p>{SITE_META.location}</p>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 tabular-nums">
                <a href={SITE_META.phoneHref} className="font-bold text-brand-700">
                  Tel: {SITE_META.phoneDisplay}
                </a>
                <a href={SITE_META.emailHref} className="font-bold text-clinical-700">
                  {SITE_META.email}
                </a>
              </div>
            </div>
          </Container>
        </div>
      ) : null}
    </header>
  );
}
