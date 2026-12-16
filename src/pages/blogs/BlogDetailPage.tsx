import { ArrowLeft, CheckCircle2, Clock, User } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { Reveal } from '@/components/animations/Reveal';
import { BlogCard } from '@/components/cards/BlogCard';
import { PageHero } from '@/components/common/PageHero';
import { ResponsiveImage } from '@/components/common/ResponsiveImage';
import { BLOG_ARTICLES } from '@/data/blogs';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import NotFoundPage from '@/pages/legal/NotFoundPage';

export default function BlogDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const article = BLOG_ARTICLES.find((item) => item.slug === slug);

  useDocumentMeta({
    title: article ? `${article.title} | Renatus Cancer Centre` : 'Article Not Found',
    description: article?.excerpt ?? 'Requested blog article could not be found.',
    canonicalPath: article ? `/blogs/${article.slug}` : '/blogs',
    image: article?.image,
    noindex: !article,
  });

  if (!article) {
    return <NotFoundPage />;
  }

  const related = BLOG_ARTICLES.filter((b) => b.id !== article.id).slice(0, 2);

  return (
    <>
      <PageHero
        eyebrow={article.category}
        title={article.title}
        description={article.excerpt}
        breadcrumbs={[
          { label: 'Blogs', to: '/blogs' },
          { label: article.category },
        ]}
      />

      <article className="section-padding bg-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-border-subtle pb-5 text-xs text-muted">
            <Link
              to="/blogs"
              className="inline-flex items-center gap-1.5 font-semibold uppercase tracking-[0.14em] text-teal-dark hover:text-navy"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>All Articles</span>
            </Link>

            <div className="flex flex-wrap items-center gap-4">
              <span className="inline-flex items-center gap-1.5">
                <User className="h-3.5 w-3.5 text-teal-dark" aria-hidden="true" />
                {article.authorName}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-teal-dark" aria-hidden="true" />
                {article.readTime}
              </span>
              <span>{article.publishedDate}</span>
            </div>
          </div>

          <Reveal direction="curtain">
            <div className="overflow-hidden rounded-2xl border border-border-subtle editorial-shadow">
              <ResponsiveImage
                src={article.image}
                alt={article.imageAlt}
                sizes="(min-width: 1024px) 840px, 95vw"
                aspectClassName="aspect-[16/9]"
                imgClassName="object-[50%_22%]"
                priority
              />
            </div>
          </Reveal>

          <Reveal direction="up" delay={80} className="mt-10 space-y-6 text-base leading-[1.85] text-ink">
            {article.contentParagraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </Reveal>

          <Reveal direction="up" delay={100}>
            <div className="mt-10 rounded-2xl border border-border-subtle bg-soft-neutral/55 p-7">
              <h2 className="font-serif text-xl font-semibold text-navy">Key Takeaways</h2>
              <ul className="mt-4 space-y-3">
                {article.keyTakeaways.map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-sm text-ink">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-dark" aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <p className="mt-8 rounded-xl border border-gold/45 bg-gold/10 p-4 text-xs leading-relaxed text-navy">
            Medical Disclaimer: Educational articles are provided for general awareness and do not
            replace personalised medical assessment by a qualified specialist.
          </p>

          <div className="mt-14 border-t border-border-subtle pt-10">
            <h2 className="font-serif text-2xl font-semibold text-navy">Related Reading</h2>
            <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
              {related.map((rel) => (
                <BlogCard key={rel.id} article={rel} />
              ))}
            </div>
          </div>
        </div>
      </article>
    </>
  );
}
