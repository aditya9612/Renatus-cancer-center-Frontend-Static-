import { ArrowUp, CalendarCheck, MessageCircle, Phone, X } from 'lucide-react';
import { useCallback, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { HOSPITAL_INFO } from '@/data/hospital';
import { useModalFocusTrap } from '@/hooks/useModalFocusTrap';
import { useScrollProgress } from '@/hooks/useScrollProgress';

export function FloatingActions() {
  const { showBackToTop } = useScrollProgress(460);
  const [waOpen, setWaOpen] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeWa = useCallback(() => setWaOpen(false), []);
  const location = useLocation();
  const isBookingPage = location.pathname === '/book-appointment';

  useModalFocusTrap(waOpen, dialogRef, closeWa);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Desktop & tablet floating action stack */}
      <div
        className={
          isBookingPage
            ? 'fixed bottom-4 right-4 z-40 flex flex-col items-end gap-3 sm:bottom-6 sm:right-6'
            : 'fixed bottom-[4.5rem] right-4 z-40 flex flex-col items-end gap-3 sm:bottom-6 sm:right-6'
        }
      >
        {waOpen && (
          <div
            ref={dialogRef}
            tabIndex={-1}
            className="renatus-dropdown-enter w-76 max-w-[calc(100vw-2rem)] rounded-2xl border border-border-subtle bg-white p-5 shadow-2xl outline-none"
            role="dialog"
            aria-modal="false"
            aria-label="WhatsApp contact options"
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-teal-dark">
                  Patient Helpdesk
                </p>
                <p className="mt-0.5 font-serif text-lg font-semibold text-navy">
                  Renatus Care Desk
                </p>
              </div>
              <button
                type="button"
                onClick={closeWa}
                aria-label="Close WhatsApp helper"
                className="flex h-8 w-8 items-center justify-center rounded-lg text-muted transition hover:bg-soft-neutral hover:text-navy"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <p className="mt-2.5 text-xs leading-relaxed text-muted">
              Connect via verified reception phone{' '}
              <strong className="font-semibold text-navy">{HOSPITAL_INFO.phoneDisplay}</strong>{' '}
              for non-emergency consultation guidance. For medical emergencies, call 108 / 112.
            </p>
            <div className="mt-4 flex flex-col gap-2">
              <a
                href={`${HOSPITAL_INFO.whatsappHref}?text=${encodeURIComponent(
                  'Hello Renatus Cancer Centre, I would like information regarding a consultation.',
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-press inline-flex items-center justify-center gap-2 rounded-lg bg-teal px-3.5 py-2.5 text-xs font-medium text-white hover:bg-teal-dark"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Open WhatsApp (+91 {HOSPITAL_INFO.phoneDisplay})</span>
              </a>
              <a
                href={HOSPITAL_INFO.phoneHref}
                className="btn-press inline-flex items-center justify-center gap-2 rounded-lg border border-border-subtle bg-soft-white px-3.5 py-2.5 text-xs font-medium text-navy hover:border-teal/40 hover:bg-soft-neutral"
              >
                <Phone className="h-3.5 w-3.5 text-teal-dark" aria-hidden="true" />
                <span>Call {HOSPITAL_INFO.phoneDisplay}</span>
              </a>
            </div>
          </div>
        )}

        <div className="flex items-center gap-2.5">
          {showBackToTop && (
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="btn-press renatus-dropdown-enter flex h-11 w-11 items-center justify-center rounded-full border border-border-subtle bg-white text-navy shadow-md hover:-translate-y-0.5 hover:border-teal hover:text-teal-dark"
            >
              <ArrowUp className="h-4 w-4" aria-hidden="true" />
            </button>
          )}

          <button
            type="button"
            onClick={() => setWaOpen((prev) => !prev)}
            aria-expanded={waOpen}
            aria-label="WhatsApp inquiry helper"
            className="btn-press flex h-11 w-11 items-center justify-center rounded-full bg-teal text-white shadow-lg hover:-translate-y-0.5 hover:bg-teal-dark"
          >
            <MessageCircle className="h-5 w-5" aria-hidden="true" />
          </button>

          {!isBookingPage && (
            <Link
              to="/book-appointment"
              className="btn-press hidden h-11 items-center gap-2 rounded-lg bg-navy px-4 text-xs font-medium text-white shadow-lg ring-1 ring-gold/30 hover:-translate-y-0.5 hover:bg-navy-deep sm:inline-flex"
            >
              <CalendarCheck className="h-4 w-4 text-gold" aria-hidden="true" />
              <span>Book Appointment</span>
            </Link>
          )}
        </div>
      </div>

      {/* Mobile fixed bottom appointment bar */}
      {!isBookingPage && (
        <div className="fixed inset-x-0 bottom-0 z-30 border-t border-border-subtle bg-white/95 px-3 py-2 backdrop-blur-md sm:hidden">
          <div className="flex items-center gap-2">
            <a
              href={HOSPITAL_INFO.phoneHref}
              className="btn-press inline-flex min-h-[42px] flex-1 items-center justify-center gap-1.5 rounded-lg border border-border-subtle bg-soft-white px-2.5 py-2 text-xs font-medium text-navy"
            >
              <Phone className="h-3.5 w-3.5 shrink-0 text-teal-dark" aria-hidden="true" />
              <span>Call {HOSPITAL_INFO.phoneDisplay}</span>
            </a>
            <Link
              to="/book-appointment"
              className="btn-press inline-flex min-h-[42px] flex-[1.35] items-center justify-center gap-1.5 rounded-lg bg-navy px-2.5 py-2 text-xs font-medium text-white"
            >
              <CalendarCheck className="h-3.5 w-3.5 shrink-0 text-gold" aria-hidden="true" />
              <span>Book Appointment</span>
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
