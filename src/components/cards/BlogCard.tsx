import { ArrowRight, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SpotlightCard } from '@/components/animations/SpotlightCard';
import { DemoBadge } from '@/components/common/DemoBadge';
import { ResponsiveImage } from '@/components/common/ResponsiveImage';
import type { BlogArticle } from '@/types';

interface BlogCardProps {
  article: BlogArticle;
  featured?: boolean;
}

export function BlogCard({ article, featured = false }: BlogCardProps) {
  if (featured) {
    return (
      <SpotlightCard
        spotlightColor="rgba(198, 165, 107, 0.14)"
        className="group overflow-hidden rounded-2xl border border-border-subtle bg-white editorial-shadow transition-shadow duration-300 hover:editorial-shadow-hover"
      >
        <article className="grid lg:grid-cols-12">
          <Link to={`/blogs/${article.slug}`} className="block overflow-hidden lg:col-span-6">
            <ResponsiveImage
              src={article.image}
              alt={article.imageAlt}
              aspectClassName="aspect-[16/10] lg:h-full lg:aspect-auto"
            />
          </Link>
          <div className="flex flex-col justify-between p-7 sm:p-9 lg:col-span-6">
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="rounded-full bg-teal/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-teal">
                  {article.category}
                </span>
                <DemoBadge label="Sample Article" />
              </div>
              <h3 className="mt-4 font-serif text-2xl font-semibold leading-snug text-navy transition-colors group-hover:text-teal sm:text-3xl">
                <Link to={`/blogs/${article.slug}`}>{article.title}</Link>
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
                {article.excerpt}
              </p>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-border-subtle pt-5">
              <div className="flex items-center gap-3 text-xs text-muted">
                <span>{article.publishedDate}</span>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5 text-teal" />
                  {article.readTime}
                </span>
              </div>
              <Link
                to={`/blogs/${article.slug}`}
                className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-navy transition group-hover:text-teal"
              >
                <span>Read More</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </article>
      </SpotlightCard>
    );
  }

  return (
    <SpotlightCard
      spotlightColor="rgba(198, 165, 107, 0.12)"
      enableTilt
      maxTilt={2.5}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border-subtle bg-white editorial-shadow transition-shadow duration-300 hover:editorial-shadow-hover"
    >
      <article className="flex h-full flex-col">
        <Link to={`/blogs/${article.slug}`} className="block overflow-hidden">
          <ResponsiveImage
            src={article.image}
            alt={article.imageAlt}
            aspectClassName="aspect-[4/3]"
          />
        </Link>
        <div className="flex flex-1 flex-col justify-between p-6">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-[11px] font-semibold uppercase tracking-[0.15em] text-teal">
                {article.category}
              </span>
              <span className="inline-flex items-center gap-1 text-[11px] text-muted">
                <Clock className="h-3 w-3" />
                {article.readTime}
              </span>
            </div>
            <h3 className="mt-2 font-serif text-xl font-semibold leading-snug text-navy transition-colors group-hover:text-teal">
              <Link to={`/blogs/${article.slug}`}>{article.title}</Link>
            </h3>
            <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-muted">
              {article.excerpt}
            </p>
          </div>

          <div className="mt-5 flex items-center justify-between border-t border-border-subtle pt-4">
            <span className="text-[11px] text-muted">{article.publishedDate}</span>
            <Link
              to={`/blogs/${article.slug}`}
              className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-navy transition group-hover:text-teal"
            >
              <span>Read More</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </article>
    </SpotlightCard>
  );
}
