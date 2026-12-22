import { ArrowLeft, CalendarCheck, Search } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';

export default function NotFoundPage() {
  useDocumentMeta({
    title: 'Page Not Found | Renatus Cancer Centre',
    description: 'The requested page could not be located on Renatus Cancer Centre.',
    canonicalPath: '/404',
    noindex: true,
  });

  return (
    <section className="flex min-h-[75vh] items-center justify-center bg-soft-white px-4 pb-20 pt-32">
      <div className="max-w-xl rounded-2xl border border-border-subtle bg-white p-6 text-center editorial-shadow sm:p-12">
        <span className="inline-block rounded-full bg-teal/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-teal-dark">
          404 · Page Not Found
        </span>
        <h1 className="text-fluid-hero-page mt-4 font-serif font-semibold leading-tight text-navy">
          We Couldn’t Find That Page
        </h1>
        <p className="text-fluid-lead mt-3 leading-relaxed text-muted">
          The page you visited may have been moved or does not exist. Explore our treatments,
          search the site, or return to the Renatus Cancer Centre homepage.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/"
            className="btn-press inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-navy px-5 py-3 text-xs font-medium uppercase tracking-[0.12em] text-white hover:bg-teal"
          >
            <ArrowLeft className="h-4 w-4 text-gold" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
          <Link
            to="/search"
            className="btn-press inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-border-subtle bg-soft-white px-5 py-3 text-xs font-medium uppercase tracking-[0.12em] text-navy hover:border-teal"
          >
            <Search className="h-4 w-4 text-teal-dark" aria-hidden="true" />
            <span>Search Site</span>
          </Link>
          <Link
            to="/book-appointment"
            className="btn-press inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-teal/30 bg-teal/5 px-5 py-3 text-xs font-medium uppercase tracking-[0.12em] text-teal-dark hover:bg-teal hover:text-white"
          >
            <CalendarCheck className="h-4 w-4" aria-hidden="true" />
            <span>Book Appointment</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
