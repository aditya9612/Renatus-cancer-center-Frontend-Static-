import { ArrowRight } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Reveal } from '@/components/animations/Reveal';
import { BlogCard } from '@/components/cards/BlogCard';
import { DemoBadge } from '@/components/common/DemoBadge';
import { SectionHeading } from '@/components/common/SectionHeading';
import { BLOG_CATEGORIES, DEMO_BLOGS } from '@/data/blogs';
import type { BlogArticle } from '@/types';
import { cn } from '@/utils/cn';

export function BlogsSection() {
  const [selectedCategory, setSelectedCategory] = useState<'All' | BlogArticle['category']>('All');

  const featuredArticle = useMemo(
    () => DEMO_BLOGS.find((b) => b.featured) ?? DEMO_BLOGS[0],
    [],
  );

  const latestArticles = useMemo(() => {
    const pool =
      selectedCategory === 'All'
        ? DEMO_BLOGS.filter((b) => b.id !== featuredArticle.id)
        : DEMO_BLOGS.filter((b) => b.category === selectedCategory);
    return pool.slice(0, 3);
  }, [selectedCategory, featuredArticle.id]);

  return (
    <section className="section-padding bg-soft-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <Reveal direction="left">
            <div className="mb-3">
              <DemoBadge label="Sample Cancer Awareness Articles" />
            </div>
            <SectionHeading
              eyebrow="Cancer Awareness Journal"
              title="Trusted Insights for Patients & Caregivers"
              description="Clear, anxiety-reducing medical reading across breast health, practical nutrition, mental wellbeing, and post-surgical recovery."
            />
          </Reveal>

          <Reveal direction="right" delay={0.08}>
            <Link
              to="/blogs"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-teal hover:text-navy"
            >
              <span>View All Articles</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>

        {/* Featured Editorial Article */}
        <Reveal direction="scale" className="mt-10">
          <BlogCard article={featuredArticle} featured />
        </Reveal>

        {/* Category Filter Tabs */}
        <div
          className="mt-10 flex flex-wrap gap-2"
          role="tablist"
          aria-label="Filter blog categories"
        >
          {BLOG_CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={selectedCategory === category}
              onClick={() => setSelectedCategory(category)}
              className={cn(
                'rounded-full px-4 py-2 text-xs font-medium transition-all',
                selectedCategory === category
                  ? 'bg-navy text-white shadow-sm'
                  : 'border border-border-subtle bg-white text-muted hover:border-teal/40 hover:text-navy',
              )}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="mt-8 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {latestArticles.map((article, idx) => (
            <Reveal key={article.id} delay={idx * 0.06}>
              <BlogCard article={article} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
