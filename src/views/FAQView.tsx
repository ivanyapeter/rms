import React, { useState } from 'react';
import { PageHeroHeader } from '../components/PageHeroHeader';
import { SEO } from '../components/SEO';
import { useLanguage } from '../context/LanguageContext';
import { FaqCategory } from '../types';

interface FAQViewProps {
  faqCategories: FaqCategory[];
  onNavigate: (view: string) => void;
}

export const FAQView: React.FC<FAQViewProps> = ({ faqCategories, onNavigate }) => {
  const { language, t } = useLanguage();
  const [openItems, setOpenItems] = useState<Record<string, boolean>>({
    'faq-cat-01-1': true, // Open the first item by default
  });
  const [searchQuery, setSearchQuery] = useState('');

  const toggleItem = (id: string) => {
    setOpenItems((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  // Build flattened FAQ list for Schema.org and search filtering
  const allQuestions = faqCategories.flatMap((cat) => cat.questions);
  const faqSchemaData = {
    mainEntity: allQuestions.map((q) => ({
      '@type': 'Question',
      name: q.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: q.answer,
      },
    })),
  };

  const filteredCategories = faqCategories
    .map((cat) => {
      const filteredQuestions = cat.questions.filter(
        (q) =>
          q.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
          q.answer.toLowerCase().includes(searchQuery.toLowerCase())
      );
      return {
        ...cat,
        questions: filteredQuestions,
      };
    })
    .filter((cat) => cat.questions.length > 0);

  return (
    <div className="min-h-screen pb-24">
      <SEO
        title="Frequently Asked Questions & Spa Etiquette"
        description="Find answers about appointments, cancellations, arrival times, Balinese massage etiquette, and bespoke ingredients at RE Massage Studio Seminyak."
        schemaType="FAQPage"
        schemaData={faqSchemaData}
      />

      {/* Reusable Taller Page Hero Header (420px height with ambient zoom) */}
      <PageHeroHeader
        title={t('faq.title')}
        subtitle={t('faq.subtitle')}
        kicker={language === 'id' ? 'BANTUAN & PANDUAN · SEMINYAK' : 'HELP & GUIDANCE · SEMINYAK'}
        image="https://res.cloudinary.com/dnnrll6sl/image/upload/v1672125532/Re%20Day%20Spa%20Website/inner-hero_mqo59j.jpg"
      />

      <div className="max-w-5xl mx-auto px-6 md:px-12">
        {/* Search Bar */}
        <div className="relative max-w-xl mx-auto mb-14">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={
              language === 'id'
                ? 'Cari pertanyaan atau kata kunci...'
                : 'Search questions, cancellation, arrival time, oils...'
            }
            className="w-full pl-11 pr-4 py-3 rounded-full bg-white border border-[#DDD6C8] text-sm text-[#1F332C] placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-[#5E8577] shadow-sm transition-all"
          />
          <span className="absolute left-4 top-3.5 text-stone-400 text-sm">🔍</span>
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-4 top-3.5 text-stone-400 hover:text-stone-600 text-xs font-bold"
            >
              ✕
            </button>
          )}
        </div>

        {/* Categories & Accordions */}
        <div className="space-y-12">
          {filteredCategories.map((category) => (
            <div key={category.id} className="space-y-4">
              {/* Category Header */}
              <div className="border-b border-[#DDD6C8] pb-3 flex items-center gap-3">
                <span className="font-serif text-xl font-bold text-[#D66843]">
                  {category.number}
                </span>
                <h2 className="text-xs uppercase tracking-widest font-bold text-[#1F332C]">
                  {category.title}
                </h2>
              </div>

              {/* Questions List */}
              <div className="space-y-3">
                {category.questions.map((faq) => {
                  const isOpen = Boolean(openItems[faq.id]);
                  return (
                    <div
                      key={faq.id}
                      className="bg-white rounded-2xl border border-[#E5DFD3] overflow-hidden shadow-xs transition-colors hover:border-[#5E8577]/50"
                    >
                      <button
                        onClick={() => toggleItem(faq.id)}
                        className="w-full px-6 py-4.5 text-left flex items-center justify-between gap-4 cursor-pointer focus:outline-none"
                        aria-expanded={isOpen}
                      >
                        <span className="font-serif text-base sm:text-lg text-[#1F332C] font-medium leading-snug">
                          {faq.question}
                        </span>
                        <div
                          className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-semibold shrink-0 transition-transform duration-300 ${
                            isOpen
                              ? 'bg-[#5E8577] text-white rotate-180'
                              : 'bg-stone-100 text-[#1F332C]'
                          }`}
                        >
                          {isOpen ? '−' : '+'}
                        </div>
                      </button>

                      {isOpen && (
                        <div className="px-6 pb-5 pt-1 text-xs sm:text-sm text-stone-600 leading-relaxed border-t border-stone-100/80 animate-fadeIn">
                          <p className="whitespace-pre-line">{faq.answer}</p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}

          {filteredCategories.length === 0 && (
            <div className="text-center py-16 bg-white rounded-2xl border border-stone-200 p-8">
              <p className="text-stone-500 text-sm mb-4">
                {language === 'id'
                  ? 'Tidak ada pertanyaan yang cocok dengan pencarian Anda.'
                  : 'No questions matched your search query.'}
              </p>
              <button
                onClick={() => setSearchQuery('')}
                className="px-6 py-2 bg-[#3C5A4F] text-white rounded-full text-xs"
              >
                Clear Search
              </button>
            </div>
          )}
        </div>

        {/* WhatsApp Assistance Banner */}
        <div className="mt-16 bg-[#5E8577] text-white rounded-3xl p-8 sm:p-10 shadow-lg flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-left">
            <h3 className="font-serif text-2xl md:text-3xl text-white">
              {language === 'id'
                ? 'Masih memiliki pertanyaan khusus?'
                : 'Still have a specific question?'}
            </h3>
            <p className="text-white/85 text-xs sm:text-sm max-w-xl leading-relaxed">
              {language === 'id'
                ? 'Tim resepsionis kami siap membantu Anda setiap hari pukul 10:00 - 22:00 WITA melalui WhatsApp untuk konsultasi perawatan atau permintaan grup.'
                : 'Our Seminyak reception team is available daily 10:00 AM – 10:00 PM via WhatsApp to assist with private group bookings, allergies, or custom requests.'}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 shrink-0">
            <a
              href="https://wa.me/6282266698020?text=Hello%20RE%20Massage%20Studio%20reception%2C%20I%20have%20a%20question%20regarding%20treatments."
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 rounded-full bg-white text-[#3C5A4F] text-xs font-semibold tracking-wider uppercase hover:bg-stone-100 transition-all shadow-md text-center"
            >
              Chat on WhatsApp →
            </a>
            <button
              onClick={() => onNavigate('book')}
              className="px-6 py-3 rounded-full bg-[#3C5A4F] text-white border border-white/30 text-xs font-semibold tracking-wider uppercase hover:bg-[#2F483F] transition-all text-center"
            >
              Book Reservation
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
