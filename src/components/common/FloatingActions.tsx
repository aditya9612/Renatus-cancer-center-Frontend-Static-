import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUp, CalendarCheck, MessageCircle, Phone, X } from 'lucide-react';
import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { HOSPITAL_INFO } from '@/data/hospital';
import { useScrollProgress } from '@/hooks/useScrollProgress';

export function FloatingActions() {
  const { showBackToTop } = useScrollProgress(460);
  const [waOpen, setWaOpen] = useState(false);
  const location = useLocation();
  const isBookingPage = location.pathname === '/book-appointment';

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Desktop & tablet floating action stack */}
      <div className="fixed bottom-20 right-4 z-40 flex flex-col items-end gap-3 sm:bottom-6 sm:right-6">
        <AnimatePresence>
          {waOpen && (
            <motion.div
              initial={{ opacity: 0, y: 12, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.96 }}
              className="w-72 rounded-2xl border border-border-subtle bg-white p-4 shadow-xl"
              role="dialog"
              aria-label="WhatsApp contact options"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-teal">
                    Patient Helpdesk
                  </p>
                  <p className="font-serif text-base font-semibold text-navy">
                    Renatus Care Desk
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setWaOpen(false)}
                  aria-label="Close WhatsApp helper"
                  className="rounded-lg p-1 text-muted transition hover:bg-soft-white hover:text-navy"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-muted">
                Connect via verified hospital phone number{' '}
                <strong className="font-semibold text-navy">{HOSPITAL_INFO.phoneDisplay}</strong>{' '}
                for consultation guidance.
              </p>
              <div className="mt-3 flex flex-col gap-2">
                <a
                  href={`${HOSPITAL_INFO.whatsappHref}?text=${encodeURIComponent(
                    'Hello Renatus Cancer Centre, I would like information regarding a consultation.',
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#167C80] px-3.5 py-2.5 text-xs font-medium text-white transition hover:bg-teal-dark"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Open WhatsApp (+91 {HOSPITAL_INFO.phoneDisplay})</span>
                </a>
                <a
                  href={HOSPITAL_INFO.phoneHref}
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-navy/15 px-3.5 py-2 text-xs font-medium text-navy transition hover:bg-soft-white"
                >
                  <Phone className="h-3.5 w-3.5 text-teal" />
                  <span>Call {HOSPITAL_INFO.phoneDisplay}</span>
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="flex items-center gap-2.5">
          {showBackToTop && (
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-navy/15 bg-white text-navy shadow-md transition hover:-translate-y-0.5 hover:border-teal hover:text-teal"
            >
              <ArrowUp className="h-4 w-4" />
            </button>
          )}

          <button
            type="button"
            onClick={() => setWaOpen((prev) => !prev)}
            aria-expanded={waOpen}
            aria-label="WhatsApp inquiry helper"
            className="flex h-11 w-11 items-center justify-center rounded-full bg-[#167C80] text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-teal-dark"
          >
            <MessageCircle className="h-5 w-5" />
          </button>

          {!isBookingPage && (
            <Link
              to="/book-appointment"
              className="hidden items-center gap-2 rounded-lg bg-navy px-4 py-3 text-xs font-medium text-white shadow-lg ring-1 ring-gold/30 transition hover:-translate-y-0.5 hover:bg-navy-deep sm:inline-flex"
            >
              <CalendarCheck className="h-4 w-4 text-gold" />
              <span>Book Appointment</span>
            </Link>
          )}
        </div>
      </div>

      {/* Mobile fixed bottom appointment bar */}
      {!isBookingPage && (
        <div className="fixed inset-x-0 bottom-0 z-30 border-t border-border-subtle bg-white/95 px-4 py-2.5 backdrop-blur-md sm:hidden">
          <div className="flex items-center gap-2.5">
            <a
              href={HOSPITAL_INFO.phoneHref}
              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-navy/15 bg-soft-white py-2.5 text-xs font-medium text-navy"
            >
              <Phone className="h-3.5 w-3.5 text-teal" />
              <span>Call {HOSPITAL_INFO.phoneDisplay}</span>
            </a>
            <Link
              to="/book-appointment"
              className="inline-flex flex-[1.4] items-center justify-center gap-1.5 rounded-lg bg-navy py-2.5 text-xs font-medium text-white"
            >
              <CalendarCheck className="h-3.5 w-3.5 text-gold" />
              <span>Book Appointment</span>
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
