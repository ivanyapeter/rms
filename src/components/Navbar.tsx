import React, { useState } from 'react';
import { SITE_CONFIG } from '../config/siteConfig';
import { useLanguage } from '../context/LanguageContext';

interface NavbarProps {
  currentView: string;
  onNavigate: (view: string, detailId?: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentView, onNavigate }) => {
  const { language, setLanguage, t } = useLanguage();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { id: 'landing', label: t('nav.home'), anchor: 'top' },
    { id: 'about', label: t('nav.about'), anchor: 'about' },
    { id: 'treatments', label: t('nav.treatment') },
    { id: 'blog', label: t('nav.blog') },
    { id: 'faq', label: t('nav.faq') },
    { id: 'contact', label: t('nav.contact'), anchor: 'location' },
  ];

  const handleLinkClick = (item: (typeof navLinks)[0]) => {
    setMobileMenuOpen(false);
    if (item.anchor && (currentView === 'landing' || item.id === 'about' || item.id === 'contact')) {
      if (currentView !== 'landing') {
        onNavigate('landing');
        setTimeout(() => {
          const el = document.getElementById(item.anchor);
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }, 150);
      } else {
        const el = document.getElementById(item.anchor);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }
      return;
    }
    onNavigate(item.id);
  };

  return (
    <>
      {/* 
        Transparent Floating Header:
        The header background is completely transparent at all times, with pointer-events-none on the wrapper.
        Only the floating pill, brand mark, and action button are interactive (pointer-events-auto).
        This guarantees that content scrolling behind the header is never cut off by a solid bar!
      */}
      <header className="fixed top-0 left-0 right-0 z-50 pointer-events-none px-4 md:px-8 py-4 sm:py-5">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          {/* Brand Logo: Circular frosted glass mark with official Cloudinary SVG */}
          <button
            onClick={() => onNavigate('landing')}
            className="pointer-events-auto w-12 h-12 rounded-full bg-white/20 hover:bg-white/30 backdrop-blur-md flex items-center justify-center p-2.5 shadow-sm transition-all duration-300 hover:scale-105 cursor-pointer focus:outline-none"
            aria-label={`${SITE_CONFIG.studioName} Home`}
          >
            <img
              src={SITE_CONFIG.branding.logoGreen}
              alt={SITE_CONFIG.studioName}
              className="w-full h-full object-contain"
            />
          </button>

          {/* Desktop Floating Pill Navigation: Glassmorphic Capsule */}
          <nav className="pointer-events-auto hidden lg:flex items-center bg-white/85 hover:bg-white/95 backdrop-blur-md border border-[#E5DFD3] rounded-full px-6 py-2.5 shadow-sm transition-all duration-300">
            <ul className="flex items-center gap-6 text-xs font-medium tracking-wider text-[#1F332C]">
              {navLinks.map((item) => {
                const isActive = currentView === item.id;
                return (
                  <li key={item.id}>
                    <button
                      onClick={() => handleLinkClick(item)}
                      className={`transition-colors py-1 cursor-pointer whitespace-nowrap ${
                        isActive
                          ? 'text-[#5E8577] font-semibold border-b-2 border-[#5E8577]'
                          : 'text-[#1F332C]/75 hover:text-[#1F332C]'
                      }`}
                    >
                      {item.label}
                    </button>
                  </li>
                );
              })}
            </ul>

            {/* Subtle Language Toggle in Pill */}
            <div className="ml-5 pl-4 border-l border-[#DDD6C8] flex items-center gap-1 text-[11px] font-semibold">
              <button
                onClick={() => setLanguage('en')}
                className={`px-1.5 py-0.5 rounded transition-colors cursor-pointer ${
                  language === 'en'
                    ? 'bg-[#3C5A4F] text-white shadow-xs'
                    : 'text-stone-500 hover:text-[#1F332C]'
                }`}
              >
                EN
              </button>
              <span className="text-stone-300">/</span>
              <button
                onClick={() => setLanguage('id')}
                className={`px-1.5 py-0.5 rounded transition-colors cursor-pointer ${
                  language === 'id'
                    ? 'bg-[#3C5A4F] text-white shadow-xs'
                    : 'text-stone-500 hover:text-[#1F332C]'
                }`}
              >
                ID
              </button>
            </div>
          </nav>

          {/* Right Action: Floating Reserve CTA Button */}
          <div className="flex items-center gap-2 pointer-events-auto">
            <button
              onClick={() => onNavigate('book')}
              className="px-5 md:px-6 py-2.5 rounded-full bg-[#5E8577] hover:bg-[#4A6E62] text-white text-xs font-semibold tracking-wider uppercase transition-all duration-300 shadow-sm hover:shadow hover:scale-102 cursor-pointer border border-[#4A6E62]"
            >
              {t('nav.reserve')}
            </button>

            {/* Mobile Menu Hamburger Pill */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2.5 rounded-full bg-white/80 backdrop-blur-md border border-[#E5DFD3] text-[#1F332C] hover:bg-white shadow-xs transition-colors cursor-pointer"
              aria-label="Toggle mobile menu"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {mobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Drawer */}
        {mobileMenuOpen && (
          <div className="pointer-events-auto lg:hidden max-w-sm mx-auto mt-3 p-5 bg-[#F8F6F0]/95 backdrop-blur-md border border-[#DDD6C8] rounded-2xl shadow-xl flex flex-col gap-4 animate-fadeIn">
            <nav className="flex flex-col gap-3 text-sm font-medium">
              {navLinks.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleLinkClick(item)}
                  className="text-left py-2 px-3 rounded-lg hover:bg-white text-[#1F332C] transition-colors flex justify-between items-center cursor-pointer"
                >
                  <span>{item.label}</span>
                  <span className="text-stone-400 text-xs">→</span>
                </button>
              ))}
            </nav>

            <div className="pt-3 border-t border-[#DDD6C8] flex items-center justify-between text-xs font-semibold">
              <span className="text-stone-500">Language / Bahasa:</span>
              <div className="flex gap-2">
                <button
                  onClick={() => setLanguage('en')}
                  className={`px-3 py-1 rounded-md cursor-pointer ${
                    language === 'en' ? 'bg-[#3C5A4F] text-white' : 'bg-stone-200 text-stone-700'
                  }`}
                >
                  English
                </button>
                <button
                  onClick={() => setLanguage('id')}
                  className={`px-3 py-1 rounded-md cursor-pointer ${
                    language === 'id' ? 'bg-[#3C5A4F] text-white' : 'bg-stone-200 text-stone-700'
                  }`}
                >
                  Indonesia
                </button>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
};
