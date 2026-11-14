import React from 'react';
import { MarkdownRenderer } from '../components/MarkdownRenderer';
import { SEO } from '../components/SEO';
import { SocialLinks } from '../components/SocialLinks';
import { TreatmentCard } from '../components/TreatmentCard';
import { useLanguage } from '../context/LanguageContext';
import { useBlogPosts } from '../hooks/useBlogPosts';
import { BlogPost, Treatment } from '../types';

interface BlogPostViewProps {
  slug: string;
  posts: BlogPost[];
  treatments: Treatment[];
  onNavigate: (view: string, detailId?: string) => void;
}

export const BlogPostView: React.FC<BlogPostViewProps> = ({
  slug,
  posts,
  treatments,
  onNavigate,
}) => {
  const { t } = useLanguage();
  const { currentPost: post, relatedTreatments } = useBlogPosts(posts, slug, treatments);

  if (!post) {
    return (
      <div className="min-h-screen pt-32 pb-20 text-center px-4">
        <h2 className="font-serif text-3xl text-[#1F332C]">Post not found</h2>
        <button
          onClick={() => onNavigate('blog')}
          className="mt-4 px-6 py-2 bg-[#3C5A4F] text-white rounded-full text-xs"
        >
          Back to Blog
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-20">
      <SEO
        title={post.title}
        description={post.summary}
        image={post.image}
        schemaType="BlogPosting"
        schemaData={{
          headline: post.title,
          datePublished: post.date,
          author: {
            '@type': 'Person',
            name: post.author.name,
          },
          image: post.image,
        }}
      />

      <article className="max-w-6xl mx-auto px-6 md:px-12">
        {/* Top Header Grid matching BlogPostPage_ec88c138.png */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-12">
          {/* Headline & Kicker */}
          <div className="lg:col-span-8 space-y-4">
            <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-[#1F332C] leading-tight font-normal">
              {post.title}
            </h1>
            <p className="text-xs uppercase tracking-widest text-[#5E8577] font-semibold">
              {post.kicker}
            </p>
          </div>

          {/* Right Metadata Card */}
          <div className="lg:col-span-4 bg-white p-6 rounded-2xl border border-stone-200 shadow-sm space-y-4">
            <div>
              <span className="text-[10px] uppercase font-bold tracking-widest text-stone-400 block mb-1.5">
                {t('blog.category')}
              </span>
              <div className="flex flex-wrap gap-1.5">
                <span className="px-3 py-1 rounded bg-[#D66843] text-white text-[10px] font-bold tracking-wider uppercase">
                  {post.category}
                </span>
                <span className="px-3 py-1 rounded bg-[#D66843] text-white text-[10px] font-bold tracking-wider uppercase">
                  WELLNESS
                </span>
              </div>
            </div>

            <div>
              <span className="text-[10px] uppercase font-bold tracking-widest text-stone-400 block mb-0.5">
                {t('blog.date')}
              </span>
              <p className="text-xs font-semibold text-[#1F332C]">{post.date}</p>
            </div>

            <div>
              <span className="text-[10px] uppercase font-bold tracking-widest text-stone-400 block mb-0.5">
                {t('blog.readTime')}
              </span>
              <p className="text-xs font-semibold text-[#1F332C]">{post.readTime}</p>
            </div>
          </div>
        </div>

        {/* Large Hero Media Container */}
        <div className="relative rounded-3xl overflow-hidden h-[360px] md:h-[500px] mb-14 shadow-xl">
          <img
            src={post.image}
            alt={post.title}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Article Body & Author Bio Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-20">
          {/* Main Article Content rendered with MarkdownRenderer */}
          <div className="lg:col-span-8">
            <MarkdownRenderer content={post.content} />

            {/* Pull Quote matching mockup */}
            {post.pullQuote && (
              <div className="my-10 py-6 px-4 border-y border-[#DDD6C8] text-center">
                <blockquote className="font-serif italic text-xl md:text-2xl lg:text-3xl text-[#D66843] leading-snug">
                  "{post.pullQuote}"
                </blockquote>
              </div>
            )}
          </div>

          {/* Right Column: Author Card matching mockup */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm space-y-4">
              <div>
                <span className="text-[10px] uppercase tracking-widest font-bold text-stone-400 block mb-1">
                  {t('blog.author')}
                </span>
                <h4 className="font-serif text-lg font-bold text-[#1F332C]">
                  {post.author.name}
                </h4>
                {post.author.role && (
                  <span className="text-xs text-[#5E8577] font-medium block mt-0.5">
                    {post.author.role}
                  </span>
                )}
              </div>

              <p className="text-xs text-stone-600 leading-relaxed">
                {post.author.bio}
              </p>

              <div className="pt-3 border-t border-stone-100">
                <span className="text-[10px] uppercase tracking-widest font-bold text-stone-400 block mb-2">
                  SOCIAL
                </span>
                <SocialLinks variant="brand" />
              </div>
            </div>
          </div>
        </div>

        {/* Related Treatments Section */}
        <div className="border-t border-[#DDD6C8] pt-14 mb-16">
          <h3 className="font-serif text-2xl md:text-3xl text-[#1F332C] mb-8">
            {t('blog.related')}
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {relatedTreatments.map((item) => (
              <TreatmentCard
                key={item.id}
                treatment={item}
                onSelect={(selectedSlug) => onNavigate('treatment-detail', selectedSlug)}
                compact
              />
            ))}
          </div>

          <div className="mt-12 text-center">
            <button
              onClick={() => onNavigate('blog')}
              className="px-8 py-3 rounded-full bg-white hover:bg-stone-100 text-[#1F332C] border border-[#DDD6C8] text-xs font-semibold tracking-wider uppercase transition-colors shadow-sm cursor-pointer"
            >
              {t('blog.back')}
            </button>
          </div>
        </div>
      </article>
    </div>
  );
};
