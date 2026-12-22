import { ArrowRight, Search } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { PageHero } from '@/components/common/PageHero';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import type { SearchResultItem } from '@/services/searchService';
import { searchSiteContent } from '@/services/searchService';

export default function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') ?? '';
  const [inputValue, setInputValue] = useState(initialQuery);
  const [prevUrlQuery, setPrevUrlQuery] = useState(initialQuery);
  const [searchState, setSearchState] = useState<{
    query: string;
    items: SearchResultItem[];
  }>({ query: '', items: [] });

  if (initialQuery !== prevUrlQuery) {
    setPrevUrlQuery(initialQuery);
    setInputValue(initialQuery);
  }

  useDocumentMeta({
    title: initialQuery ? `Search: ${initialQuery} | Renatus Cancer Centre` : 'Search | Renatus Cancer Centre',
    description: 'Search treatments, specialist pathways, blogs, events, and FAQs at Renatus Cancer Centre.',
    canonicalPath: '/search',
    noindex: true,
  });

  useEffect(() => {
    let active = true;
    const cleaned = initialQuery.trim();
    if (!cleaned) return;

    searchSiteContent(cleaned).then((items) => {
      if (active) {
        setSearchState({ query: cleaned, items });
      }
    });

    return () => {
      active = false;
    };
  }, [initialQuery]);

  const trimmedQuery = initialQuery.trim();
  const isSearching = Boolean(trimmedQuery && searchState.query !== trimmedQuery);
  const results =
    trimmedQuery && searchState.query === trimmedQuery ? searchState.items : [];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = inputValue.trim();
    setSearchParams(cleaned ? { q: cleaned } : {});
  };

  return (
    <>
      <PageHero
        eyebrow="Site Search"
        title="Search Renatus Cancer Centre"
        description="Locate treatments, supportive care pathways, specialists, educational articles, events, or Pune contact details."
        breadcrumbs={[{ label: 'Search Results' }]}
      />

      <section className="section-padding bg-soft-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <form onSubmit={handleSubmit} className="flex flex-col gap-3 sm:flex-row">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-teal-dark" aria-hidden="true" />
              <input
                type="search"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Try: Breast Surgery, Medical Oncology, Nutrition, Pune..."
                aria-label="Search keyword"
                className="min-h-[46px] w-full rounded-xl border border-border-subtle bg-white py-3.5 pl-11 pr-4 text-sm text-navy shadow-sm transition focus:border-teal focus:outline-none focus:ring-2 focus:ring-teal/15"
              />
            </div>
            <button
              type="submit"
              className="btn-press min-h-[46px] rounded-xl bg-navy px-6 py-3.5 text-xs font-medium uppercase tracking-[0.12em] text-white hover:bg-teal"
            >
              Search
            </button>
          </form>

          <div className="mt-8" aria-live="polite">
            {trimmedQuery ? (
              <>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">
                  {isSearching
                    ? 'Searching...'
                    : `${results.length} result${results.length === 1 ? '' : 's'} for “${initialQuery}”`}
                </p>

                {!isSearching && results.length > 0 ? (
                  <div className="mt-4 space-y-3">
                    {results.map((item) => (
                      <Link
                        key={item.id}
                        to={item.to}
                        className="flex items-start justify-between gap-4 rounded-2xl border border-border-subtle bg-white p-5 editorial-shadow transition hover:border-teal/40"
                      >
                        <div>
                          <span className="rounded-full bg-teal/10 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-teal-dark">
                            {item.category}
                          </span>
                          <h2 className="mt-2 font-serif text-[clamp(1.1rem,1.02rem+0.35vw,1.25rem)] font-semibold text-navy">
                            {item.title}
                          </h2>
                          <p className="text-fluid-body mt-1 leading-relaxed text-muted">{item.snippet}</p>
                        </div>
                        <ArrowRight className="mt-2 h-4 w-4 shrink-0 text-teal" aria-hidden="true" />
                      </Link>
                    ))}
                  </div>
                ) : !isSearching ? (
                  <div className="mt-6 rounded-2xl border border-border-subtle bg-white p-10 text-center">
                    <h2 className="font-serif text-2xl font-semibold text-navy">
                      No matching entries found
                    </h2>
                    <p className="mt-2 text-sm text-muted">
                      Try broader terms like Oncology, Breast, Nutrition, Physiotherapy, or Contact.
                    </p>
                  </div>
                ) : null}
              </>
            ) : (
              <div className="rounded-2xl border border-border-subtle bg-white p-8 text-center">
                <p className="font-serif text-xl text-navy">
                  Enter a keyword above to search across the website.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
