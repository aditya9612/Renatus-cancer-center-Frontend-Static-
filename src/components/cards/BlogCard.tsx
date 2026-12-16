import { ArrowRight, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ResponsiveImage } from '@/components/common/ResponsiveImage';
import { useSpotlightPointer } from '@/hooks/useSpotlight';
import type { BlogArticle } from '@/types';

interface BlogCardProps {
  article: BlogArticle;
  featured?: boolean;
}

export function BlogCard({ article, featured = false }: BlogCardProps) {
  const { onPointerMove } = useSpotlightPointer<HTMLElement>();

  if (featured) {
    return (
      <article
        onPointerMove={onPointerMove}
        className="renatus-spotlight-card group grid overflow-hidden rounded-2xl border border-border-subtle bg-white editorial-shadow transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-teal/40 hover:editorial-shadow-hover lg:grid-cols-12"
      >
        <Link to={`/blogs/${article.slug}`} className="block overflow-hidden bg-soft-neutral lg:col-span-6">
          <ResponsiveImage
            src={article.image}
            alt={article.imageAlt}
            sizes="(min-width: 1024px) 600px, 95vw"
            aspectClassName="aspect-[16/10] lg:h-full lg:aspect-auto"
            imgClassName="object-[50%_22%]"
          />
        </Link>
        <div className="flex flex-col justify-between p-7 sm:p-9 lg:col-span-6">
          <div>
            <span className="inline-block rounded-md border border-border-subtle bg-soft-white px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-teal-dark">
              {article.category}
            </span>
            <h3 className="mt-4 font-serif text-2xl font-semibold leading-snug text-navy transition-colors group-hover:text-teal-dark sm:text-3xl">
              <Link to={`/blogs/${article.slug}`}>{article.title}</Link>
            </h3>
            <p className="mt-3 text-sm leading-[1.72] text-muted sm:text-base">
              {article.excerpt}
            </p>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-border-subtle pt-5">
            <div className="flex items-center gap-3 text-xs text-muted">
              <span>{article.publishedDate}</span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1">
                <Clock className="h-3.5 w-3.5 text-teal-dark" aria-hidden="true" />
                {article.readTime}
              </span>
            </div>
            <Link
              to={`/blogs/${article.slug}`}
              className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-navy transition group-hover:text-teal-dark"
            >
              <span>Read More</span>
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article
      onPointerMove={onPointerMove}
      className="renatus-spotlight-card group flex h-full flex-col overflow-hidden rounded-2xl border border-border-subtle bg-white editorial-shadow transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-teal/40 hover:editorial-shadow-hover"
    >
      <Link to={`/blogs/${article.slug}`} className="block overflow-hidden bg-soft-neutral">
        <ResponsiveImage
          src={article.image}
          alt={article.imageAlt}
          sizes="(min-width: 1024px) 380px, (min-width: 768px) 48vw, 95vw"
          aspectClassName="aspect-[4/3]"
          imgClassName="object-[50%_22%]"
        />
      </Link>
      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-[11px] font-semibold uppercase tracking-[0.15em] text-teal-dark">
              {article.category}
            </span>
            <span className="inline-flex items-center gap-1 text-[11px] text-muted">
              <Clock className="h-3 w-3 text-teal-dark" aria-hidden="true" />
              {article.readTime}
            </span>
          </div>
          <h3 className="mt-2 font-serif text-xl font-semibold leading-snug text-navy transition-colors group-hover:text-teal-dark">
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
            className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-navy transition group-hover:text-teal-dark"
          >
            <span>Read More</span>
            <ArrowRight
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </article>
  );
}
