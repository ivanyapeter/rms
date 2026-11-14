import React from 'react';
import { CategorySelector } from '../components/CategorySelector';
import { FadeUpGrid } from '../components/motion/FadeUpGrid';
import { PageHeroHeader } from '../components/PageHeroHeader';
import { SEO } from '../components/SEO';
import { TreatmentCard } from '../components/TreatmentCard';
import { useLanguage } from '../context/LanguageContext';
import { useTreatments } from '../hooks/useTreatments';
import { Treatment } from '../types';

interface TreatmentsViewProps {
  treatments: Treatment[];
  onNavigate: (view: string, detailId?: string) => void;
  onBookTreatment: (treatmentId: string) => void;
}

export const TreatmentsView: React.FC<TreatmentsViewProps> = ({
  treatments,
  onNavigate,
  onBookTreatment,
}) => {
  const { language, t } = useLanguage();
  const { categories, selectedCategoryId, setSelectedCategoryId, filteredTreatments } =
    useTreatments(treatments);

  return (
    <div className="min-h-screen pb-20">
      <SEO
        title="Spa Treatment Menu & Pricing"
        description="Explore our menu of Balinese massages, Body Revive rituals, facials, and reflexology with transparent pricing in Seminyak Bali."
      />

      {/* Flush Hero Header Banner (starts right at top of viewport) */}
      <PageHeroHeader
        title={t('treatments.title')}
        subtitle={t('treatments.subtitle')}
        kicker={language === 'id' ? 'MENU & PERAWATAN · SEMINYAK' : 'TREATMENT MENU & WELLNESS · BALI'}
        image="https://res.cloudinary.com/dnnrll6sl/image/upload/v1672125532/Re%20Day%20Spa%20Website/inner-hero_mqo59j.jpg"
      />

      <div className="max-w-7xl mx-auto px-3 sm:px-6 md:px-12">
        {/* ================= 7 ILLUSTRATED CATEGORIES SELECTOR BAR ================= */}
        <CategorySelector
          categories={categories}
          selectedCategoryId={selectedCategoryId}
          onSelectCategory={setSelectedCategoryId}
        />

        {/* ================= COMPACT TREATMENT CARDS GRID ================= */}
        {/* Mobile: 2 columns side-by-side with compact cards to eliminate vertical scroll fatigue */}
        <FadeUpGrid
          key={selectedCategoryId}
          columns={4}
          className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4 md:gap-6"
        >
          {filteredTreatments.map((treatment) => (
            <TreatmentCard
              key={treatment.id}
              treatment={treatment}
              onSelect={(slug) => onNavigate('treatment-detail', slug)}
              onBook={onBookTreatment}
            />
          ))}
        </FadeUpGrid>
      </div>
    </div>
  );
};
