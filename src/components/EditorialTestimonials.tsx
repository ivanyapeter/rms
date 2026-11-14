import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { ScrollEntrance } from './motion/ScrollEntrance';

export interface TestimonialItem {
  id: string;
  quote: string;
  quoteId?: string;
  guestName: string;
  origin: string;
  treatmentBooked: string;
  treatmentBookedId?: string;
  duration: string;
  rating: number;
  source: string;
  photo?: string;
}

interface EditorialTestimonialsProps {
  onBookClick?: () => void;
  className?: string;
}

export const EditorialTestimonials: React.FC<EditorialTestimonialsProps> = ({
  onBookClick,
  className = '',
}) => {
  const { language, t } = useLanguage();
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials: TestimonialItem[] = [
    {
      id: 'review-1',
      quote:
        'I made a booking for five people on WhatsApp for a bachelorette party and the response from the team was immediate and organised. We booked a Balinese massage with a foot spa and added nail colour. Everything was relaxing and met our requests. The foot spa was amazing and I was so relaxed I slept through pouring rain! The place was very clean and the staff were accommodating and kind. The welcoming drink was also a refreshing touch. I would highly recommend, thank you!',
      quoteId:
        'Saya memesan untuk lima orang via WhatsApp untuk pesta bachelorette dan respons tim sangat cepat dan terorganisir. Kami memesan pijat Bali dengan spa kaki dan kutek kuku. Semuanya sangat menenangkan dan sesuai keinginan kami. Suasana spa kaki luar biasa dan saya begitu rileks sampai tertidur lelap saat hujan deras di luar! Tempatnya sangat bersih dan stafnya ramah serta penuh perhatian. Minuman selamat datangnya juga sangat segar. Sangat direkomendasikan!',
      guestName: 'Miranda R.',
      origin: 'Melbourne, Australia',
      treatmentBooked: 'Traditional Balinese Massage & Foot Relaxer',
      treatmentBookedId: 'Pijat Tradisional Bali & Perawatan Kaki',
      duration: '90 Mins · Group of 5',
      rating: 5,
      source: 'Verified WhatsApp Reservation',
      photo: '/assets/aistudio/sandal-and-bowl-for-feet-wash_a7acf8fb.png',
    },
    {
      id: 'review-2',
      quote:
        'To be honest, best massage I ever had in my life! My masseuse is Yanti. I booked deep tissue massage. Yanti massage with good strength, BUT I won’t feel pain and uncomfortable at all. I won’t feel sleepy at all because I enjoy her skill and every muscle she press. HIGHLY RECOMMENDED for those who are looking for high quality massage in Bali. The environment is clean, staff are good and polite (good smiling as well 😊). I recommended my friends who are coming to Bali in following weeks. Thank you for making my Bali trip with a perfect ending. 🧡',
      quoteId:
        'Sejujurnya, ini pijatan terbaik yang pernah saya rasakan seumur hidup! Terapis saya adalah Ibu Yanti dengan pijatan deep tissue. Pijatannya sangat bertenaga, NAMUN tanpa rasa sakit atau tidak nyaman sama sekali. Sangat SAYA REKOMENDASIKAN untuk siapa pun yang mencari pijatan berkualitas tinggi di Bali. Tempatnya bersih, stafnya sangat sopan dan ramah tersenyum. Saya sudah merekomendasikan ke teman-teman saya!',
      guestName: 'Sun A.',
      origin: 'Seoul, South Korea',
      treatmentBooked: 'Deep Tissue Therapeutic Massage with Yanti',
      treatmentBookedId: 'Pijat Terapi Deep Tissue bersama Bu Yanti',
      duration: '90 Mins',
      rating: 5,
      source: 'Verified Google 5-Star Review',
      photo: '/assets/aistudio/massage-pressure_29b4f99f.png',
    },
    {
      id: 'review-3',
      quote:
        'An oasis of absolute calm right in the bustling heart of Petitenget. The private suite was scented with fresh frangipani and the warm coconut oil massage followed by the volcanic coffee scrub melted away all our travel fatigue. Seamless booking through WhatsApp on the morning of our arrival.',
      quoteId:
        'Sebuah oase ketenangan sejati tepat di tengah keramaian Petitenget. Ruang suite privat beraroma bunga kamboja segar dan pijatan minyak kelapa hangat dilanjutkan lulur kopi Bali seketika menghilangkan rasa lelah perjalanan kami. Proses reservasi via WhatsApp sangat cepat.',
      guestName: 'David & Claire M.',
      origin: 'London, United Kingdom',
      treatmentBooked: 'Couple Rejuvenation Ritual & Volcanic Scrub',
      treatmentBookedId: 'Ritual Relaksasi Pasangan & Lulur Kopi',
      duration: '120 Mins',
      rating: 5,
      source: 'Verified WhatsApp Reservation',
      photo: '/assets/aistudio/staff-prepare-lounge_aad61c88.png',
    },
    {
      id: 'review-4',
      quote:
        'The therapists take time before the session to understand your preferred pressure and target sore spots. The natural oils and tranquil soundscape created a truly restoring ritual. We booked twice during our one-week stay in Seminyak!',
      quoteId:
        'Para terapis meluangkan waktu sebelum sesi untuk memahami tingkat tekanan favorit dan area tubuh yang lelah. Minyak alami dan alunan musik gamelan menenangkan menciptakan pengalaman pemulihan sejati. Kami sampai memesan dua kali selama seminggu berlibur di Seminyak!',
      guestName: 'Anya & Liam S.',
      origin: 'Singapore',
      treatmentBooked: 'Body Revive & Balinese Herbal Scrub',
      treatmentBookedId: 'Body Revive & Lulur Rempah Tradisional',
      duration: '90 Mins',
      rating: 5,
      source: 'Verified Google 5-Star Review',
      photo: '/assets/aistudio/reception-smiling_bba3e2fd.png',
    },
  ];

  const current = testimonials[currentIndex];

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev > 0 ? prev - 1 : testimonials.length - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev < testimonials.length - 1 ? prev + 1 : 0));
  };

  return (
    <div className={`w-full py-24 sm:py-32 bg-[#F8F6F0] ${className}`}>
      <div className="max-w-7xl mx-auto px-6 sm:px-12">
        {/* Section Header */}
        <ScrollEntrance direction="up">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 pb-8 border-b border-[#DDD6C8]">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-[#D66843]">★★★★★</span>
                <span className="text-xs uppercase tracking-[0.25em] text-[#5E8577] font-semibold">
                  GUEST VOICES &amp; REFLECTIONS
                </span>
              </div>
              <div className="flex items-baseline gap-3">
                <h3 className="font-serif text-3xl sm:text-5xl md:text-6xl text-[#1F332C]">
                  {t('testimonials.kicker')}
                </h3>
                <span className="font-script text-2xl sm:text-4xl text-[#D66843]">
                  {t('testimonials.script')}
                </span>
              </div>
            </div>

            {/* Studio Overall Rating Badge */}
            <div className="flex items-center gap-3 bg-white/90 backdrop-blur-md px-6 py-3 rounded-2xl border border-[#DDD6C8] shadow-sm">
              <div className="w-11 h-11 rounded-xl bg-[#5E8577]/15 text-[#3C5A4F] flex items-center justify-center font-serif font-bold text-xl">
                4.9
              </div>
              <div className="text-left">
                <div className="flex text-[#D66843] text-sm tracking-widest">★★★★★</div>
                <p className="text-xs text-stone-600 font-medium mt-0.5">
                  380+ Verified Reviews · Seminyak
                </p>
              </div>
            </div>
          </div>
        </ScrollEntrance>

        {/* Full-Width Spacious Editorial Stage */}
        <ScrollEntrance direction="up" delayMs={150}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            {/* Left 7 Columns: Large Editorial Quote & Proof */}
            <div className="lg:col-span-7 space-y-8">
              {/* Treatment Proof Badge */}
              <div className="flex flex-wrap items-center gap-3">
                <div className="inline-flex items-center gap-2 bg-[#EBE5D8] px-4 py-1.5 rounded-full border border-[#D5CDBC] text-xs">
                  <span className="text-[#5E8577] font-bold">✦</span>
                  <span className="font-medium text-[#1F332C]">
                    {language === 'id' && current.treatmentBookedId
                      ? current.treatmentBookedId
                      : current.treatmentBooked}
                  </span>
                  <span className="text-stone-400">|</span>
                  <span className="text-stone-600 font-light">{current.duration}</span>
                </div>

                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100/90 text-emerald-800 text-[11px] font-semibold border border-emerald-200">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-pulse" />
                  <span>{current.source}</span>
                </span>
              </div>

              {/* Grand Serif Pull-Quote with Unhurried Breathing Room */}
              <blockquote className="relative">
                <span className="absolute -top-10 -left-6 text-[#DDD6C8] font-serif text-8xl leading-none select-none pointer-events-none opacity-40">
                  “
                </span>
                <p className="font-serif text-xl sm:text-2xl md:text-3xl text-[#1F332C] leading-relaxed font-normal italic relative z-10">
                  "{language === 'id' && current.quoteId ? current.quoteId : current.quote}"
                </p>
              </blockquote>

              {/* Guest Profile & Rating */}
              <div className="pt-6 border-t border-[#DDD6C8] flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                <div>
                  <h4 className="font-serif text-2xl font-bold text-[#1F332C]">
                    {current.guestName}
                  </h4>
                  <div className="flex items-center gap-3 text-xs text-stone-500 mt-1">
                    <span className="flex items-center gap-1">
                      <span>📍</span>
                      <span>{current.origin}</span>
                    </span>
                    <span>·</span>
                    <span className="text-[#D66843] font-semibold">5.0 Star Guest Experience</span>
                  </div>
                </div>

                {/* Arrow Controls & Counter */}
                <div className="flex items-center gap-3">
                  <span className="text-xs font-serif font-semibold text-stone-400 tracking-widest mr-2">
                    0{currentIndex + 1} / 0{testimonials.length}
                  </span>

                  <button
                    onClick={handlePrev}
                    aria-label="Previous testimonial"
                    className="w-12 h-12 rounded-full bg-white hover:bg-[#3C5A4F] text-[#1F332C] hover:text-white border border-[#DDD6C8] hover:border-[#3C5A4F] flex items-center justify-center text-base transition-all shadow-sm cursor-pointer"
                  >
                    ←
                  </button>
                  <button
                    onClick={handleNext}
                    aria-label="Next testimonial"
                    className="w-12 h-12 rounded-full bg-white hover:bg-[#3C5A4F] text-[#1F332C] hover:text-white border border-[#DDD6C8] hover:border-[#3C5A4F] flex items-center justify-center text-base transition-all shadow-sm cursor-pointer"
                  >
                    →
                  </button>
                </div>
              </div>
            </div>

            {/* Right 5 Columns: Sanctuary Atmosphere Moment Image */}
            <div className="lg:col-span-5 relative">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl h-[380px] sm:h-[460px] border border-stone-200">
                {current.photo && (
                  <img
                    src={current.photo}
                    alt={current.guestName}
                    className="w-full h-full object-cover transition-all duration-700 scale-102"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 text-white">
                  <span className="text-[10px] uppercase tracking-widest text-[#FFD1BA] block mb-1">
                    VERIFIED EXPERIENCE
                  </span>
                  <p className="font-serif text-lg font-light text-white/95">
                    {current.guestName} · {current.origin}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </ScrollEntrance>
      </div>
    </div>
  );
};
