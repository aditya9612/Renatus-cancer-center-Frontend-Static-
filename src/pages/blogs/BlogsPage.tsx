import { Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Reveal } from '@/components/animations/Reveal';
import { BlogCard } from '@/components/cards/BlogCard';
import { PageHero } from '@/components/common/PageHero';
import { BLOG_ARTICLES, BLOG_CATEGORIES } from '@/data/blogs';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { AppointmentCtaSection } from '@/pages/home/AppointmentCtaSection';
import type { BlogArticle } from '@/types';
import { cn } from '@/utils/cn';

export default function BlogsPage() {
  useDocumentMeta({
    title: 'Cancer Awareness Blogs | Renatus Cancer Centre',
    description:
      'Editorial patient guides and cancer awareness articles on breast health, clinical nutrition, emotional wellbeing, and recovery.',
    canonicalPath: '/blogs',
  });

  const [category, setCategory] = useState<'All' | BlogArticle['category']>('All');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredBlogs = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return BLOG_ARTICLES.filter((article) => {
      const matchesCat = category === 'All' || article.category === category;
      const matchesSearch =
        !q ||
        article.title.toLowerCase().includes(q) ||
        article.excerpt.toLowerCase().includes(q);
      return matchesCat && matchesSearch;
    });
  }, [category, searchTerm]);

  const featured = BLOG_ARTICLES.find((b) => b.featured);

  return (
    <>
      <PageHero
        eyebrow="Patient Education"
        title="Cancer Awareness Journal & Care Insights"
        description="Thoughtful articles designed to answer practical questions about breast screening, nutrition, mental health, and post-surgical rehabilitation."
        breadcrumbs={[{ label: 'Blogs' }]}
      />

      <section className="section-padding bg-soft-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {featured && category === 'All' && !searchTerm && (
            <Reveal direction="up" className="mb-9">
              <BlogCard article={featured} featured />
            </Reveal>
          )}

          <div className="flex flex-col justify-between gap-4 border-b border-border-subtle pb-6 md:flex-row md:items-center">
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter blogs by topic">
              {BLOG_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  aria-pressed={category === cat}
                  onClick={() => setCategory(cat)}
                  className={cn(
                    'btn-press min-h-[40px] rounded-lg px-4 py-2 text-xs font-medium',
                    category === cat
                      ? 'bg-navy text-white shadow-sm'
                      : 'border border-border-subtle bg-white text-muted hover:border-teal/45 hover:text-navy',
                  )}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="relative w-full md:w-72 md:shrink-0">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" aria-hidden="true" />
              <input
                type="search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Filter articles..."
                aria-label="Filter articles by keyword"
                className="min-h-[42px] w-full rounded-xl border border-border-subtle bg-white py-2.5 pl-10 pr-4 text-[13px] text-navy transition focus:border-teal focus:outline-none focus:ring-2 focus:ring-teal/15"
              />
            </div>
          </div>

          {filteredBlogs.length > 0 ? (
            <div
              key={`${category}-${searchTerm}`}
              className={cn(
                'renatus-filter-enter mt-8 grid grid-cols-1 gap-5',
                filteredBlogs.length === 1
                  ? 'max-w-md'
                  : filteredBlogs.length === 2
                    ? 'min-[600px]:grid-cols-2'
                    : 'min-[600px]:grid-cols-2 lg:grid-cols-3',
              )}
            >
              {filteredBlogs.map((article) => (
                <BlogCard key={article.id} article={article} />
              ))}
            </div>
          ) : (
            <div className="mt-12 rounded-2xl border border-border-subtle bg-white p-10 text-center editorial-shadow">
              <p className="font-serif text-xl text-navy">No matching articles found.</p>
              <button
                type="button"
                onClick={() => {
                  setCategory('All');
                  setSearchTerm('');
                }}
                className="btn-press mt-4 rounded-lg bg-navy px-4 py-2.5 text-xs font-medium text-white hover:bg-teal"
              >
                Reset Filters
              </button>
            </div>
          )}
        </div>
      </section>

      <AppointmentCtaSection />
    </>
  );
}
