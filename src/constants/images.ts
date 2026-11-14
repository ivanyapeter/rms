/**
 * Centralized Cloudinary Asset Registry for RE Massage Studio
 * 
 * Hosting images on Cloudinary dramatically reduces local Git repo size and Vercel
 * edge network bandwidth usage, preventing bandwidth overage fees.
 */

export const CLOUDINARY_LOGOS = {
  green: 'https://res.cloudinary.com/dnnrll6sl/image/upload/v1704902543/logo-green_rfi8ls.svg',
  greenAlt: 'https://res.cloudinary.com/dnnrll6sl/image/upload/v1704076860/logo-green_ertfou.svg',
  cream: 'https://res.cloudinary.com/dnnrll6sl/image/upload/v1704902543/logo-cream_o8xrc1.svg',
  creamAlt: 'https://res.cloudinary.com/dnnrll6sl/image/upload/v1704076781/logo-cream_x9jrj5.svg',
} as const;

export const CATEGORY_ICONS = {
  bodyMassages: 'https://res.cloudinary.com/dnnrll6sl/image/upload/v1793607527/Re%20Day%20Spa%20Website/massage_nbq72o.svg',
  hairTreatments: 'https://res.cloudinary.com/dnnrll6sl/image/upload/v1793607527/Re%20Day%20Spa%20Website/hair_xjioj4.svg',
  facialMassages: 'https://res.cloudinary.com/dnnrll6sl/image/upload/v1793607527/Re%20Day%20Spa%20Website/facial_sdnbva.svg',
  bodyScrubsMasks: 'https://res.cloudinary.com/dnnrll6sl/image/upload/v1793607528/Re%20Day%20Spa%20Website/scrub_n0r7as.svg',
  nailCare: 'https://res.cloudinary.com/dnnrll6sl/image/upload/v1793607529/Re%20Day%20Spa%20Website/nail_wt1dtz.svg',
  spaRituals: 'https://res.cloudinary.com/dnnrll6sl/image/upload/v1793607527/Re%20Day%20Spa%20Website/ritual_wlyg6v.svg',
  kiddieTreatments: 'https://res.cloudinary.com/dnnrll6sl/image/upload/v1793607527/Re%20Day%20Spa%20Website/kiddie_rrssd6.svg',
} as const;

export const CLOUDINARY_IMAGES = {
  // Hero & Banners
  mainHero: 'https://res.cloudinary.com/dnnrll6sl/image/upload/v1703994196/main-hero_quxs5t.jpg',
  mainHeroAlt: 'https://res.cloudinary.com/dnnrll6sl/image/upload/v1672125532/Re%20Day%20Spa%20Website/main-hero_etj9ir.jpg',
  innerHero: 'https://res.cloudinary.com/dnnrll6sl/image/upload/v1672125532/Re%20Day%20Spa%20Website/inner-hero_mqo59j.jpg',

  // Core Treatments
  treatmentBalinese: 'https://res.cloudinary.com/dnnrll6sl/image/upload/v1672125532/Re%20Day%20Spa%20Website/treatment-1_p3qujf.jpg',
  treatmentHerbal: 'https://res.cloudinary.com/dnnrll6sl/image/upload/v1672125532/Re%20Day%20Spa%20Website/treatment-2_x9qcyk.jpg',
  treatmentHerbalAlt: 'https://res.cloudinary.com/dnnrll6sl/image/upload/v1703994203/treatment-2_tksktm.png',
  treatmentScrub: 'https://res.cloudinary.com/dnnrll6sl/image/upload/v1672125532/Re%20Day%20Spa%20Website/treatment-3_dbnv9p.jpg',
  treatmentScrubAlt: 'https://res.cloudinary.com/dnnrll6sl/image/upload/v1703994195/treatment-3_epooct.png',

  // Sanctuary Experience & Rituals
  handApplyingScrub: 'https://res.cloudinary.com/dnnrll6sl/image/upload/v1790822211/Re%20Day%20Spa%20Website/hand-applying-scrub_xblexh.jpg',
  womanDeliveringTea: 'https://res.cloudinary.com/dnnrll6sl/image/upload/v1771991780/Re%20Day%20Spa%20Website/woman-delivering-tea_vhlgzr.jpg',
  feetWash: 'https://res.cloudinary.com/dnnrll6sl/image/upload/v1771991780/Re%20Day%20Spa%20Website/feet-wash_bchl3v.jpg',
  backMassage: 'https://res.cloudinary.com/dnnrll6sl/image/upload/v1771991780/Re%20Day%20Spa%20Website/back-massage_zaazym.jpg',
  smilingTherapist: 'https://res.cloudinary.com/dnnrll6sl/image/upload/v1771991780/Re%20Day%20Spa%20Website/smiling_iwffp5.jpg',
  sliderInterior: 'https://res.cloudinary.com/dnnrll6sl/image/upload/v1672125532/Re%20Day%20Spa%20Website/slider-3_zdptvp.jpg',
} as const;

/**
 * Optimizes a Cloudinary image URL on-the-fly with automatic modern web format (AVIF/WebP)
 * and intelligent quality compression to save bandwidth on Vercel.
 */
export function getOptimizedCloudinaryUrl(
  url: string,
  options?: { width?: number; height?: number; quality?: number | 'auto' }
): string {
  if (!url || !url.includes('res.cloudinary.com') || url.endsWith('.svg')) {
    return url;
  }

  const { width, height, quality = 'auto' } = options || {};
  const transformations: string[] = ['f_auto', `q_${quality}`];

  if (width) transformations.push(`w_${width}`);
  if (height) transformations.push(`h_${height}`, 'c_fill');

  const transformString = transformations.join(',');
  return url.replace('/image/upload/', `/image/upload/${transformString}/`);
}

/**
 * Automatically maps any image path (legacy or new) to verified Cloudinary URLs.
 */
export function resolveToCloudinaryUrl(path?: string): string {
  if (!path) return CLOUDINARY_IMAGES.innerHero;
  if (path.startsWith('http://') || path.startsWith('https://')) return path;

  // Map legacy local paths directly to Cloudinary
  if (path.includes('hero_balinese_spa') || path.includes('LandingImage') || path.includes('main-hero')) {
    return CLOUDINARY_IMAGES.mainHero;
  }
  if (path.includes('treatment_balinese') || path.includes('treatment-1')) {
    return CLOUDINARY_IMAGES.treatmentBalinese;
  }
  if (path.includes('treatment-2') || path.includes('massage-pressure') || path.includes('herbal')) {
    return CLOUDINARY_IMAGES.treatmentHerbal;
  }
  if (path.includes('ritual_scrub') || path.includes('treatment-3') || path.includes('scrub')) {
    return CLOUDINARY_IMAGES.treatmentScrub;
  }
  if (path.includes('sanctuary_interior') || path.includes('slider-3')) {
    return CLOUDINARY_IMAGES.sliderInterior;
  }
  if (path.includes('reception-smiling') || path.includes('smiling')) {
    return CLOUDINARY_IMAGES.smilingTherapist;
  }
  if (path.includes('staff-prepare-lounge') || path.includes('woman-delivering-tea') || path.includes('tea')) {
    return CLOUDINARY_IMAGES.womanDeliveringTea;
  }
  if (path.includes('feet-wash') || path.includes('sandal-and-bowl')) {
    return CLOUDINARY_IMAGES.feetWash;
  }
  if (path.includes('massage-scapula') || path.includes('back-massage')) {
    return CLOUDINARY_IMAGES.backMassage;
  }

  return CLOUDINARY_IMAGES.innerHero;
}
