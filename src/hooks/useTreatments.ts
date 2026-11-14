import { useMemo, useState } from 'react';
import { CATEGORY_ICONS } from '../constants/images';
import { Treatment } from '../types';

export interface CategoryDefinition {
  id: string;
  nameEn: string;
  nameId: string;
  icon: string;
  matchCategories: string[];
}

export const TREATMENT_CATEGORIES: CategoryDefinition[] = [
  {
    id: 'body-massages',
    nameEn: 'Body Massages',
    nameId: 'Pijat Tubuh',
    icon: CATEGORY_ICONS.bodyMassages,
    matchCategories: [
      'body massages',
      'full body massage',
      'specialised massage',
      'specialized massage',
      'specific area massage',
      'massage',
      'massages',
      'pijat tubuh',
      'pijat',
    ],
  },
  {
    id: 'hair-treatments',
    nameEn: 'Hair Treatments',
    nameId: 'Perawatan Rambut',
    icon: CATEGORY_ICONS.hairTreatments,
    matchCategories: ['hair treatments', 'hair treatment', 'hair', 'creambath', 'rambut'],
  },
  {
    id: 'facial-massages',
    nameEn: 'Facial Massages',
    nameId: 'Pijat Wajah',
    icon: CATEGORY_ICONS.facialMassages,
    matchCategories: ['facial massages', 'facial massage', 'facial', 'facials', 'wajah'],
  },
  {
    id: 'body-scrubs-masks',
    nameEn: 'Body Scrub & Masks',
    nameId: 'Lulur & Masker',
    icon: CATEGORY_ICONS.bodyScrubsMasks,
    matchCategories: [
      'body scrub & masks',
      'body scrubs & masks',
      'body scrub',
      'scrub',
      'lulur',
      'masker',
    ],
  },
  {
    id: 'nail-care',
    nameEn: 'Nail Care Treatments',
    nameId: 'Perawatan Kuku',
    icon: CATEGORY_ICONS.nailCare,
    matchCategories: [
      'nail care treatments',
      'nail care',
      'nail',
      'nails',
      'manicure',
      'pedicure',
      'kuku',
    ],
  },
  {
    id: 'spa-rituals',
    nameEn: 'Spa Ritual Packages',
    nameId: 'Paket Ritual Spa',
    icon: CATEGORY_ICONS.spaRituals,
    matchCategories: [
      'spa ritual packages',
      'spa ritual',
      'spa packages',
      'packages',
      'ritual',
      'paket ritual',
    ],
  },
  {
    id: 'kiddie-treatments',
    nameEn: 'Kiddie Treatments',
    nameId: 'Perawatan Anak',
    icon: CATEGORY_ICONS.kiddieTreatments,
    matchCategories: ['kiddie treatments', 'kiddie treatment', 'kiddie', 'kids', 'anak', 'anak-anak'],
  },
];

/**
 * Checks if a treatment belongs to the children/kiddie collection
 */
export function isKidsTreatment(item: Treatment): boolean {
  const cat = (item.category || '').toLowerCase();
  const subCat = (item.subCategory || '').toLowerCase();
  const title = (item.title || '').toLowerCase();
  const id = (item.id || '').toLowerCase();

  return (
    cat.includes('kid') ||
    cat.includes('anak') ||
    title.includes('kid') ||
    title.includes('anak') ||
    id.includes('kiddie') ||
    subCat.includes('kid') ||
    subCat.includes('anak')
  );
}

export function useTreatments(treatments: Treatment[], initialCategoryId = 'body-massages') {
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>(initialCategoryId);

  const filteredTreatments = useMemo(() => {
    const currentCat = TREATMENT_CATEGORIES.find((c) => c.id === selectedCategoryId);
    if (!currentCat) return treatments;

    return treatments.filter((item) => {
      const isKid = isKidsTreatment(item);

      // Kiddie Treatments tab only shows kids treatments
      if (selectedCategoryId === 'kiddie-treatments') {
        return isKid;
      }

      // Adult categories strictly exclude kids treatments
      if (isKid) {
        return false;
      }

      const itemCat = (item.category || '').toLowerCase().trim();
      const itemSubCat = (item.subCategory || '').toLowerCase().trim();
      const itemTitle = (item.title || '').toLowerCase().trim();

      return currentCat.matchCategories.some((pattern) => {
        return (
          itemCat.includes(pattern) ||
          itemSubCat.includes(pattern) ||
          itemTitle.includes(pattern)
        );
      });
    });
  }, [treatments, selectedCategoryId]);

  const favourites = useMemo(() => {
    return treatments.filter((t) => t.isFavourite && !isKidsTreatment(t)).slice(0, 4);
  }, [treatments]);

  return {
    categories: TREATMENT_CATEGORIES,
    selectedCategoryId,
    setSelectedCategoryId,
    filteredTreatments,
    favourites,
  };
}
