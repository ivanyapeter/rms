import React, { useEffect } from 'react';
import { SITE_CONFIG } from '../config/siteConfig';
import { useLanguage } from '../context/LanguageContext';

interface SEOProps {
  title?: string;
  description?: string;
  canonicalUrl?: string;
  image?: string;
  schemaType?: 'DaySpa' | 'FAQPage' | 'BlogPosting';
  schemaData?: Record<string, any>;
}

export const SEO: React.FC<SEOProps> = ({
  title,
  description,
  canonicalUrl = SITE_CONFIG.seo.siteUrl,
  image = SITE_CONFIG.branding.defaultOgImage,
  schemaType,
  schemaData,
}) => {
  const { language } = useLanguage();

  const finalTitle = title
    ? `${title} — ${SITE_CONFIG.studioName} Seminyak Bali`
    : `${SITE_CONFIG.studioName} — Luxury Spa & Wellness Bali`;

  const finalDesc =
    description ||
    (language === 'id'
      ? 'Oase ketenangan di Seminyak, Bali menawarkan pijat tradisional Bali, lulur tubuh, facial, dan reservasi WhatsApp instan.'
      : 'Sanctuary of tranquility in Seminyak, Bali offering traditional Balinese massages, restorative body scrubs, facials, and WhatsApp booking.');

  useEffect(() => {
    document.title = finalTitle;

    // Update meta description
    let metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', finalDesc);
    }

    // Update OpenGraph
    let ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', finalTitle);

    let ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', finalDesc);

    let ogImage = document.querySelector('meta[property="og:image"]');
    if (ogImage) ogImage.setAttribute('content', image);

    // Update canonical link
    let canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) canonical.setAttribute('href', canonicalUrl);

    // Update HTML lang
    document.documentElement.lang = language;
  }, [finalTitle, finalDesc, canonicalUrl, image, language]);

  return (
    <>
      {schemaType && schemaData && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': schemaType,
              ...schemaData,
            }),
          }}
        />
      )}
    </>
  );
};
