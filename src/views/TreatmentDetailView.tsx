import React from 'react';
import { ArrowLeft, ChevronRight } from 'lucide-react';
import { SEO } from '../components/SEO';
import { useLanguage } from '../context/LanguageContext';
import { Treatment } from '../types';
import { getTreatmentFaqs } from '../utils/contentLoader';

interface TreatmentDetailViewProps {
  slug: string;
  treatments: Treatment[];
  onNavigate: (view: string, detailId?: string) => void;
  onBookTreatment: (treatmentId: string) => void;
}

export const TreatmentDetailView: React.FC<TreatmentDetailViewProps> = ({
  slug,
  treatments,
  onNavigate,
  onBookTreatment,
}) => {
  const { language } = useLanguage();

  const treatment =
    treatments.find((item) => item.slug === slug || item.id === slug) || treatments[0];

  const treatmentFaqs = React.useMemo(() => getTreatmentFaqs(language), [language]);
  const [openFaqIds, setOpenFaqIds] = React.useState<Record<string, boolean>>({});

  // Open the first question of Section 01 by default
  React.useEffect(() => {
    if (treatmentFaqs.length > 0 && treatmentFaqs[0].questions.length > 0) {
      setOpenFaqIds((prev) => {
        if (Object.keys(prev).length === 0) {
          return { [treatmentFaqs[0].questions[0].id]: true };
        }
        return prev;
      });
    }
  }, [treatmentFaqs]);

  const toggleFaq = (faqId: string) => {
    setOpenFaqIds((prev) => ({
      ...prev,
      [faqId]: !prev[faqId],
    }));
  };


  if (!treatment) {
    return (
      <div className="min-h-screen pt-32 pb-20 text-center px-4">
        <h2 className="font-serif text-3xl text-[#1F332C]">
          {language === 'id' ? 'Perawatan tidak ditemukan' : 'Treatment not found'}
        </h2>
        <button
          onClick={() => onNavigate('treatments')}
          className="mt-6 px-6 py-2.5 bg-[#3C5A4F] text-white rounded-full text-xs font-semibold uppercase tracking-wider cursor-pointer"
        >
          {language === 'id' ? 'Kembali ke Menu Perawatan' : 'Back to Treatment Menu'}
        </button>
      </div>
    );
  }

  // Find related treatments: 3-column curated list
  const relatedList = treatments
    .filter(
      (item) =>
        item.id !== treatment.id &&
        (treatment.relatedTreatments?.some(
          (rt) =>
            rt.toLowerCase() === item.title.toLowerCase() ||
            rt.toLowerCase() === item.id.toLowerCase() ||
            rt.toLowerCase() === item.slug.toLowerCase()
        ) ||
          item.category === treatment.category)
    )
    .slice(0, 3);

  // If less than 3, backfill from other categories
  if (relatedList.length < 3) {
    const backfill = treatments.filter(
      (item) => item.id !== treatment.id && !relatedList.some((r) => r.id === item.id)
    );
    while (relatedList.length < 3 && backfill.length > 0) {
      relatedList.push(backfill.shift()!);
    }
  }

  // Resolve add-on suggestions into clean editorial callouts (non-e-commerce)
  const addonSuggestions = React.useMemo(() => {
    const list: Array<{
      id: string;
      title: string;
      duration?: string;
      price?: string;
      category?: string;
      summary?: string;
    }> = [];

    // 1. Explicit additionalServices objects
    if (treatment.additionalServices && treatment.additionalServices.length > 0) {
      treatment.additionalServices.forEach((s) => {
        list.push({
          id: s.id,
          title: s.title,
          duration: s.duration,
          price: s.price,
        });
      });
    }

    // 2. String-based additionalTreatments matched against sanctuary catalog
    if (treatment.additionalTreatments && treatment.additionalTreatments.length > 0) {
      treatment.additionalTreatments.forEach((item) => {
        const match = treatments.find(
          (t) =>
            t.title.toLowerCase() === item.toLowerCase() ||
            t.id.toLowerCase() === item.toLowerCase() ||
            t.slug.toLowerCase() === item.toLowerCase()
        );
        if (match) {
          if (!list.some((existing) => existing.title.toLowerCase() === match.title.toLowerCase())) {
            list.push({
              id: match.id,
              title: match.title,
              duration: match.duration,
              price: match.price,
              category: match.category,
              summary: match.summary,
            });
          }
        } else {
          if (!list.some((existing) => existing.title.toLowerCase() === item.toLowerCase())) {
            list.push({
              id: item.toLowerCase().replace(/\s+/g, '-'),
              title: item,
            });
          }
        }
      });
    }

    return list;
  }, [treatment, treatments]);

  // Construct direct WhatsApp URL prefilled with treatment details
  const waText =
    language === 'id'
      ? `Halo RE Massage Studio Seminyak, saya ingin reservasi perawatan ${treatment.title} (${treatment.duration} · ${treatment.price}). Mohon info ketersediaan slot. Terima kasih.`
      : `Hello RE Massage Studio Seminyak, I would like to book ${treatment.title} (${treatment.duration} · ${treatment.price}). Please let me know available slots. Thank you.`;

  const waUrl = `https://wa.me/6282266698020?text=${encodeURIComponent(waText)}`;

  return (
    <div className="min-h-screen pb-24 bg-[#F8F6F0]">
      <SEO
        title={`${treatment.title} | RE Massage Studio Bali`}
        description={treatment.summary || treatment.description}
        image={treatment.image}
      />

      {/* Hero Section with Short Description Overlay */}
      <section className="relative min-h-[480px] lg:min-h-[540px] flex items-center justify-center overflow-hidden pt-20">
        <img
          src={treatment.image}
          alt={treatment.title}
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover scale-102 animate-heroBreathing"
        />
        {/* Measured cinematic contrast scrim */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/92 via-black/55 to-black/30" />

        <div className="relative z-10 max-w-4xl mx-auto px-6 text-white text-left w-full py-16">
          {/* Back Button */}
          <button
            onClick={() => onNavigate('treatments')}
            className="text-xs uppercase tracking-wider text-white/80 hover:text-white inline-flex items-center gap-2 mb-6 transition-colors cursor-pointer"
          >
            ← {language === 'id' ? 'Kembali ke Menu Perawatan' : 'Back to Treatment Menu'}
          </button>

          {/* Clean Unboxed Category Kicker */}
          <div className="text-xs uppercase tracking-[0.2em] font-semibold text-[#FFD1BA] mb-3">
            {treatment.category} {treatment.subCategory ? `· ${treatment.subCategory}` : ''}
          </div>

          {/* Title */}
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl text-white mb-4 tracking-tight">
            {treatment.title}
          </h1>

          {/* Unboxed Metadata Strip (Zero-Pill Discipline) */}
          <div className="flex flex-wrap items-center gap-3 text-sm text-white/90 mb-6 font-medium">
            <span>{treatment.duration}</span>
            <span aria-hidden="true" className="text-white/40">·</span>
            <span className="text-[#FFD1BA] font-bold">{treatment.price}</span>
            {treatment.pressure && (
              <>
                <span aria-hidden="true" className="text-white/40">·</span>
                <span className="text-emerald-300">
                  {language === 'id' ? 'Tekanan: ' : 'Pressure: '}{treatment.pressure}
                </span>
              </>
            )}
          </div>

          {/* Short Description (Strictly hero overview) */}
          <p className="text-white/90 text-base sm:text-lg max-w-2xl leading-relaxed mb-8 font-light">
            {treatment.summary}
          </p>

          {/* Key Feature Bullets if present */}
          {((treatment.features && treatment.features.length > 0) ||
            (treatment.bullets && treatment.bullets.length > 0)) && (
            <div className="space-y-2 mb-8 max-w-2xl">
              {(treatment.features || treatment.bullets || []).slice(0, 3).map((item, idx) => (
                <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-white/85">
                  <span className="text-[#FFD1BA] text-sm mt-0.5">✦</span>
                  <span>{item}</span>
                </div>
              ))}
            </div>
          )}

          {/* Primary Action Buttons */}
          <div className="flex flex-wrap items-center gap-4">
            <button
              onClick={() => onBookTreatment(treatment.id)}
              className="px-8 py-3.5 rounded-full bg-[#3C5A4F] hover:bg-[#2F483F] text-white text-xs font-semibold tracking-widest uppercase transition-all shadow-lg hover:scale-102 cursor-pointer"
            >
              {language === 'id' ? 'Reservasi Perawatan Ini' : 'Reserve Treatment'}
            </button>
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3.5 rounded-full bg-white/15 hover:bg-white/25 text-white text-xs font-medium tracking-wider uppercase backdrop-blur-md border border-white/20 transition-colors"
            >
              {language === 'id' ? 'Tanya via WhatsApp' : 'Inquire on WhatsApp'}
            </a>
          </div>
        </div>
      </section>

      {/* Main Sanctuary Editorial Body */}
      <div className="max-w-6xl mx-auto px-6 md:px-12 pt-8 pb-16 space-y-12">
        {/* Navigation Breadcrumb inside Grid Container System */}
        <nav
          aria-label={language === 'id' ? 'Navigasi peramban perawatan' : 'Treatment Breadcrumb'}
          className="border-b border-[#E9E3D6] pb-5"
        >
          <div className="flex flex-wrap items-center justify-between gap-y-2.5 gap-x-4 text-xs font-sans">
            {/* Quick return button */}
            <button
              onClick={() => onNavigate('treatments')}
              className="group inline-flex items-center gap-1.5 font-medium text-[#2C4A3E] hover:text-[#182B24] transition-colors cursor-pointer py-0.5"
              title={language === 'id' ? 'Kembali ke seluruh menu perawatan' : 'Back to treatment menu'}
            >
              <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-1" />
              <span>{language === 'id' ? 'Kembali ke Menu Perawatan' : 'Back to Treatments'}</span>
            </button>

            {/* Breadcrumb path */}
            <ol className="flex items-center gap-2 flex-wrap text-stone-500">
              <li>
                <button
                  onClick={() => onNavigate('home')}
                  className="hover:text-[#1F332C] transition-colors cursor-pointer"
                >
                  {language === 'id' ? 'Beranda' : 'Home'}
                </button>
              </li>
              <li aria-hidden="true" className="inline-flex items-center text-stone-300">
                <ChevronRight className="w-3 h-3 text-stone-400" />
              </li>
              <li>
                <button
                  onClick={() => onNavigate('treatments')}
                  className="hover:text-[#1F332C] transition-colors cursor-pointer"
                >
                  {language === 'id' ? 'Menu Perawatan' : 'Treatments'}
                </button>
              </li>
              {treatment.category && (
                <>
                  <li aria-hidden="true" className="text-stone-300 hidden sm:inline-flex items-center">
                    <ChevronRight className="w-3 h-3 text-stone-400" />
                  </li>
                  <li className="hidden sm:inline text-stone-500 max-w-[150px] truncate">
                    {treatment.category}
                  </li>
                </>
              )}
              <li aria-hidden="true" className="inline-flex items-center text-stone-300">
                <ChevronRight className="w-3 h-3 text-stone-400" />
              </li>
              <li className="font-semibold text-[#1F332C] max-w-[200px] sm:max-w-xs md:max-w-md truncate" aria-current="page">
                {treatment.title}
              </li>
            </ol>
          </div>
        </nav>

        {/* Primary Content & Supplementary Add-ons: 2-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Main Column (~70% width) */}
          <div className={`${addonSuggestions.length > 0 ? 'lg:col-span-8' : 'lg:col-span-12'} space-y-12`}>
            {/* Long Narrative Description */}
            <section className="space-y-4">
              <span className="text-xs uppercase tracking-widest text-[#5E8577] font-bold block">
                {language === 'id' ? 'CERITA PERAWATAN' : 'THE SANCTUARY EXPERIENCE'}
              </span>
              <h2 className="font-serif text-3xl text-[#1F332C]">
                {language === 'id' ? 'Tentang Perawatan' : 'About the Treatment'}
              </h2>
              <p className="text-stone-700 text-base sm:text-lg leading-relaxed font-normal">
                {treatment.description || treatment.summary}
              </p>
            </section>

            {/* Package Ritual Sequence & Multi-Step Breakdown */}
            {treatment.steps && treatment.steps.length > 0 && (
              <section className="space-y-6">
                <div className="border-b border-[#EAE5DB] pb-3">
                  <span className="text-xs uppercase tracking-widest text-[#5E8577] font-bold block mb-1">
                    {language === 'id' ? 'RITUAL BERTARAF KERAJAAN' : 'SANCTUARY RITUAL SEQUENCE'}
                  </span>
                  <h3 className="font-serif text-2xl sm:text-3xl text-[#1F332C]">
                    {language === 'id' ? 'Tahapan & Urutan Perawatan' : 'Step-by-Step Treatment Sequence'}
                  </h3>
                </div>

                <div className="space-y-3">
                  {treatment.steps.map((step, idx) => (
                    <div
                      key={idx}
                      className="p-4 sm:p-5 rounded-2xl bg-white border border-[#DDD6C8] shadow-xs flex items-start gap-4"
                    >
                      <span className="w-8 h-8 rounded-full bg-[#3C5A4F]/10 text-[#3C5A4F] font-serif font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <div className="flex-1 text-sm sm:text-base text-stone-800 leading-relaxed font-medium">
                        {step}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Package Options Callout (Massage & Scrub choices) */}
                {((treatment.massageOptions && treatment.massageOptions.length > 0) ||
                  (treatment.scrubOptions && treatment.scrubOptions.length > 0)) && (
                  <div className="p-6 rounded-2xl bg-[#F3EFE6] border border-[#DDD6C8] space-y-4">
                    <div className="flex items-center gap-2">
                      <span className="text-[#3C5A4F] text-base">✦</span>
                      <h4 className="font-serif text-lg font-semibold text-[#1F332C]">
                        {language === 'id'
                          ? 'Pilihan Disesuaikan Saat Konsultasi Kedatangan'
                          : 'Customized During Your In-Person Consultation'}
                      </h4>
                    </div>
                    <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                      {language === 'id'
                        ? 'Terapis kami akan mendampingi Anda untuk menguji aroma minyak esensial dan tekstur scrub saat kedatangan sebelum ritual dimulai.'
                        : 'Our therapists will present scent samples of warm botanical oils and exfoliating scrubs upon arrival so you can choose your favorite.'}
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                      {treatment.massageOptions && treatment.massageOptions.length > 0 && (
                        <div className="space-y-2 bg-white/70 p-4 rounded-xl border border-stone-200">
                          <span className="text-[11px] uppercase tracking-wider font-bold text-[#3C5A4F] block">
                            {language === 'id' ? 'Pilihan Gaya Pijat:' : 'Massage Style Options:'}
                          </span>
                          <ul className="space-y-1.5 text-xs sm:text-sm text-stone-700">
                            {treatment.massageOptions.map((opt, i) => (
                              <li key={i} className="flex items-center gap-2">
                                <span className="text-stone-400">·</span>
                                <span>{opt}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {treatment.scrubOptions && treatment.scrubOptions.length > 0 && (
                        <div className="space-y-2 bg-white/70 p-4 rounded-xl border border-stone-200">
                          <span className="text-[11px] uppercase tracking-wider font-bold text-[#3C5A4F] block">
                            {language === 'id' ? 'Pilihan Scrub Tubuh:' : 'Body Scrub Varieties:'}
                          </span>
                          <ul className="space-y-1.5 text-xs sm:text-sm text-stone-700">
                            {treatment.scrubOptions.map((scrub, i) => (
                              <li key={i} className="flex items-center gap-2">
                                <span className="text-stone-400">·</span>
                                <span>{scrub}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </section>
            )}

            {/* Important Notes & Precautions (Unique per treatment) - In Main Column */}
            {treatment.precautions && treatment.precautions.length > 0 && (
              <section className="space-y-4">
                <div className="border-b border-[#EAE5DB] pb-3 flex items-center justify-between">
                  <div>
                    <span className="text-xs uppercase tracking-widest text-[#5E8577] font-bold block mb-1">
                      {language === 'id' ? 'PANDUAN KENYAMANAN' : 'GUEST GUIDELINES'}
                    </span>
                    <h3 className="font-serif text-2xl sm:text-3xl text-[#1F332C]">
                      {language === 'id' ? 'Catatan Penting & Perhatian' : 'Important Notes & Precautions'}
                    </h3>
                  </div>
                  <span className="text-[11px] text-stone-400 uppercase tracking-wider hidden sm:block">
                    {language === 'id' ? 'Panduan Keamanan' : 'Safety & Etiquette'}
                  </span>
                </div>

                <div className="p-6 sm:p-7 rounded-2xl bg-white border border-[#DDD6C8] space-y-3.5">
                  {treatment.precautions.map((note, idx) => (
                    <div key={idx} className="flex items-start gap-3 text-xs sm:text-sm text-stone-700 leading-relaxed">
                      <span className="text-[#3C5A4F] font-bold text-sm mt-0.5">✓</span>
                      <span>{note}</span>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>

          {/* Supplementary Sidebar: Recommended Add-on Suggestions (~30% width) */}
          {addonSuggestions.length > 0 && (
            <aside className="lg:col-span-4 space-y-4">
              <div className="bg-white/90 p-5 sm:p-6 rounded-2xl border border-[#DDD6C8] shadow-xs space-y-4">
                <div className="border-b border-[#EAE5DB] pb-3">
                  <span className="text-[10px] uppercase tracking-widest text-[#5E8577] font-bold block mb-1">
                    {language === 'id' ? 'TAMBAHAN PERAWATAN' : 'HARMONIOUS ENHANCEMENTS'}
                  </span>
                  <h3 className="font-serif text-lg sm:text-xl text-[#1F332C]">
                    {language === 'id' ? 'Saran Tambahan' : 'Recommended Add-ons'}
                  </h3>
                  <p className="text-[11px] text-stone-500 mt-1 leading-relaxed">
                    {language === 'id'
                      ? 'Pilihan pelengkap opsional untuk melengkapi ritual relaksasi Anda.'
                      : 'Optional harmonious pairings to complement your session.'}
                  </p>
                </div>

                {/* Minimal compact list with small duration and price badges */}
                <div className="divide-y divide-[#F0EBE1]">
                  {addonSuggestions.map((addon) => (
                    <div key={addon.id} className="py-3 first:pt-0 last:pb-0 space-y-1.5">
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-center gap-1.5 min-w-0">
                          <span className="text-[9px] text-[#3C5A4F] shrink-0">✦</span>
                          <h4 className="font-serif text-xs sm:text-sm font-semibold text-[#1F332C] truncate">
                            {addon.title}
                          </h4>
                        </div>
                        {addon.price && (
                          <span className="text-[10px] font-semibold text-[#3C5A4F] shrink-0 bg-[#F3EFE6] px-2 py-0.5 rounded-md border border-[#E5DFD3]">
                            {addon.price}
                          </span>
                        )}
                      </div>

                      <div className="flex items-center justify-between text-[10px] text-stone-500 pl-3.5">
                        {addon.category && (
                          <span className="uppercase tracking-wider text-stone-400">
                            {addon.category}
                          </span>
                        )}
                        {addon.duration && (
                          <span className="font-medium text-stone-600">
                            {addon.duration}
                          </span>
                        )}
                      </div>

                      {addon.summary && (
                        <p className="text-[11px] text-stone-500 pl-3.5 leading-relaxed font-light line-clamp-2">
                          {addon.summary}
                        </p>
                      )}
                    </div>
                  ))}
                </div>

                <div className="pt-3 border-t border-[#F0EBE1] text-[11px] text-stone-500 space-y-2.5">
                  <p className="leading-relaxed text-[10px] sm:text-[11px]">
                    {language === 'id'
                      ? 'Dapat dicantumkan pada catatan reservasi atau dikonfirmasi langsung dengan terapis.'
                      : 'You may request any add-on in your booking notes or directly with your therapist upon arrival.'}
                  </p>
                  <button
                    onClick={() => onBookTreatment(treatment.id)}
                    className="w-full text-center py-2 px-3 rounded-lg bg-[#F8F6F0] hover:bg-[#F0EBE1] text-[#3C5A4F] font-semibold text-xs transition-colors cursor-pointer border border-[#DDD6C8]"
                  >
                    {language === 'id' ? 'Lanjut ke Reservasi →' : 'Proceed to Booking →'}
                  </button>
                </div>
              </div>
            </aside>
          )}
        </div>

        {/* Separator & Full-Width Universal Template Sections */}
        <div className="border-t border-[#DDD6C8]/80 pt-14 space-y-14">
          {/* Treatment Preparation & Aftercare FAQs */}
          {treatmentFaqs.length > 0 && (
            <section className="space-y-8">
              <div className="space-y-2">
                <span className="text-xs uppercase tracking-widest text-[#5E8577] font-bold block">
                  {language === 'id' ? 'PANDUAN PERSIAPAN & PERAWATAN' : 'PREPARATION & AFTERCARE'}
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl text-[#1F332C]">
                  {language === 'id' ? 'Pertanyaan yang Sering Diajukan' : 'Frequently Asked Questions'}
                </h3>
                <p className="text-xs sm:text-sm text-stone-600 max-w-2xl leading-relaxed">
                  {language === 'id'
                    ? 'Panduan praktis sebelum tiba di studio dan tips perawatan lanjutan untuk memaksimalkan manfaat relaksasi dan kebugaran tubuh Anda.'
                    : 'Helpful guidance on preparing for your appointment and post-treatment aftercare to prolong the therapeutic benefits of your sanctuary ritual.'}
                </p>
              </div>

              <div className="space-y-10">
                {treatmentFaqs.map((category) => (
                  <div key={category.id} className="space-y-4">
                    {/* Category Header (exact FAQView match) */}
                    <div className="border-b border-[#DDD6C8] pb-3 flex items-center gap-3">
                      <span className="font-serif text-xl font-bold text-[#D66843]">
                        {category.number}
                      </span>
                      <h4 className="text-xs uppercase tracking-widest font-bold text-[#1F332C]">
                        {category.title}
                      </h4>
                    </div>

                    {/* Questions List (exact FAQView match) */}
                    <div className="space-y-3">
                      {category.questions.map((faq) => {
                        const isOpen = Boolean(openFaqIds[faq.id]);
                        return (
                          <div
                            key={faq.id}
                            className="bg-white rounded-2xl border border-[#E5DFD3] overflow-hidden shadow-xs transition-colors hover:border-[#5E8577]/50"
                          >
                            <button
                              type="button"
                              onClick={() => toggleFaq(faq.id)}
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
              </div>
            </section>
          )}

          {/* Sanctuary Reservation Invitation Banner (Non-E-Commerce) */}
          <section className="bg-white rounded-3xl p-8 sm:p-10 border border-[#DDD6C8] shadow-sm text-center space-y-6">
            <div className="max-w-xl mx-auto space-y-3">
              <span className="text-xs uppercase tracking-widest text-[#5E8577] font-bold block">
                {language === 'id' ? 'RESERVASI PERAWATAN' : 'EXPERIENCE THE SANCTUARY'}
              </span>
              <h3 className="font-serif text-3xl sm:text-4xl text-[#1F332C]">
                {language === 'id' ? `Siap Merasakan ${treatment.title}?` : `Ready to Experience ${treatment.title}?`}
              </h3>
              <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                {language === 'id'
                  ? `Perawatan ${treatment.duration} dengan tarif ${treatment.price}. Pilih tanggal dan preferensi Anda langsung di halaman reservasi kami.`
                  : `${treatment.duration} of personalized care at ${treatment.price}. Select your schedule and preferences directly on our dedicated reservation page.`}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
              <button
                onClick={() => onBookTreatment(treatment.id)}
                className="w-full sm:w-auto px-8 py-4 rounded-full bg-[#3C5A4F] hover:bg-[#2F483F] text-white text-xs font-semibold tracking-widest uppercase transition-all shadow-md hover:scale-102 cursor-pointer"
              >
                {language === 'id' ? 'Buka Halaman Reservasi →' : 'Go to Reservation Page →'}
              </button>
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-6 py-3.5 rounded-full border border-[#3C5A4F] text-[#3C5A4F] hover:bg-[#3C5A4F] hover:text-white text-xs font-semibold tracking-wider uppercase transition-colors text-center"
              >
                {language === 'id' ? 'Chat WhatsApp Kami' : 'Chat via WhatsApp'}
              </a>
            </div>

            <div className="pt-4 border-t border-stone-100 flex flex-wrap items-center justify-center gap-6 text-[11px] text-stone-500">
              <span className="flex items-center gap-1.5">
                <span className="text-emerald-600 font-bold">✓</span>
                {language === 'id' ? 'Tanpa deposit awal (bayar di tempat)' : 'No prepayment deposit required'}
              </span>
              <span className="flex items-center gap-1.5">
                <span className="text-emerald-600 font-bold">✓</span>
                {language === 'id' ? 'Gratis pembatalan hingga 2 jam' : 'Free cancellation up to 2 hours prior'}
              </span>
              <span className="flex items-center gap-1.5">
                <span className="text-emerald-600 font-bold">✓</span>
                {language === 'id' ? 'Termasuk welcome drink & aromaterapi' : 'Welcome herbal drink included'}
              </span>
            </div>
          </section>
        </div>
      </div>

      {/* Bottom Section: Related Treatments (3-Column Editorial Grid) */}
      <section className="border-t border-[#DDD6C8] bg-white py-16">
        <div className="max-w-6xl mx-auto px-6 md:px-12">
          <div className="text-center max-w-xl mx-auto mb-12 space-y-2">
            <span className="text-xs uppercase tracking-widest text-[#5E8577] font-bold block">
              {language === 'id' ? 'PILIHAN PERAWATAN LAINNYA' : 'EXPLORE THE SANCTUARY'}
            </span>
            <h3 className="font-serif text-3xl text-[#1F332C]">
              {language === 'id' ? 'Perawatan Terkait' : 'Related Rituals & Treatments'}
            </h3>
            <p className="text-xs text-stone-600">
              {language === 'id'
                ? 'Pengalaman relaksasi terpilih yang melengkapi perawatan Anda hari ini.'
                : 'Curated experiences from our sanctuary menu you might also enjoy.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {relatedList.map((rel) => (
              <div
                key={rel.id}
                onClick={() => {
                  onNavigate('treatment-detail', rel.slug);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="group bg-[#F8F6F0] rounded-2xl overflow-hidden border border-[#DDD6C8] hover:border-[#3C5A4F] transition-all cursor-pointer flex flex-col shadow-xs hover:shadow-md"
              >
                <div className="aspect-[16/10] overflow-hidden relative">
                  <img
                    src={rel.image}
                    alt={rel.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <span className="absolute bottom-3 left-3 text-[10px] uppercase tracking-wider font-semibold text-white/90">
                    {rel.category}
                  </span>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <h4 className="font-serif text-xl text-[#1F332C] group-hover:text-[#3C5A4F] transition-colors mb-2">
                      {rel.title}
                    </h4>
                    <p className="text-xs text-stone-600 line-clamp-2 leading-relaxed">
                      {rel.summary || rel.description}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#EAE5DB] flex items-center justify-between text-xs">
                    <span className="text-stone-500 font-medium">{rel.duration}</span>
                    <span className="font-bold text-[#1F332C]">{rel.price}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
