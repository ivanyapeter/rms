import { useMemo } from 'react';
import { SITE_CONFIG } from '../config/siteConfig';
import { useLanguage } from '../context/LanguageContext';

export function useSiteInfo() {
  const { language } = useLanguage();

  const info = useMemo(() => {
    return {
      config: SITE_CONFIG,
      studioName: SITE_CONFIG.studioName,
      tagline: language === 'id' ? SITE_CONFIG.tagline.id : SITE_CONFIG.tagline.en,
      hours: language === 'id' ? SITE_CONFIG.openingHours.display.id : SITE_CONFIG.openingHours.display.en,
      receptionHours:
        language === 'id'
          ? SITE_CONFIG.openingHours.reception.id
          : SITE_CONFIG.openingHours.reception.en,
      address: SITE_CONFIG.contact.address,
      phone: SITE_CONFIG.contact.phone,
      phoneHref: SITE_CONFIG.contact.phoneHref,
      whatsappNumber: SITE_CONFIG.contact.whatsappNumber,
      whatsappDisplay: SITE_CONFIG.contact.whatsappDisplay,
      whatsappUrl: SITE_CONFIG.contact.whatsappUrl,
      email: SITE_CONFIG.contact.email,
      emailHref: SITE_CONFIG.contact.emailHref,
      googleMapsDirectionsUrl: SITE_CONFIG.contact.googleMapsDirectionsUrl,
      socials: SITE_CONFIG.socials,
      branding: SITE_CONFIG.branding,
      policies: SITE_CONFIG.policies,
    };
  }, [language]);

  return info;
}
