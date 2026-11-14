import React from 'react';
import { SITE_CONFIG } from '../config/siteConfig';

interface SocialLinksProps {
  className?: string;
  variant?: 'light' | 'dark' | 'brand';
  showLabels?: boolean;
}

export const SocialLinks: React.FC<SocialLinksProps> = ({
  className = '',
  variant = 'brand',
  showLabels = true,
}) => {
  const textColor =
    variant === 'light'
      ? 'text-white/80 hover:text-white'
      : variant === 'dark'
      ? 'text-stone-700 hover:text-[#1F332C]'
      : 'text-[#3C5A4F] hover:text-[#1F332C]';

  return (
    <div className={`flex items-center gap-4 text-xs font-semibold ${className}`}>
      <a
        href={SITE_CONFIG.socials.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        className={`hover:underline transition-colors flex items-center gap-1.5 ${textColor}`}
        aria-label="Contact via WhatsApp"
      >
        <span>WhatsApp</span>
      </a>

      <a
        href={SITE_CONFIG.socials.instagram}
        target="_blank"
        rel="noopener noreferrer"
        className={`hover:underline transition-colors flex items-center gap-1.5 ${textColor}`}
        aria-label="Follow on Instagram"
      >
        <span>Instagram</span>
      </a>

      <a
        href={SITE_CONFIG.socials.facebook}
        target="_blank"
        rel="noopener noreferrer"
        className={`hover:underline transition-colors flex items-center gap-1.5 ${textColor}`}
        aria-label="Follow on Facebook"
      >
        <span>Facebook</span>
      </a>
    </div>
  );
};
