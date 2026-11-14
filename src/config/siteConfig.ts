/**
 * Centralized Single Source of Truth (SSOT) for RE Massage Studio.
 *
 * Update opening hours, address, phone number, WhatsApp link,
 * social media accounts, or policies here once, and the entire website
 * (Navbar, Footer, Landing Page, Booking View, FAQ, Blog, and SEO Schema)
 * will update automatically.
 */

export interface StudioPolicy {
  title: string;
  body: string;
}

export const SITE_CONFIG = {
  studioName: 'RE Massage Studio',
  legalName: 'RE Massage Studio Seminyak',
  tagline: {
    en: 'Sanctuary of Tranquility in Seminyak, Bali',
    id: 'Suaka Ketenangan di Seminyak, Bali',
  },
  openingHours: {
    open: '10:00',
    close: '23:00',
    display: {
      en: 'Everyday 10am – 11pm',
      id: 'Setiap hari 10:00 – 23:00',
    },
    reception: {
      en: 'Reception Hours: Everyday 10:00 AM – 11:00 PM',
      id: 'Jam Layanan Resepsionis: Setiap hari 10:00 – 23:00',
    },
    schema: 'Mo-Su 10:00-23:00',
    opens: '10:00',
    closes: '23:00',
  },
  contact: {
    address: 'Jalan Petitenget 88D, Seminyak, Bali',
    city: 'Seminyak',
    region: 'Bali',
    postalCode: '80361',
    country: 'ID',
    phone: '+62 822 6669 8020',
    phoneHref: 'tel:+6282266698020',
    whatsappNumber: '+6282266698020',
    whatsappDisplay: '+62 822 6669 8020',
    whatsappUrl: 'https://wa.me/6282266698020',
    email: 'care@remassagestudio.com',
    emailHref: 'mailto:care@remassagestudio.com',
    googleMapsDirectionsUrl: 'https://maps.google.com/?q=Jalan+Petitenget+88D+Seminyak+Bali',
    googleMapsEmbedUrl: 'https://maps.google.com/maps?q=Jalan+Petitenget+88D+Seminyak+Bali&t=&z=16&ie=UTF8&iwloc=&output=embed',
  },
  socials: {
    whatsapp: 'https://wa.me/6282266698020',
    instagram: 'https://instagram.com/remassagestudio',
    facebook: 'https://facebook.com/remassagestudio',
  },
  branding: {
    logoGreen: 'https://res.cloudinary.com/dnnrll6sl/image/upload/v1704902543/logo-green_rfi8ls.svg',
    logoCream: 'https://res.cloudinary.com/dnnrll6sl/image/upload/v1704902543/logo-cream_o8xrc1.svg',
    logoWhite: 'https://res.cloudinary.com/dnnrll6sl/image/upload/v1704076781/logo-cream_x9jrj5.svg',
    defaultHeroImage: 'https://res.cloudinary.com/dnnrll6sl/image/upload/v1703994196/main-hero_quxs5t.jpg',
    defaultOgImage: 'https://res.cloudinary.com/dnnrll6sl/image/upload/v1703994196/main-hero_quxs5t.jpg',
  },
  seo: {
    siteUrl: 'https://remassagestudio.com',
    priceRange: 'IDR 130K - 500K',
    currency: 'IDR',
    geo: {
      latitude: -8.6833,
      longitude: 115.1578,
    },
  },
  policies: {
    terms: {
      title: 'Terms & Conditions',
      body: 'Appointments may be reserved in advance. Cancellations require at least 4 hours notice. Please inform your therapist of any physical conditions, medical alerts, or allergies prior to treatment.',
    },
    privacy: {
      title: 'Privacy Policy',
      body: 'RE Massage Studio respects your personal information. Client contact details and booking information submitted via WhatsApp are kept strictly confidential and used solely for reservation communication.',
    },
    howToSpa: {
      title: 'How to Spa Guide',
      body: '1. Please arrive 15 minutes prior to your session to change into comfortable spa attire.\n2. Leave valuable jewelry in our secure in-suite boxes.\n3. Silent phone mode is appreciated across our quiet sanctuary suites.\n4. Communicate your preferred massage pressure openly with your therapist.',
    },
  },
} as const;

export type SiteConfig = typeof SITE_CONFIG;
