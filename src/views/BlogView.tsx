import React, { useState } from 'react';
import { FadeUpGrid } from '../components/motion/FadeUpGrid';
import { SEO } from '../components/SEO';
import { useLanguage } from '../context/LanguageContext';
import { BlogPost } from '../types';

interface BlogViewProps {
  posts: BlogPost[];
  onNavigate: (view: string, detailId?: string) => void;
}

export const BlogView: React.FC<BlogViewProps> = ({ posts, onNavigate }) => {
  const { t } = useLanguage();
  const [activeCategory, setActiveCategory] = useState<string>('ALL');

  const categories = ['ALL', 'WELLNESS', 'BODY', 'SKINCARE', 'RITUALS'];

  const featuredPost = posts[0] || {
    id: 'travel-essentials',
    slug: 'travel-essentials',
    title: 'Travel Essentials: Skincare, Body Care Products For Your Next Trip',
    kicker: 'MAINTAINING NOURISHED SKIN ACROSS CLIMATES',
    category: 'BODY',
    date: '14 FEB 2024',
    readTime: '6 MINS READ',
    image: '/src/assets/images/hero_balinese_spa_1792490857753.jpg',
    summary:
      'Wherever your travels may take you, your ability to travel light can help you enjoy your vacation. However, your self-care routines should not be compromised.',
  };

  const filteredPosts =
    activeCategory === 'ALL'
      ? posts
      : posts.filter((p) => p.category.toUpperCase().includes(activeCategory));

  return (
    <div className="min-h-screen pt-24 pb-20">
      <SEO
        title="Wellness Journal & Balinese Care Tips"
        description="Read holistic wellness tips, travel skincare advice, and natural Balinese rejuvenation rituals from our therapists in Seminyak."
      />

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Featured Post Hero matching BlogPage_db47eb75.png */}
        <section
          onClick={() => onNavigate('blog-post', featuredPost.slug)}
          className="relative rounded-3xl overflow-hidden shadow-2xl min-h-[460px] md:min-h-[520px] flex items-end p-6 md:p-14 mb-16 cursor-pointer group"
        >
          <img
            src={featuredPost.image}
            alt={featuredPost.title}
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-black/25" />

          <div className="relative z-10 text-white max-w-3xl space-y-4">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-[#D66843] text-white text-[10px] font-bold tracking-widest uppercase">
              <span>📖</span>
              <span>{featuredPost.category}</span>
            </span>

            <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-white leading-tight font-normal">
              {featuredPost.title}
            </h1>

            <p className="text-white/85 text-xs sm:text-sm md:text-base leading-relaxed max-w-2xl font-light">
              {featuredPost.summary}
            </p>

            <div className="pt-2">
              <button className="px-6 py-2.5 rounded-full bg-[#5E8577] hover:bg-[#4A6E62] text-white text-xs font-semibold tracking-wider uppercase transition-colors shadow-md group-hover:scale-102">
                {t('blog.continueReading')}
              </button>
            </div>
          </div>
        </section>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center gap-2 mb-10">
          {categories.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2 rounded-full text-xs font-semibold tracking-wider uppercase transition-all duration-300 cursor-pointer ${
                  isActive
                    ? 'bg-[#3C5A4F] text-white shadow-md'
                    : 'bg-white text-stone-600 hover:text-[#1F332C] hover:bg-stone-100 border border-stone-200'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Section Title: RECENT BLOG POSTS */}
        <div className="mb-8">
          <div className="inline-block pb-1 border-b-2 border-[#D66843]">
            <h2 className="text-xs font-bold tracking-widest uppercase text-[#1F332C]">
              {t('blog.recent')}
            </h2>
          </div>
        </div>

        {/* Posts Grid with Cadence FadeUpGrid */}
        <FadeUpGrid
          key={activeCategory}
          columns={3}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {filteredPosts.map((post) => (
            <article
              key={post.id}
              onClick={() => onNavigate('blog-post', post.slug)}
              className="bg-white rounded-2xl overflow-hidden border border-[#DDD6C8] shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-1.5 cursor-pointer flex flex-col group"
            >
              {/* Thumbnail Container */}
              <div className="relative h-56 w-full overflow-hidden bg-stone-100">
                <img
                  src={post.image}
                  alt={post.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-106"
                />
              </div>

              {/* Card Body */}
              <div className="p-6 flex flex-col flex-1 justify-between space-y-4">
                <div className="space-y-2">
                  <span className="text-[11px] font-semibold text-stone-400 tracking-wider uppercase">
                    {post.date}
                  </span>
                  <h3 className="font-serif text-xl text-[#1F332C] group-hover:text-[#5E8577] transition-colors leading-snug">
                    {post.title}
                  </h3>
                  <p className="text-stone-600 text-xs leading-relaxed line-clamp-3">
                    {post.summary}
                  </p>
                </div>

                {/* Tags row matching mockup */}
                <div className="flex items-center gap-2 pt-2 border-t border-stone-100">
                  <span className="px-2.5 py-1 rounded bg-[#D66843] text-white text-[10px] font-bold tracking-wider uppercase">
                    {post.category}
                  </span>
                  <span className="text-stone-400 text-xs font-medium ml-auto">
                    {post.readTime}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </FadeUpGrid>

        {/* Load More Button */}
        <div className="mt-14 text-center">
          <button
            onClick={() => setActiveCategory('ALL')}
            className="px-8 py-3 rounded-full bg-[#5E8577] hover:bg-[#4A6E62] text-white text-xs font-semibold tracking-wider uppercase transition-colors shadow-md"
          >
            {t('blog.loadMore')}
          </button>
        </div>
      </div>
    </div>
  );
};
