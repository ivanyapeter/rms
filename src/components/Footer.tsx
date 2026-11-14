import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useSiteInfo } from '../hooks/useSiteInfo';

interface FooterProps {
  onNavigate: (view: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const { t } = useLanguage();
  const info = useSiteInfo();
  const [modalContent, setModalContent] = useState<{ title: string; body: string } | null>(null);

  const openPolicy = (type: 'terms' | 'privacy' | 'howToSpa') => {
    if (info.policies[type]) {
      setModalContent(info.policies[type]);
    }
  };

  return (
    <footer className="relative bg-[#5E8577] text-white pt-16 pb-12 overflow-hidden">
      {/* Subtle organic watermark texture overlay */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-12 border-b border-white/20">
          {/* Logo Mark Column */}
          <div className="lg:col-span-4 flex flex-col items-start">
            <button
              onClick={() => {
                onNavigate('landing');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="text-left group cursor-pointer focus:outline-none"
            >
              <img
                src="https://res.cloudinary.com/dnnrll6sl/image/upload/v1704902543/logo-cream_o8xrc1.svg"
                alt="RE Massage Studio"
                className="h-14 md:h-16 w-auto object-contain group-hover:opacity-90 transition-opacity"
              />
            </button>
            <p className="text-white/80 text-xs md:text-sm mt-4 max-w-xs leading-relaxed">
              Nestled in Seminyak, a quiet sanctuary designed to offer solace amidst the chaos of modern life.
            </p>
          </div>

          {/* Quick Links Column 1 */}
          <div className="lg:col-span-2">
            <h5 className="text-[11px] font-bold tracking-widest uppercase text-white/60 mb-4">
              {t('footer.quickLinks')}
            </h5>
            <ul className="space-y-2.5 text-xs font-medium text-white/85">
              <li>
                <button
                  onClick={() => onNavigate('landing')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  {t('nav.home')}
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    onNavigate('landing');
                    setTimeout(() => {
                      document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
                    }, 100);
                  }}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  {t('nav.about')}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('treatments')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  {t('nav.treatment')}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('faq')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  {t('nav.faq')}
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    onNavigate('landing');
                    setTimeout(() => {
                      document.getElementById('location')?.scrollIntoView({ behavior: 'smooth' });
                    }, 100);
                  }}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  {t('nav.contact')}
                </button>
              </li>
            </ul>
          </div>

          {/* Policies Column 2 */}
          <div className="lg:col-span-3">
            <h5 className="text-[11px] font-bold tracking-widest uppercase text-white/60 mb-4">
              {t('footer.policies')}
            </h5>
            <ul className="space-y-2.5 text-xs font-medium text-white/85">
              <li>
                <button
                  onClick={() => openPolicy('terms')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  TERMS & CONDITIONS
                </button>
              </li>
              <li>
                <button
                  onClick={() => openPolicy('privacy')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  PRIVACY POLICY
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('faq')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  SITEMAP
                </button>
              </li>
              <li>
                <button
                  onClick={() => openPolicy('howToSpa')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  HOW TO SPA
                </button>
              </li>
            </ul>
          </div>

          {/* Studio Contact Details Column 3 */}
          <div className="lg:col-span-3">
            <h5 className="text-[11px] font-bold tracking-widest uppercase text-white/60 mb-4">
              {t('footer.contact')}
            </h5>
            <div className="space-y-3 text-xs text-white/85 font-medium leading-relaxed">
              <p className="uppercase">{info.address}</p>
              <p>
                <a href={info.phoneHref} className="hover:underline">
                  {info.phone}
                </a>
              </p>
              <p>
                <a href={info.emailHref} className="hover:underline uppercase">
                  {info.email}
                </a>
              </p>
              <p className="text-white/70 uppercase">OPEN DAILY {info.hours}</p>
            </div>
          </div>
        </div>

        {/* Bottom Socials, Copyright, & CTA */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Social Icons */}
          <div className="flex items-center gap-4 text-white/90">
            <a
              href={info.socials.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="w-8 h-8 rounded-full border border-white/30 hover:border-white flex items-center justify-center transition-colors text-xs hover:bg-white/10"
            >
              💬
            </a>
            <a
              href={info.socials.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="w-8 h-8 rounded-full border border-white/30 hover:border-white flex items-center justify-center transition-colors text-xs hover:bg-white/10"
            >
              📷
            </a>
            <a
              href={info.socials.facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="w-8 h-8 rounded-full border border-white/30 hover:border-white flex items-center justify-center transition-colors text-xs hover:bg-white/10"
            >
              f
            </a>
          </div>

          {/* Copyright */}
          <div className="text-[11px] tracking-wider text-white/75 font-medium text-center">
            {t('footer.rights')}
          </div>

          {/* Book Online Pill Button */}
          <div>
            <button
              onClick={() => onNavigate('book')}
              className="px-6 py-2.5 rounded-full bg-white text-[#3C5A4F] text-xs font-semibold tracking-wider uppercase hover:bg-white/90 transition-all shadow-md hover:scale-102 cursor-pointer"
            >
              {t('footer.bookOnline')}
            </button>
          </div>
        </div>
      </div>

      {/* Policy Modal */}
      {modalContent && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
        >
          <div className="bg-[#F8F6F0] text-[#1F332C] rounded-2xl max-w-md w-full p-6 shadow-2xl border border-stone-200">
            <h4 className="font-serif text-2xl text-[#1F332C] mb-3">
              {modalContent.title}
            </h4>
            <p className="text-stone-700 text-sm whitespace-pre-line leading-relaxed mb-6">
              {modalContent.body}
            </p>
            <button
              onClick={() => setModalContent(null)}
              className="w-full py-2.5 bg-[#3C5A4F] text-white rounded-xl text-xs font-semibold tracking-wider hover:bg-[#2F483F] transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </footer>
  );
};
