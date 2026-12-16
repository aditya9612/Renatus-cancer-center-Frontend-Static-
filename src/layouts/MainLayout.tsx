import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { FloatingActions } from '@/components/common/FloatingActions';
import { Footer } from '@/components/footer/Footer';
import { Header } from '@/components/navigation/Header';
import { MobileDrawer } from '@/components/navigation/MobileDrawer';
import { useLanguage } from '@/hooks/useLanguage';

const SearchOverlay = lazy(() => import('@/components/navigation/SearchOverlay'));

export function MainLayout() {
  const [searchOpen, setSearchOpen] = useState(false);
  const [hasLoadedSearch, setHasLoadedSearch] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const { notice } = useLanguage();

  const openSearch = useCallback(() => {
    setHasLoadedSearch(true);
    setSearchOpen(true);
  }, []);
  const closeSearch = useCallback(() => setSearchOpen(false), []);
  const closeMobileMenu = useCallback(() => setMobileMenuOpen(false), []);

  useEffect(() => {
    if (location.hash) {
      const targetId = location.hash.slice(1);
      const timer = window.setTimeout(() => {
        document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' });
      }, 80);
      return () => window.clearTimeout(timer);
    }
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [location.pathname, location.hash]);

  return (
    <div className="flex min-h-screen flex-col bg-soft-white text-ink">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-navy focus:px-4 focus:py-2.5 focus:text-sm focus:font-medium focus:text-white focus:shadow-lg"
      >
        Skip to main content
      </a>

      <Header
        onOpenSearch={openSearch}
        onOpenMobileMenu={() => setMobileMenuOpen(true)}
      />

      <MobileDrawer
        isOpen={mobileMenuOpen}
        onClose={closeMobileMenu}
        onOpenSearch={openSearch}
      />

      {hasLoadedSearch && (
        <Suspense fallback={null}>
          <SearchOverlay isOpen={searchOpen} onClose={closeSearch} />
        </Suspense>
      )}

      <main id="main-content" className="flex-1">
        {notice && (
          <div
            role="status"
            aria-live="polite"
            className="pointer-events-none fixed inset-x-0 top-22 z-30 flex justify-center px-4"
          >
            <div className="renatus-dropdown-enter pointer-events-auto rounded-full border border-gold/45 bg-navy-deep/95 px-4 py-1.5 text-center text-[11px] font-medium text-white shadow-md">
              {notice}
            </div>
          </div>
        )}
        <div key={location.pathname} className="renatus-route-enter">
          <Outlet />
        </div>
      </main>

      <Footer />
      <FloatingActions />
    </div>
  );
}
