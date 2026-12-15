import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Search, X } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { searchSiteContent } from '@/services/searchService';

interface SearchOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

const SUGGESTED_TERMS = [
  'Medical Oncology',
  'Breast Cancer',
  'Breast Surgery',
  'Nutrition',
  'Mental Health',
  'Physiotherapy',
  'Pune Address',
];

export function SearchOverlay({ isOpen, onClose }: SearchOverlayProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (!isOpen) return;
    const timer = window.setTimeout(() => inputRef.current?.focus(), 60);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  const results = useMemo(() => searchSiteContent(query).slice(0, 6), [query]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = query.trim();
    onClose();
    navigate(cleaned ? `/search?q=${encodeURIComponent(cleaned)}` : '/search');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Search Renatus Cancer Centre"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-start justify-center bg-navy/75 px-4 pt-16 backdrop-blur-sm sm:pt-24"
        >
          <motion.div
            initial={{ opacity: 0, y: -14, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -14, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl overflow-hidden rounded-2xl bg-white shadow-2xl"
          >
            <form onSubmit={handleSubmit} className="flex items-center border-b border-border-subtle px-5 py-4">
              <Search className="h-5 w-5 shrink-0 text-teal" aria-hidden="true" />
              <input
                ref={inputRef}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search treatments, breast care, doctors, prevention, FAQs..."
                className="w-full bg-transparent px-3 text-base text-navy placeholder:text-muted/70 focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  className="mr-2 rounded-md px-2 py-1 text-xs font-medium text-muted hover:bg-soft-white hover:text-navy"
                >
                  Clear
                </button>
              )}
              <button
                type="button"
                onClick={onClose}
                aria-label="Close search overlay"
                className="flex h-8 w-8 items-center justify-center rounded-lg text-muted hover:bg-soft-white hover:text-navy"
              >
                <X className="h-4 w-4" />
              </button>
            </form>

            <div className="max-h-[65vh] overflow-y-auto p-5">
              {!query.trim() ? (
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">
                    Quick Topics
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {SUGGESTED_TERMS.map((term) => (
                      <button
                        key={term}
                        type="button"
                        onClick={() => setQuery(term)}
                        className="rounded-full border border-border-subtle bg-soft-white px-3.5 py-1.5 text-xs font-medium text-navy transition hover:border-teal hover:text-teal"
                      >
                        {term}
                      </button>
                    ))}
                  </div>
                </div>
              ) : results.length > 0 ? (
                <div className="space-y-2">
                  <p className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-muted">
                    Instant Results
                  </p>
                  {results.map((res) => (
                    <Link
                      key={res.id}
                      to={res.to}
                      onClick={onClose}
                      className="flex items-start justify-between gap-4 rounded-xl border border-transparent p-3 transition hover:border-teal/20 hover:bg-soft-white"
                    >
                      <div>
                        <span className="inline-block rounded-full bg-teal/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-teal">
                          {res.category}
                        </span>
                        <h4 className="mt-1 font-serif text-base font-semibold text-navy">
                          {res.title}
                        </h4>
                        <p className="mt-0.5 line-clamp-1 text-xs text-muted">{res.snippet}</p>
                      </div>
                      <ArrowRight className="mt-2 h-4 w-4 shrink-0 text-teal" />
                    </Link>
                  ))}
                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={handleSubmit}
                      className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-teal hover:text-navy"
                    >
                      <span>View all results for “{query}”</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              ) : (
                <div className="py-8 text-center">
                  <p className="font-serif text-lg text-navy">No direct matches found.</p>
                  <p className="mt-1 text-xs text-muted">
                    Try searching for Medical Oncology, Breast Surgery, Nutrition, or Contact.
                  </p>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
