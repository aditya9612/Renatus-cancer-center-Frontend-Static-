import { ChevronDown, Globe, Phone, Search, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { RenatusLogo } from '@/components/common/RenatusLogo';
import { HOSPITAL_INFO } from '@/data/hospital';
import { LANGUAGE_PACKS } from '@/data/i18n';
import {
  EXPERTS_MEGA_MENU,
  PRIMARY_NAV_ITEMS,
  TREATMENTS_MEGA_MENU,
} from '@/data/navigation';
import { useLanguage } from '@/hooks/useLanguage';
import { useModalFocusTrap } from '@/hooks/useModalFocusTrap';
import type { LanguageCode } from '@/types';
import { cn } from '@/utils/cn';

interface MobileDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenSearch: () => void;
}

export function MobileDrawer({ isOpen, onClose, onOpenSearch }: MobileDrawerProps) {
  const [expandedGroup, setExpandedGroup] = useState<'treatments' | 'experts' | null>(null);
  const location = useLocation();
  const { language, setLanguage, t } = useLanguage();
  const drawerRef = useRef<HTMLElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useModalFocusTrap(isOpen, drawerRef, onClose, closeButtonRef);

  useEffect(() => {
    onClose();
  }, [location.pathname, location.search, onClose]);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 xl:hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile menu"
    >
      <div
        onClick={onClose}
        aria-hidden="true"
        className="renatus-backdrop-enter fixed inset-0 bg-navy-deep/60 backdrop-blur-xs"
      />

      <aside
        ref={drawerRef}
        tabIndex={-1}
        className="renatus-drawer-enter fixed inset-y-0 right-0 flex w-full max-w-sm flex-col bg-white shadow-2xl outline-none"
      >
        <div className="flex items-center justify-between gap-3 border-b border-border-subtle px-5 py-4">
          <RenatusLogo surface="light" />
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close mobile menu"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border-subtle text-navy transition hover:bg-soft-white"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-4">
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenSearch();
            }}
            className="mb-4 flex min-h-[44px] w-full items-center gap-2.5 rounded-xl border border-border-subtle bg-soft-white px-4 py-3 text-left text-sm text-muted transition hover:border-teal/40 hover:text-navy"
          >
            <Search className="h-4 w-4 text-teal-dark" aria-hidden="true" />
            <span>Search treatments, specialists, blogs...</span>
          </button>

          <nav aria-label="Mobile navigation" className="space-y-1">
            {PRIMARY_NAV_ITEMS.map((item) => {
              const label = t(item.labelKey, item.fallbackLabel);
              if (item.megaMenuKey) {
                const key = item.megaMenuKey;
                const isOpenGroup = expandedGroup === key;
                const subItems =
                  key === 'treatments' ? TREATMENTS_MEGA_MENU : EXPERTS_MEGA_MENU;

                return (
                  <div key={item.to} className="rounded-xl">
                    <div className="flex items-center justify-between">
                      <Link
                        to={item.to}
                        className="flex min-h-[44px] flex-1 items-center rounded-lg px-3 py-2.5 text-sm font-medium text-navy hover:bg-soft-white"
                      >
                        {label}
                      </Link>
                      <button
                        type="button"
                        aria-expanded={isOpenGroup}
                        aria-label={`Toggle ${label} submenu`}
                        onClick={() =>
                          setExpandedGroup((prev) => (prev === key ? null : key))
                        }
                        className="flex h-10 w-10 items-center justify-center rounded-lg text-muted hover:bg-soft-white hover:text-navy"
                      >
                        <ChevronDown
                          className={cn(
                            'h-4 w-4 transition-transform duration-200',
                            isOpenGroup && 'rotate-180 text-teal-dark',
                          )}
                          aria-hidden="true"
                        />
                      </button>
                    </div>

                    <div
                      className="renatus-accordion-panel"
                      data-open={isOpenGroup ? 'true' : 'false'}
                      aria-hidden={!isOpenGroup}
                    >
                      <div className="renatus-accordion-inner">
                        <div className="ml-3 mt-1 space-y-1 border-l border-teal/35 pb-1 pl-3">
                          {subItems.map((sub) => (
                            <Link
                              key={sub.label}
                              to={sub.to}
                              tabIndex={isOpenGroup ? 0 : -1}
                              className="block rounded-lg px-3 py-2 text-[13px] font-medium text-muted hover:bg-soft-white hover:text-navy"
                            >
                              {sub.label}
                            </Link>
                          ))}
                        </div>
                      </div>
                    </div>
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
                      'flex min-h-[44px] items-center rounded-lg px-3 py-2.5 text-sm font-medium transition-colors',
                      isActive
                        ? 'bg-teal/10 text-teal-dark'
                        : 'text-navy hover:bg-soft-white',
                    )
                  }
                >
                  {label}
                </NavLink>
              );
            })}
          </nav>

          <div className="mt-6 rounded-xl border border-border-subtle bg-soft-white p-3.5">
            <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-navy">
              <Globe className="h-3.5 w-3.5 text-teal-dark" aria-hidden="true" />
              <span>Language</span>
            </div>
            <div className="grid grid-cols-3 gap-1.5">
              {(Object.keys(LANGUAGE_PACKS) as LanguageCode[]).map((code) => (
                <button
                  key={code}
                  type="button"
                  aria-pressed={language === code}
                  onClick={() => setLanguage(code)}
                  className={cn(
                    'min-h-[38px] rounded-lg px-2 py-2 text-xs font-medium transition',
                    language === code
                      ? 'bg-navy text-white'
                      : 'bg-white text-ink hover:bg-soft-neutral',
                  )}
                >
                  {LANGUAGE_PACKS[code].nativeName}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-2.5 border-t border-border-subtle bg-soft-white p-5">
          <Link
            to="/book-appointment"
            className="btn-press flex min-h-[44px] w-full items-center justify-center rounded-lg bg-navy px-4 py-3 text-sm font-medium text-white shadow-sm hover:bg-navy-deep"
          >
            {t('cta.book', 'Book Appointment')}
          </Link>
          <a
            href={HOSPITAL_INFO.phoneHref}
            className="btn-press flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg border border-border-subtle bg-white px-4 py-2.5 text-xs font-medium text-navy hover:border-teal/40"
          >
            <Phone className="h-3.5 w-3.5 text-teal-dark" aria-hidden="true" />
            <span>Call Reception: {HOSPITAL_INFO.phoneDisplay}</span>
          </a>
        </div>
      </aside>
    </div>
  );
}
