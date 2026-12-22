import { ArrowRight, ChevronDown, Globe, Menu, Search } from 'lucide-react';
import type { CSSProperties } from 'react';
import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { RenatusLogo } from '@/components/common/RenatusLogo';
import { LANGUAGE_PACKS } from '@/data/i18n';
import {
  EXPERTS_MEGA_MENU,
  PRIMARY_NAV_ITEMS,
  TREATMENTS_MEGA_MENU,
} from '@/data/navigation';
import { useLanguage } from '@/hooks/useLanguage';
import { useScrollProgress } from '@/hooks/useScrollProgress';
import type { LanguageCode } from '@/types';
import { cn } from '@/utils/cn';

interface HeaderProps {
  onOpenSearch: () => void;
  onOpenMobileMenu: () => void;
}

export function Header({ onOpenSearch, onOpenMobileMenu }: HeaderProps) {
  const { isScrolled } = useScrollProgress(36);
  const location = useLocation();
  const { language, setLanguage, t } = useLanguage();

  const isHomeHero = location.pathname === '/';
  const useTransparentHeader = isHomeHero && !isScrolled;

  const [openMegaMenu, setOpenMegaMenu] = useState<'treatments' | 'experts' | null>(null);
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const [prevPathKey, setPrevPathKey] = useState(`${location.pathname}${location.search}`);
  const headerRef = useRef<HTMLElement | null>(null);
  const closeTimeoutRef = useRef<number | null>(null);
  const treatmentsBtnRef = useRef<HTMLButtonElement | null>(null);
  const expertsBtnRef = useRef<HTMLButtonElement | null>(null);
  const langBtnRef = useRef<HTMLButtonElement | null>(null);

  const currentPathKey = `${location.pathname}${location.search}`;
  if (currentPathKey !== prevPathKey) {
    setPrevPathKey(currentPathKey);
    if (openMegaMenu !== null) setOpenMegaMenu(null);
    if (langMenuOpen) setLangMenuOpen(false);
  }

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (openMegaMenu === 'treatments') {
          setOpenMegaMenu(null);
          treatmentsBtnRef.current?.focus();
        } else if (openMegaMenu === 'experts') {
          setOpenMegaMenu(null);
          expertsBtnRef.current?.focus();
        }
        if (langMenuOpen) {
          setLangMenuOpen(false);
          langBtnRef.current?.focus();
        }
      }
    };

    const handleClickOutside = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setOpenMegaMenu(null);
        setLangMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [openMegaMenu, langMenuOpen]);

  const scheduleCloseMegaMenu = () => {
    closeTimeoutRef.current = window.setTimeout(() => {
      setOpenMegaMenu(null);
    }, 150);
  };

  const cancelCloseMegaMenu = () => {
    if (closeTimeoutRef.current !== null) {
      window.clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
  };

  const activeMegaItems =
    openMegaMenu === 'treatments'
      ? TREATMENTS_MEGA_MENU
      : openMegaMenu === 'experts'
        ? EXPERTS_MEGA_MENU
        : [];

  return (
    <header
      ref={headerRef}
      className={cn(
        'fixed inset-x-0 top-0 z-40 transition-[background-color,box-shadow,border-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]',
        useTransparentHeader
          ? 'bg-gradient-to-b from-navy-deep/85 via-navy/55 to-transparent text-white'
          : 'border-b border-border-subtle/90 bg-white/95 text-navy shadow-[0_6px_24px_-12px_rgba(16,43,70,0.12)] backdrop-blur-md',
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:h-[72px] lg:gap-4 lg:px-8 xl:h-[76px]">
        <RenatusLogo surface={useTransparentHeader ? 'dark-header' : 'light'} />

        <nav
          aria-label="Main navigation"
          className="hidden xl:flex xl:items-center xl:gap-4 2xl:gap-5"
        >
          {PRIMARY_NAV_ITEMS.map((item) => {
            const label = t(item.labelKey, item.fallbackLabel);
            const hasMega = Boolean(item.megaMenuKey);

            if (hasMega && item.megaMenuKey) {
              const menuKey = item.megaMenuKey;
              const isExpanded = openMegaMenu === menuKey;
              const isRouteActive =
                menuKey === 'treatments'
                  ? location.pathname.startsWith('/treatments')
                  : location.pathname.startsWith('/experts');

              return (
                <div
                  key={item.to}
                  className="relative"
                  onMouseEnter={() => {
                    cancelCloseMegaMenu();
                    setOpenMegaMenu(menuKey);
                  }}
                  onMouseLeave={scheduleCloseMegaMenu}
                >
                  <button
                    ref={menuKey === 'treatments' ? treatmentsBtnRef : expertsBtnRef}
                    type="button"
                    aria-expanded={isExpanded}
                    aria-controls={`mega-menu-${menuKey}`}
                    data-active={isRouteActive || isExpanded}
                    onClick={() =>
                      setOpenMegaMenu((prev) => (prev === menuKey ? null : menuKey))
                    }
                    className={cn(
                      'renatus-nav-underline inline-flex items-center gap-1 whitespace-nowrap py-2 text-[13px] font-medium tracking-[0.005em] transition-colors 2xl:text-[13.5px]',
                      useTransparentHeader
                        ? isRouteActive || isExpanded
                          ? 'text-gold'
                          : 'text-white/92 hover:text-white'
                        : isRouteActive || isExpanded
                          ? 'text-teal-dark'
                          : 'text-ink/85 hover:text-navy',
                    )}
                  >
                    <span>{label}</span>
                    <ChevronDown
                      className={cn(
                        'h-3.5 w-3.5 transition-transform duration-200',
                        isExpanded && 'rotate-180',
                      )}
                      aria-hidden="true"
                    />
                  </button>
                </div>
              );
            }

            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  cn(
                    'renatus-nav-underline relative whitespace-nowrap py-2 text-[13px] font-medium tracking-[0.005em] transition-colors 2xl:text-[13.5px]',
                    useTransparentHeader
                      ? isActive
                        ? 'text-gold'
                        : 'text-white/92 hover:text-white'
                      : isActive
                        ? 'text-teal-dark'
                        : 'text-ink/85 hover:text-navy',
                  )
                }
              >
                <span>{label}</span>
              </NavLink>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
          <div className="relative hidden sm:block">
            <button
              ref={langBtnRef}
              type="button"
              onClick={() => setLangMenuOpen((prev) => !prev)}
              aria-expanded={langMenuOpen}
              aria-haspopup="menu"
              aria-label="Select interface language"
              className={cn(
                'btn-press inline-flex h-10 items-center gap-1.5 rounded-lg border px-2.5 text-xs font-medium',
                useTransparentHeader
                  ? 'border-white/25 bg-white/10 text-white hover:bg-white/20'
                  : 'border-border-subtle bg-soft-white text-navy hover:border-teal/40 hover:bg-soft-neutral/60',
              )}
            >
              <Globe
                className={cn('h-3.5 w-3.5', useTransparentHeader ? 'text-gold' : 'text-teal-dark')}
                aria-hidden="true"
              />
              <span>{LANGUAGE_PACKS[language].shortLabel}</span>
            </button>

            {langMenuOpen && (
              <div
                className="renatus-dropdown-enter absolute right-0 mt-2 w-44 max-w-[calc(100vw-2rem)] rounded-xl border border-border-subtle bg-white p-1.5 text-navy shadow-xl"
                role="menu"
              >
                {(Object.keys(LANGUAGE_PACKS) as LanguageCode[]).map((code) => {
                  const pack = LANGUAGE_PACKS[code];
                  return (
                    <button
                      key={code}
                      type="button"
                      role="menuitemradio"
                      aria-checked={language === code}
                      onClick={() => {
                        setLanguage(code);
                        setLangMenuOpen(false);
                      }}
                      className={cn(
                        'flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-xs font-medium transition-colors',
                        language === code
                          ? 'bg-teal/10 text-teal-dark'
                          : 'text-ink hover:bg-soft-white',
                      )}
                    >
                      <span>{pack.nativeName}</span>
                      <span className="text-[11px] uppercase text-muted">{pack.shortLabel}</span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Search Renatus Cancer Centre"
            className={cn(
              'btn-press flex h-10 w-10 items-center justify-center rounded-lg border',
              useTransparentHeader
                ? 'border-white/25 bg-white/10 text-white hover:bg-white/20'
                : 'border-border-subtle bg-soft-white text-navy hover:border-teal/40 hover:bg-soft-neutral/60 hover:text-teal-dark',
            )}
          >
            <Search className="h-4 w-4" aria-hidden="true" />
          </button>

          <Link
            to="/book-appointment"
            className={cn(
              'btn-press hidden h-10 items-center whitespace-nowrap rounded-lg px-4 text-[13px] font-medium shadow-sm sm:inline-flex',
              useTransparentHeader
                ? 'bg-teal text-white hover:bg-teal-dark'
                : 'bg-navy text-white hover:bg-navy-deep',
            )}
          >
            {t('cta.book', 'Book Appointment')}
          </Link>

          <button
            type="button"
            onClick={onOpenMobileMenu}
            aria-label="Open navigation menu"
            className={cn(
              'btn-press flex h-10 w-10 items-center justify-center rounded-lg border xl:hidden',
              useTransparentHeader
                ? 'border-white/25 bg-white/10 text-white hover:bg-white/20'
                : 'border-border-subtle bg-soft-white text-navy hover:border-teal/40',
            )}
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {openMegaMenu && (
        <div
          id={`mega-menu-${openMegaMenu}`}
          key={openMegaMenu}
          onMouseEnter={cancelCloseMegaMenu}
          onMouseLeave={scheduleCloseMegaMenu}
          className="renatus-dropdown-enter hidden border-t border-border-subtle bg-white text-navy shadow-[0_24px_48px_-16px_rgba(16,43,70,0.16)] xl:block"
        >
          <div className="mx-auto grid max-w-7xl grid-cols-12 gap-8 px-8 py-8">
            <div className="col-span-4 flex flex-col justify-between rounded-xl border border-border-subtle bg-soft-neutral/65 p-6">
              <div>
                <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-teal-dark">
                  <span className="h-px w-5 bg-gold" aria-hidden="true" />
                  <span>
                    {openMegaMenu === 'treatments'
                      ? 'Oncology & Care Pathways'
                      : 'Clinical & Supportive Specialties'}
                  </span>
                </div>
                <h3 className="mt-3 font-serif text-2xl font-semibold leading-snug text-navy">
                  {openMegaMenu === 'treatments'
                    ? 'Comprehensive Care Under One Roof'
                    : 'Collaborative Care Specialties'}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted">
                  {openMegaMenu === 'treatments'
                    ? 'Explore medical oncology, breast care, breast surgery, prevention, and supportive therapies.'
                    : 'Browse our five clinical and supportive specialties or request a department consultation.'}
                </p>
              </div>

              <Link
                to={openMegaMenu === 'treatments' ? '/treatments' : '/experts'}
                onClick={() => setOpenMegaMenu(null)}
                className="group mt-6 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-teal-dark transition hover:text-navy"
              >
                <span>
                  {openMegaMenu === 'treatments' ? 'View All Treatments' : 'Explore Our Experts'}
                </span>
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            </div>

            <div className="col-span-8 grid grid-cols-2 gap-3">
              {activeMegaItems.map((sub, idx) => (
                <Link
                  key={sub.label}
                  to={sub.to}
                  onClick={() => setOpenMegaMenu(null)}
                  style={{ '--stagger-idx': idx } as CSSProperties}
                  className="renatus-menu-stagger group flex flex-col justify-between rounded-xl border border-transparent p-4 transition-all duration-200 hover:border-border-subtle hover:bg-soft-white"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-serif text-base font-semibold text-navy transition-colors group-hover:text-teal-dark">
                        {sub.label}
                      </span>
                      {sub.badge && (
                        <span className="rounded-md border border-border-subtle bg-soft-neutral px-2 py-0.5 text-[10.5px] font-semibold uppercase tracking-wide text-navy">
                          {sub.badge}
                        </span>
                      )}
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-muted">{sub.description}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
