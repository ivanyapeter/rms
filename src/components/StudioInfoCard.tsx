import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useSiteInfo } from '../hooks/useSiteInfo';
import { SocialLinks } from './SocialLinks';

interface StudioInfoCardProps {
  variant?: 'glass' | 'compact' | 'flat';
  className?: string;
  showDirectionsButton?: boolean;
}

export const StudioInfoCard: React.FC<StudioInfoCardProps> = ({
  variant = 'glass',
  className = '',
  showDirectionsButton = true,
}) => {
  const { t } = useLanguage();
  const info = useSiteInfo();

  if (variant === 'compact') {
    return (
      <div className={`p-6 rounded-3xl bg-[#F8F6F0] border border-[#DDD6C8] space-y-2.5 text-xs text-stone-600 ${className}`}>
        <span className="font-bold text-[#1F332C] block text-sm">📍 {info.studioName} Seminyak</span>
        <p className="font-medium text-stone-700">{info.address}</p>
        <p>
          WhatsApp:{' '}
          <a href={info.whatsappUrl} target="_blank" rel="noopener noreferrer" className="text-[#3C5A4F] font-semibold hover:underline">
            {info.phone}
          </a>
        </p>
        <p className="text-stone-700">{info.receptionHours}</p>
      </div>
    );
  }

  // Floating Glassmorphic Card (Landing Page Location section)
  return (
    <div className={`bg-[#F8F6F0]/95 backdrop-blur-md rounded-3xl p-8 sm:p-10 max-w-md shadow-2xl border border-[#DDD5C5] space-y-6 ${className}`}>
      <div>
        <span className="text-[10px] uppercase tracking-[0.25em] text-[#5E8577] font-semibold block mb-1">
          SEMINYAK SANCTUARY
        </span>
        <h3 className="font-serif text-2xl sm:text-3xl text-[#1F332C]">
          {info.studioName}
        </h3>
      </div>

      <div className="space-y-4 text-xs sm:text-sm text-stone-700 font-light">
        {/* Address */}
        <div>
          <span className="font-bold text-[10px] uppercase tracking-wider text-stone-400 block mb-0.5">
            {t('location.address')}
          </span>
          <p className="font-medium text-[#1F332C] text-sm">
            {info.address}
          </p>
        </div>

        {/* Phone */}
        <div>
          <span className="font-bold text-[10px] uppercase tracking-wider text-stone-400 block mb-0.5">
            {t('location.phone')}
          </span>
          <a
            href={info.phoneHref}
            className="hover:underline font-medium text-[#1F332C] block text-sm"
          >
            {info.phone}
          </a>
        </div>

        {/* Email */}
        <div>
          <span className="font-bold text-[10px] uppercase tracking-wider text-stone-400 block mb-0.5">
            {t('location.email')}
          </span>
          <a
            href={info.emailHref}
            className="hover:underline font-medium text-[#1F332C] block text-sm"
          >
            {info.email}
          </a>
        </div>

        {/* Operational Hours */}
        <div>
          <span className="font-bold text-[10px] uppercase tracking-wider text-stone-400 block mb-0.5">
            {t('location.hours')}
          </span>
          <p className="font-medium text-[#1F332C] text-sm">
            {info.hours}
          </p>
        </div>

        {/* Social */}
        <div>
          <span className="font-bold text-[10px] uppercase tracking-wider text-stone-400 block mb-1">
            {t('location.social')}
          </span>
          <SocialLinks variant="brand" />
        </div>
      </div>

      {/* Google Maps Action */}
      {showDirectionsButton && (
        <div className="pt-2">
          <a
            href={info.googleMapsDirectionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-3.5 px-6 rounded-full bg-[#3C5A4F] hover:bg-[#2F483F] text-white text-xs font-semibold tracking-wider uppercase text-center block transition-all shadow-md hover:scale-102 cursor-pointer"
          >
            {t('location.directions')} →
          </a>
        </div>
      )}
    </div>
  );
};
