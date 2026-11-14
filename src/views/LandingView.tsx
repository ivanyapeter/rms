import React from 'react';
import { FadeUpGrid } from '../components/motion/FadeUpGrid';
import { PanelWipes } from '../components/motion/PanelWipes';
import { ProjectWipe } from '../components/motion/ProjectWipe';
import { ScrollEntrance } from '../components/motion/ScrollEntrance';
import { ScrollTextReveal } from '../components/motion/ScrollTextReveal';
import { SEO } from '../components/SEO';
import { StudioInfoCard } from '../components/StudioInfoCard';
import { TreatmentCard } from '../components/TreatmentCard';
import { useLanguage } from '../context/LanguageContext';
import { isKidsTreatment } from '../hooks/useTreatments';
import { Treatment } from '../types';

interface LandingViewProps {
  treatments: Treatment[];
  onNavigate: (view: string, detailId?: string) => void;
  onBookTreatment: (treatmentId: string) => void;
}

export const LandingView: React.FC<LandingViewProps> = ({
  treatments,
  onNavigate,
  onBookTreatment,
}) => {
  const { language, t } = useLanguage();

  const favourites = treatments.filter((t) => t.isFavourite && !isKidsTreatment(t)).slice(0, 4);

  // Integrated About & Philosophy story for Cadence Scroll Text Reveal
  const storyParagraphs =
    language === 'id'
      ? [
          'Kami mendirikan RE Massage Studio karena kami percaya bahwa merawat diri bukanlah sekadar kemewahan sesaat, melainkan hak istimewa yang layak dinikmati setiap orang. Terletak di jantung Seminyak, suaka kami memadukan keanggunan Bali modern dengan perawatan tulus tanpa tergesa.',
          'Di sini, Anda disambut apa adanya — baik Anda memiliki waktu satu jam atau sepanjang sore. Terapis kami memadukan tradisi Bali dengan sentuhan yang dirasakan mendalam, menghadirkan setiap sesi bukan sekadar layanan, melainkan momen ketenangan yang seutuhnya milik Anda.',
          'Suasana damai yang dikelilingi material alami mencerminkan kehangatan dan esensi pulau Bali, menghadirkan oase tenteram untuk melepaskan penat dan kembali segar.',
        ]
      : [
          "We started RE Massage Studio simply because we believe caring for yourself shouldn't feel like an indulgence. It's something everyone deserves. Tucked into the heart of Seminyak, our sanctuary brings together modern Balinese elegance and care that takes its time.",
          "Here, you're welcome exactly as you are — whether you have an hour to spare, or an entire afternoon. Our therapists blend timeless Balinese tradition with treatments made to be truly felt, treating each session less like a service, and more like a moment that belongs to you.",
          'A peaceful ambiance surrounded by natural materials that evoke the essence of the island, creating an unhurried haven to relax, unwind, and deeply rejuvenate.',
        ];

  return (
    <div id="top" className="min-h-screen">
      <SEO
        title="RE Massage Studio — Luxury Balinese Massage & Sanctuary Seminyak"
        description="Experience authentic Balinese massage, Body Revive rituals, and reflexology in the heart of Seminyak Bali. Direct WhatsApp reservations."
      />

      {/* ================= 1. AMBIENT LUXURY HERO WITH STAGED GAZE PACING ================= */}
      {/* Features ambient slow-drift photography and staged entrance timings */}
      <section className="relative w-full h-screen min-h-screen flex flex-col justify-end pb-12 sm:pb-16 overflow-hidden select-none">
        {/* Full-Bleed Ambient Motion Photography with 6s Calm Respiration Cycle */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          <img
            src="https://res.cloudinary.com/dnnrll6sl/image/upload/v1703994196/main-hero_quxs5t.jpg"
            alt="RE Massage Studio Seminyak caring massage hands"
            className="w-full h-full object-cover animate-heroBreathing"
            referrerPolicy="no-referrer"
          />
          {/* Layered cinematic radial vignette for contrast and legibility */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/40" />
          <div className="absolute inset-0 bg-radial-[at_center] from-transparent via-black/10 to-black/60 pointer-events-none" />
        </div>

        {/* Staged Typography and Gaze Flow Controls */}
        <div className="relative z-10 max-w-5xl mx-auto px-6 sm:px-12 w-full flex flex-col items-center text-center space-y-6">
          {/* Stage 1 (150ms delay): Region Kicker */}
          <div
            className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-md px-4 py-1.5 rounded-full text-[11px] font-semibold tracking-widest uppercase text-white/95 border border-white/20 animate-fadeSlideUp"
            style={{ animationDelay: '150ms' }}
          >
            <span>✦</span>
            <span>{t('hero.badge')}</span>
            <span>✦</span>
          </div>

          {/* Stage 2 (350ms delay): Grand Headline */}
          <h1
            className="font-serif text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-normal leading-[1.12] tracking-tight text-white drop-shadow-md max-w-4xl animate-fadeSlideUp"
            style={{ animationDelay: '350ms' }}
          >
            {t('hero.headline')}
          </h1>

          {/* Stage 3 (550ms delay): Unhurried Value Narrative */}
          <p
            className="text-white/85 text-sm sm:text-lg max-w-2xl mx-auto font-light leading-relaxed animate-fadeSlideUp"
            style={{ animationDelay: '550ms' }}
          >
            {t('hero.subheadline')}
          </p>

          {/* Stage 4 (750ms delay): Scroll Down Pill Indicator directing visitor gaze directly to About story */}
          <div className="pt-4 animate-fadeSlideUp" style={{ animationDelay: '750ms' }}>
            <button
              onClick={() => {
                document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="group flex flex-col items-center gap-2 cursor-pointer transition-transform duration-300 hover:scale-105"
              aria-label="Scroll down to about story section"
            >
              <div className="w-10 h-16 rounded-full border-2 border-white/60 bg-black/20 backdrop-blur-md flex items-center justify-center group-hover:border-white transition-colors shadow-lg">
                <span className="text-white text-xl animate-bounce">↓</span>
              </div>
              <span className="text-[10px] uppercase tracking-[0.25em] text-white/80 font-light drop-shadow">
                {t('hero.scroll')}
              </span>
            </button>
          </div>
        </div>

        {/* Ambient 6s Relaxed Breathing Respiration Animation */}
        <style>{`
          @keyframes heroBreathing {
            0% {
              transform: scale(1.0) translate(0%, 0%);
            }
            45% {
              transform: scale(1.055) translate(-0.4%, -0.3%);
            }
            55% {
              transform: scale(1.055) translate(-0.4%, -0.3%);
            }
            100% {
              transform: scale(1.0) translate(0%, 0%);
            }
          }
          .animate-heroBreathing {
            animation: heroBreathing 6s ease-in-out infinite;
          }
          @keyframes fadeSlideUp {
            from {
              opacity: 0;
              transform: translateY(20px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
          .animate-fadeSlideUp {
            animation: fadeSlideUp 900ms cubic-bezier(0.16, 1, 0.3, 1) both;
          }
        `}</style>
      </section>

      {/* ================= 2. INTEGRATED ABOUT & PHILOSOPHY STORY (CADENCE SCROLL TEXT REVEAL) ================= */}
      {/* Positioned directly after Hero: unhurried story and philosophy lights up as visitor scrolls */}
      <section id="about" className="w-full bg-[#F8F6F0] pt-24 sm:pt-32 pb-16 sm:pb-20 px-6 sm:px-12 border-b border-[#E6DFD1]">
        <div className="max-w-4xl mx-auto text-center mb-6">
          <div className="inline-flex items-center gap-2 bg-[#3C5A4F]/10 px-4 py-1.5 rounded-full text-[11px] font-semibold tracking-widest uppercase text-[#3C5A4F]">
            <span>✦</span>
            <span>{language === 'id' ? 'Cerita & Filosofi Kami' : 'Our Story & Philosophy'}</span>
            <span>✦</span>
          </div>
        </div>
        <ScrollTextReveal paragraphs={storyParagraphs} />
      </section>

      {/* ================= 3. EDITORIAL WELCOME & NARRATIVE MOMENTS ================= */}
      {/* Fresh invitation headline, action buttons, and staggered photo narrative leading to Sanctuary */}
      <section id="welcome-transition" className="w-full py-24 sm:py-32 bg-[#F8F6F0] px-6 sm:px-12">
        <div className="max-w-7xl mx-auto">
          {/* Distinct Editorial Invitation Headline & Action Buttons */}
          <ScrollEntrance direction="up">
            <div className="max-w-4xl space-y-6 mb-20 sm:mb-28">
              <span className="text-xs uppercase tracking-[0.25em] text-[#5E8577] font-semibold block">
                {language === 'id' ? 'SELAMAT DATANG DI SUAKA KAMI' : 'AN INVITATION TO REST'}
              </span>

              <h2 className="font-serif text-3xl sm:text-5xl md:text-6xl text-[#1F332C] font-normal leading-[1.16] tracking-tight">
                {language === 'id'
                  ? 'Suaka Perawatan Tulus & Ketenangan Sejati di Seminyak'
                  : 'A Sanctuary of Thoughtful Care & Quiet Stillness'}
              </h2>

              <p className="text-stone-600 text-base sm:text-xl font-light leading-relaxed max-w-2xl">
                {language === 'id'
                  ? 'Sentuhan terapis berpengalaman dalam interpretasi modern tradisi kebugaran Bali, memberikan jeda ternyaman di tengah hari Anda.'
                  : 'Where timeless Balinese healing traditions meet quiet, unhurried modern tranquility. Settle in for a session designed entirely around you.'}
              </p>

              {/* Two Prominent Action Buttons */}
              <div className="flex flex-wrap items-center gap-4 pt-4">
                <button
                  onClick={() => onNavigate('book')}
                  className="px-8 py-4 rounded-full bg-[#3C5A4F] hover:bg-[#2F483F] text-white text-xs font-semibold tracking-widest uppercase transition-all duration-300 shadow-md hover:scale-102 cursor-pointer"
                >
                  {t('hero.cta.book')}
                </button>
                <button
                  onClick={() => onNavigate('treatments')}
                  className="px-8 py-4 rounded-full bg-transparent hover:bg-stone-200/60 text-[#1F332C] border border-[#1F332C]/40 text-xs font-semibold tracking-widest uppercase transition-all duration-300 cursor-pointer"
                >
                  {t('hero.cta.menu')}
                </button>
              </div>
            </div>
          </ScrollEntrance>

          {/* Staggered Narrative Moments with High-Resolution Photos & Generous Breathing Room */}
          <div className="space-y-24 sm:space-y-36">
            {/* Moment 1: Reception Smiling */}
            <ScrollEntrance direction="up">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center">
                <div className="lg:col-span-7 rounded-3xl overflow-hidden shadow-2xl h-[340px] sm:h-[480px] border border-stone-200/60">
                  <img
                    src="https://res.cloudinary.com/dnnrll6sl/image/upload/v1771991780/Re%20Day%20Spa%20Website/smiling_iwffp5.jpg"
                    alt="RE Massage Studio warm smiling hospitality"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="lg:col-span-5 space-y-4">
                  <span className="text-[11px] uppercase tracking-[0.25em] text-[#5E8577] font-semibold block">
                    01 · THE ENCOUNTER
                  </span>
                  <h3 className="font-serif text-2xl sm:text-4xl text-[#1F332C] font-normal leading-snug">
                    Solace Amidst the Chaos of Modern Life
                  </h3>
                  <p className="text-stone-600 font-light text-sm sm:text-base leading-relaxed">
                    {language === 'id'
                      ? 'Terletak di Seminyak, RE Massage Studio adalah sebuah suaka yang didesain untuk memberikan ketenangan di tengah hiruk-pikuk kehidupan modern.'
                      : 'Nestled in Seminyak, RE Massage Studio is a sanctuary designed to offer solace amidst the chaos of modern life.'}
                  </p>
                </div>
              </div>
            </ScrollEntrance>

            {/* Moment 2: Staff Prepare Lounge / Tea Delivery */}
            <ScrollEntrance direction="up">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center">
                <div className="lg:col-span-5 space-y-4 order-2 lg:order-1">
                  <span className="text-[11px] uppercase tracking-[0.25em] text-[#5E8577] font-semibold block">
                    02 · THE AMBIANCE
                  </span>
                  <h3 className="font-serif text-2xl sm:text-4xl text-[#1F332C] font-normal leading-snug">
                    Materials that Evoke the Region
                  </h3>
                  <p className="text-stone-600 font-light text-sm sm:text-base leading-relaxed">
                    {language === 'id'
                      ? 'Suasana damai, dikelilingi oleh material alami yang membangkitkan esensi keindahan dan kehangatan pulau Bali.'
                      : 'A peaceful ambiance, surrounded by materials that evoke the essence of the region.'}
                  </p>
                </div>
                <div className="lg:col-span-7 rounded-3xl overflow-hidden shadow-2xl h-[340px] sm:h-[480px] border border-stone-200/60 order-1 lg:order-2">
                  <img
                    src="https://res.cloudinary.com/dnnrll6sl/image/upload/v1771991780/Re%20Day%20Spa%20Website/woman-delivering-tea_vhlgzr.jpg"
                    alt="Staff delivering welcoming herbal tea in serene lounge"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
            </ScrollEntrance>

            {/* Moment 3: Caring Hands Massage Pressure */}
            <ScrollEntrance direction="up">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center">
                <div className="lg:col-span-7 rounded-3xl overflow-hidden shadow-2xl h-[340px] sm:h-[480px] border border-stone-200/60">
                  <img
                    src="https://res.cloudinary.com/dnnrll6sl/image/upload/v1771991780/Re%20Day%20Spa%20Website/back-massage_zaazym.jpg"
                    alt="Therapist applying caring back massage pressure"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="lg:col-span-5 space-y-4">
                  <span className="text-[11px] uppercase tracking-[0.25em] text-[#5E8577] font-semibold block">
                    03 · THE TOUCH
                  </span>
                  <h3 className="font-serif text-2xl sm:text-4xl text-[#1F332C] font-normal leading-snug">
                    A Moment to Truly Unwind
                  </h3>
                  <p className="text-stone-600 font-light text-sm sm:text-base leading-relaxed">
                    {language === 'id'
                      ? 'Sebuah momen untuk merasakan atmosfer spa yang damai dan tenteram, membantu Anda melepaskan lelah, menenangkan pikiran, dan kembali segar.'
                      : 'For a moment to feel the peaceful and tranquil ambience of our spa that will help you to relax, unwind and rejuvenate.'}
                  </p>
                </div>
              </div>
            </ScrollEntrance>
          </div>
        </div>
      </section>

      {/* ================= 4. SANCTUARY ATMOSPHERE (CADENCE PANEL WIPES) ================= */}
      {/* 100vh pinned stage, (N-1)*180vh scroll length, central 3:4 portrait photo, 2-part split titles */}
      <section id="sanctuary" className="w-full relative">
        <PanelWipes />
      </section>

      {/* ================= 5. OUR SIGNATURE FAVOURITES (THE ONLY CARD ELEMENT ON LANDING) ================= */}
      {/* Cards are strictly reserved for Treatment & Blog items */}
      <section className="w-full py-28 sm:py-36 bg-[#3C5A4F] text-white px-6 sm:px-12">
        <div className="max-w-7xl mx-auto">
          <ScrollEntrance direction="up">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 pb-8 border-b border-white/20">
              <div>
                <div className="flex items-baseline gap-3">
                  <h3 className="font-serif text-3xl sm:text-5xl md:text-6xl text-white">
                    {t('signature.kicker')}
                  </h3>
                  <span className="font-script text-2xl sm:text-4xl text-[#FFD1BA]">
                    {t('signature.script')}
                  </span>
                </div>
                <p className="text-white/80 text-xs sm:text-sm max-w-xl mt-3 leading-relaxed font-light">
                  {t('signature.explore')}
                </p>
              </div>

              <button
                onClick={() => onNavigate('treatments')}
                className="px-8 py-3 rounded-full bg-white text-[#3C5A4F] text-xs font-semibold tracking-wider uppercase hover:bg-[#F8F6F0] transition-all shadow-md self-start md:self-auto cursor-pointer hover:scale-105"
              >
                {t('signature.seeMenu')}
              </button>
            </div>
          </ScrollEntrance>

          {/* Fade-Up Grid of Signature Treatment Cards */}
          <FadeUpGrid columns={4} className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
            {favourites.map((item) => (
              <TreatmentCard
                key={item.id}
                treatment={item}
                onSelect={(slug) => onNavigate('treatment-detail', slug)}
                onBook={onBookTreatment}
              />
            ))}
          </FadeUpGrid>
        </div>
      </section>

      {/* ================= 6. TESTIMONIALS (FULL-WIDTH CADENCE PROJECT WIPE) ================= */}
      {/* Unboxed, edge-to-edge full width with sweeping expand/retract card transitions */}
      <section id="testimonials" className="w-full">
        <ProjectWipe onCtaClick={() => onNavigate('book')} />
      </section>

      {/* ================= 7. FULL-WIDTH LOCATION & MAP SECTION (UNBOXED, EDGE-TO-EDGE) ================= */}
      {/* Spans 100% browser width with grayscale map image, floating contact box, and radar pin marker */}
      <section id="location" className="relative w-full min-h-[640px] flex items-center overflow-hidden border-t border-[#DDD6C8] select-none">
        {/* Full-Bleed Grayscale Map Background (Edge-to-Edge) */}
        <div className="absolute inset-0 z-0">
          <img
            src="/assets/aistudio/image_6c66d259.png"
            alt="Full width map of Seminyak Jalan Petitenget location of RE Massage Studio"
            className="w-full h-full object-cover filter grayscale contrast-115 brightness-95"
          />
          <div className="absolute inset-0 bg-stone-900/10 pointer-events-none" />

          {/* Animated Pulsing Location Marker on RE Massage Studio on Jalan Petitenget */}
          <div
            className="absolute z-10 flex flex-col items-center pointer-events-none"
            style={{
              top: '38%',
              left: '75%',
              transform: 'translate(-50%, -50%)',
            }}
          >
            <span className="relative flex h-7 w-7">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#D66843] opacity-75" />
              <span className="relative inline-flex rounded-full h-7 w-7 bg-[#D66843] border-2 border-white shadow-xl" />
            </span>
            <div className="mt-1 px-3 py-1 bg-stone-900/90 text-white rounded-md text-[10px] font-bold tracking-wider uppercase backdrop-blur-md shadow-lg whitespace-nowrap border border-white/20">
              RE Massage Studio
            </div>
          </div>
        </div>

        {/* Foreground Content: Title and Floating Glassmorphic Information Card */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-12 py-20 flex flex-col justify-between pointer-events-none">
          {/* Section Kicker */}
          <div className="mb-8 pointer-events-auto">
            <div className="inline-flex items-baseline gap-3 bg-white/80 backdrop-blur-md px-6 py-2.5 rounded-full border border-stone-200/80 shadow-sm">
              <h2 className="font-serif text-2xl sm:text-3xl text-[#1F332C]">
                {t('location.kicker')}
              </h2>
              <span className="font-script text-xl sm:text-2xl text-[#D66843]">
                {t('location.script')}
              </span>
            </div>
          </div>

          {/* Floating Information Card */}
          <div className="pointer-events-auto">
            <StudioInfoCard />
          </div>
        </div>
      </section>
    </div>
  );
};
