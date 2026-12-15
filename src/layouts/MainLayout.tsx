import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useCallback, useEffect, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { ScrollProgressBar } from '@/components/animations/ScrollProgressBar';
import { FloatingActions } from '@/components/common/FloatingActions';
import { Footer } from '@/components/footer/Footer';
import { Header } from '@/components/navigation/Header';
import { MobileDrawer } from '@/components/navigation/MobileDrawer';
import { SearchOverlay } from '@/components/navigation/SearchOverlay';
import { useLanguage } from '@/hooks/useLanguage';

export function MainLayout() {
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const prefersReducedMotion = useReducedMotion();
  const { notice } = useLanguage();

  const closeMobileMenu = useCallback(() => setMobileMenuOpen(false), []);
  const closeSearch = useCallback(() => setSearchOpen(false), []);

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
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-navy focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
      >
        Skip to main content
      </a>

      <ScrollProgressBar />

      <Header
        onOpenSearch={() => setSearchOpen(true)}
        onOpenMobileMenu={() => setMobileMenuOpen(true)}
      />

      <MobileDrawer
        isOpen={mobileMenuOpen}
        onClose={closeMobileMenu}
        onOpenSearch={() => setSearchOpen(true)}
      />

      <SearchOverlay isOpen={searchOpen} onClose={closeSearch} />

      <main id="main-content" className="flex-1">
        {notice && (
          <div className="pointer-events-none fixed inset-x-0 top-22 z-30 flex justify-center px-4">
            <div className="pointer-events-auto rounded-full border border-gold/40 bg-navy/90 px-4 py-1.5 text-center text-[11px] text-white shadow-md backdrop-blur-md">
              {notice}
            </div>
          </div>
        )}
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          >
            <Outlet />
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer />
      <FloatingActions />
    </div>
  );
}
