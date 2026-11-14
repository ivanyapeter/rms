export type Language = 'en' | 'id';

export interface TreatmentAddOn {
  id: string;
  title: string;
  duration: string;
  price: string;
  priceNumber: number;
}

export interface Treatment {
  id: string;
  slug: string;
  title: string;
  category: string;
  subCategory?: string;
  duration: string;
  price: string;
  priceNumber: number;
  isFavourite?: boolean;
  image: string;
  summary: string;
  description: string;
  printedMenu?: string;
  features?: string[];
  pressure?: string;
  additionalTreatments?: string[];
  relatedTreatments?: string[];
  bullets?: string[];
  steps?: string[];
  massageOptions?: string[];
  scrubOptions?: string[];
  precautions?: string[];
  additionalServices?: TreatmentAddOn[];
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  kicker: string;
  category: string;
  date: string;
  readTime: string;
  image: string;
  author: {
    name: string;
    role?: string;
    bio: string;
    avatar?: string;
  };
  summary: string;
  content: string[];
  pullQuote?: string;
  relatedIds?: string[];
}

export interface FaqQuestion {
  id: string;
  question: string;
  answer: string;
}

export interface FaqCategory {
  id: string;
  number: string; // e.g. "01", "02"
  title: string;
  questions: FaqQuestion[];
}

export interface SiteInfo {
  studioName: string;
  tagline: string;
  address: string;
  phone: string;
  whatsappNumber: string;
  email: string;
  hours: string;
  googleAdsId?: string;
  instagram: string;
  facebook: string;
  googleMapsEmbedUrl?: string;
  googleMapsDirectionsUrl: string;
}

export interface GuestBookingItem {
  guestIndex: number;
  treatmentId: string;
  addOnIds: string[];
}

export interface BookingFormState {
  clientName: string;
  whatsappNumber: string;
  email: string;
  preferredDate: string;
  preferredTimeSlot: string;
  guestCount: number;
  guests: GuestBookingItem[];
  specialNotes: string;
}
