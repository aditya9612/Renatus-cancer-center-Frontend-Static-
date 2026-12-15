import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  ChevronDown,
  Globe,
  Menu,
  Search,
} from 'lucide-react';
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

  const currentPathKey = `${location.pathname}${location.search}`;
  if (currentPathKey !== prevPathKey) {
    setPrevPathKey(currentPathKey);
    if (openMegaMenu !== null) setOpenMegaMenu(null);
    if (langMenuOpen) setLangMenuOpen(false);
  }

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenMegaMenu(null);
        setLangMenuOpen(false);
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
  }, []);

  const scheduleCloseMegaMenu = () => {
    closeTimeoutRef.current = window.setTimeout(() => {
      setOpenMegaMenu(null);
    }, 140);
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
        'renatus-header-enter fixed inset-x-0 top-0 z-40 transition-[background-color,box-shadow,border-color] duration-300',
        useTransparentHeader
          ? 'bg-gradient-to-b from-navy/75 via-navy/45 to-transparent text-white'
          : 'border-b border-border-subtle/80 bg-white/95 text-navy shadow-sm backdrop-blur-md',
      )}
    >
      <div className="mx-auto flex h-20 max-w-[1400px] items-center justify-between gap-3 px-4 sm:px-6 lg:h-[84px] lg:gap-4 lg:px-8 xl:h-[88px]">
        <RenatusLogo surface={useTransparentHeader ? 'dark-header' : 'light'} />

        {/* Desktop Single-Row Navigation */}
        <nav
          aria-label="Main navigation"
          className="renatus-header-nav-enter hidden xl:flex xl:items-center xl:gap-3.5 2xl:gap-5"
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
                    type="button"
                    aria-expanded={isExpanded}
                    aria-controls={`mega-menu-${menuKey}`}
                    data-active={isRouteActive || isExpanded}
                    onClick={() =>
                      setOpenMegaMenu((prev) => (prev === menuKey ? null : menuKey))
                    }
                    className={cn(
                      'renatus-nav-underline inline-flex items-center gap-1 whitespace-nowrap py-2 text-[13px] font-medium transition-colors',
                      useTransparentHeader
                        ? isRouteActive || isExpanded
                          ? 'text-gold'
                          : 'text-white/90 hover:text-white'
                        : isRouteActive || isExpanded
                          ? 'text-teal'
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
                    'renatus-nav-underline relative whitespace-nowrap py-2 text-[13px] font-medium transition-colors',
                    useTransparentHeader
                      ? isActive
                        ? 'text-gold'
                        : 'text-white/90 hover:text-white'
                      : isActive
                        ? 'text-teal'
                        : 'text-ink/85 hover:text-navy',
                  )
                }
              >
                <span>{label}</span>
              </NavLink>
            );
          })}
        </nav>

        {/* Right Controls */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
          {/* Language Selector UI */}
          <div className="relative hidden sm:block">
            <button
              type="button"
              onClick={() => setLangMenuOpen((prev) => !prev)}
              aria-expanded={langMenuOpen}
              aria-label="Select interface language"
              className={cn(
                'inline-flex h-9 items-center gap-1.5 rounded-lg border px-2.5 text-xs font-medium transition-colors',
                useTransparentHeader
                  ? 'border-white/25 bg-white/10 text-white hover:bg-white/20'
                  : 'border-border-subtle bg-soft-white text-navy hover:border-teal/40',
              )}
            >
              <Globe className="h-3.5 w-3.5 text-teal" aria-hidden="true" />
              <span>{LANGUAGE_PACKS[language].shortLabel}</span>
            </button>

            <AnimatePresence>
              {langMenuOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                  transition={{ duration: 0.16 }}
                  className="absolute right-0 mt-2 w-40 rounded-xl border border-border-subtle bg-white p-1.5 text-navy shadow-xl"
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
                            ? 'bg-teal/10 text-teal'
                            : 'text-ink hover:bg-soft-white',
                        )}
                      >
                        <span>{pack.nativeName}</span>
                        <span className="text-[10px] uppercase text-muted">{pack.shortLabel}</span>
                      </button>
                    );
                  })}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Search Renatus Cancer Centre"
            className={cn(
              'flex h-9 w-9 items-center justify-center rounded-lg border transition-colors',
              useTransparentHeader
                ? 'border-white/25 bg-white/10 text-white hover:bg-white/20'
                : 'border-border-subtle bg-soft-white text-navy hover:border-teal/40 hover:text-teal',
            )}
          >
            <Search className="h-4 w-4" />
          </button>

          <Link
            to="/book-appointment"
            className={cn(
              'btn-shimmer hidden whitespace-nowrap rounded-lg px-4 py-2.5 text-[13px] font-medium transition-all sm:inline-flex',
              useTransparentHeader
                ? 'bg-teal text-white shadow-sm hover:bg-teal-dark'
                : 'bg-navy text-white shadow-sm hover:bg-navy-deep',
            )}
          >
            {t('cta.book', 'Book Appointment')}
          </Link>

          <button
            type="button"
            onClick={onOpenMobileMenu}
            aria-label="Open navigation menu"
            className={cn(
              'flex h-10 w-10 items-center justify-center rounded-lg border transition xl:hidden',
              useTransparentHeader
                ? 'border-white/25 bg-white/10 text-white hover:bg-white/20'
                : 'border-border-subtle bg-soft-white text-navy hover:border-teal/40',
            )}
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Desktop Mega Menu Panel */}
      <AnimatePresence>
        {openMegaMenu && (
          <motion.div
            id={`mega-menu-${openMegaMenu}`}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            onMouseEnter={cancelCloseMegaMenu}
            onMouseLeave={scheduleCloseMegaMenu}
            className="hidden border-t border-border-subtle bg-white text-navy shadow-xl xl:block"
          >
            <div className="mx-auto grid max-w-[1400px] grid-cols-12 gap-8 px-8 py-8">
              <div className="col-span-4 flex flex-col justify-between rounded-xl bg-soft-white p-6">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-teal">
                    {openMegaMenu === 'treatments'
                      ? 'Verified Oncology & Care Pathways'
                      : 'Confirmed Specialist Categories'}
                  </span>
                  <h3 className="mt-2 font-serif text-2xl font-semibold text-navy">
                    {openMegaMenu === 'treatments'
                      ? 'Comprehensive Care Under One Roof'
                      : 'Collaborative Oncology Specialists'}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted">
                    {openMegaMenu === 'treatments'
                      ? 'Explore confirmed medical oncology, breast care, breast surgery, prevention, and supportive therapies.'
                      : 'Filter by verified medical specialty or view our demonstration clinical directory.'}
                  </p>
                </div>

                <Link
                  to={openMegaMenu === 'treatments' ? '/treatments' : '/experts'}
                  className="mt-6 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-teal transition hover:text-navy"
                >
                  <span>
                    {openMegaMenu === 'treatments' ? 'View All Treatments' : 'Explore Our Experts'}
                  </span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>

              <div className="col-span-8 grid grid-cols-2 gap-3">
                {activeMegaItems.map((sub) => (
                  <Link
                    key={sub.label}
                    to={sub.to}
                    onClick={() => setOpenMegaMenu(null)}
                    className="group flex flex-col justify-between rounded-xl border border-transparent p-4 transition-all hover:border-teal/20 hover:bg-soft-white"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-serif text-base font-semibold text-navy transition-colors group-hover:text-teal">
                          {sub.label}
                        </span>
                        {sub.badge && (
                          <span className="rounded-full bg-gold/15 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-navy">
                            {sub.badge}
                          </span>
                        )}
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-muted">{sub.description}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
