import { ArrowRight, Search, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useModalFocusTrap } from '@/hooks/useModalFocusTrap';
import type { SearchResultItem } from '@/services/searchService';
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
  const [searchState, setSearchState] = useState<{
    query: string;
    items: SearchResultItem[];
  }>({ query: '', items: [] });

  const dialogRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const navigate = useNavigate();

  useModalFocusTrap(isOpen, dialogRef, onClose, inputRef);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen]);

  useEffect(() => {
    let active = true;
    const cleaned = query.trim();
    if (!cleaned) return;

    searchSiteContent(cleaned).then((items) => {
      if (active) {
        setSearchState({ query: cleaned, items: items.slice(0, 6) });
      }
    });

    return () => {
      active = false;
    };
  }, [query]);

  const trimmedQuery = query.trim();
  const results =
    trimmedQuery && searchState.query === trimmedQuery ? searchState.items : [];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onClose();
    navigate(trimmedQuery ? `/search?q=${encodeURIComponent(trimmedQuery)}` : '/search');
  };

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Search Renatus Cancer Centre"
      onClick={onClose}
      className="renatus-backdrop-enter fixed inset-0 z-50 flex items-start justify-center bg-navy-deep/75 px-4 pt-16 backdrop-blur-xs sm:pt-24"
    >
      <div
        ref={dialogRef}
        tabIndex={-1}
        onClick={(e) => e.stopPropagation()}
        className="renatus-modal-enter w-full max-w-2xl overflow-hidden rounded-2xl border border-border-subtle bg-white shadow-2xl outline-none"
      >
        <form onSubmit={handleSubmit} className="flex items-center border-b border-border-subtle px-5 py-4">
          <Search className="h-5 w-5 shrink-0 text-teal-dark" aria-hidden="true" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search treatments, breast care, doctors, prevention, FAQs..."
            aria-label="Search Renatus Cancer Centre"
            className="w-full bg-transparent px-3 text-base text-navy placeholder:text-muted/80 focus:outline-none"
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
            className="flex h-8 w-8 items-center justify-center rounded-lg text-muted transition hover:bg-soft-white hover:text-navy"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </form>

        <div className="max-h-[65vh] overflow-y-auto p-5">
          {!trimmedQuery ? (
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">
                Quick Topics
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {SUGGESTED_TERMS.map((term) => (
                  <button
                    key={term}
                    type="button"
                    onClick={() => setQuery(term)}
                    className="btn-press rounded-lg border border-border-subtle bg-soft-white px-3.5 py-2 text-xs font-medium text-navy hover:border-teal/50 hover:bg-soft-neutral hover:text-teal-dark"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>
          ) : results.length > 0 ? (
            <div className="space-y-2">
              <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">
                Instant Results
              </p>
              {results.map((res) => (
                <Link
                  key={res.id}
                  to={res.to}
                  onClick={onClose}
                  className="group flex items-start justify-between gap-4 rounded-xl border border-transparent p-3 transition hover:border-border-subtle hover:bg-soft-white"
                >
                  <div>
                    <span className="inline-block rounded-md bg-teal/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-teal-dark">
                      {res.category}
                    </span>
                    <h4 className="mt-1 font-serif text-base font-semibold text-navy group-hover:text-teal-dark">
                      {res.title}
                    </h4>
                    <p className="mt-0.5 line-clamp-1 text-xs text-muted">{res.snippet}</p>
                  </div>
                  <ArrowRight
                    className="mt-2 h-4 w-4 shrink-0 text-teal-dark transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
              ))}
              <div className="pt-2">
                <button
                  type="button"
                  onClick={handleSubmit}
                  className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-teal-dark hover:text-navy"
                >
                  <span>View all results for “{query}”</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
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
      </div>
    </div>
  );
}

export default SearchOverlay;
