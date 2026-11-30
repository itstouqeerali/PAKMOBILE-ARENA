import React, { useState, useMemo } from 'react';
import { PhoneSpec } from '../types';
import { PHONES_DATA, BRANDS } from '../data/phones';
import { PhoneCard } from './PhoneCard';
import { ArrowLeft, ArrowUpDown, Smartphone } from 'lucide-react';
import { getEffectivePhoneRating } from '../hooks/usePhoneReviewStats';

interface BrandPageProps {
  brandName: string;
  onBack: () => void;
  onSelectPhone: (phone: PhoneSpec) => void;
  onToggleCompare: (phone: PhoneSpec) => void;
  comparedPhoneIds: string[];
}

export const BrandPage: React.FC<BrandPageProps> = ({
  brandName,
  onBack,
  onSelectPhone,
  onToggleCompare,
  comparedPhoneIds,
}) => {
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc' | 'rating'>('featured');

  // Filter phones exclusively for this brand
  const brandPhones = useMemo(() => {
    return PHONES_DATA.filter(
      (phone) => phone.brand.toLowerCase() === brandName.toLowerCase()
    );
  }, [brandName]);

  // Match brand metadata
  const brandMeta = BRANDS.find(
    (b) => b.name.toLowerCase() === brandName.toLowerCase()
  );

  // Strict Immutable Sort
  const sortedPhones = useMemo(() => {
    const result = [...brandPhones];
    switch (sortBy) {
      case 'price-asc':
        return result.sort((a, b) => (a.pricePKR ?? a.price ?? 0) - (b.pricePKR ?? b.price ?? 0));
      case 'price-desc':
        return result.sort((a, b) => (b.pricePKR ?? b.price ?? 0) - (a.pricePKR ?? a.price ?? 0));
      case 'rating':
        return result.sort((a, b) => getEffectivePhoneRating(b) - getEffectivePhoneRating(a));
      case 'featured':
      default: {
        const flagships = result.filter((phone) => (phone.pricePKR ?? phone.price ?? 0) >= 300000);
        const standardPhones = result.filter((phone) => (phone.pricePKR ?? phone.price ?? 0) < 300000);
        return [...flagships, ...[...standardPhones].reverse()];
      }
    }
  }, [brandPhones, sortBy]);

  return (
    <div id="brand-page" className="min-h-screen bg-gray-50 dark:bg-zinc-950 text-gray-900 dark:text-zinc-100 pb-20 transition-colors duration-200">
      
      {/* Top Breadcrumb Header Bar (Static, non-sticky) */}
      <div className="relative w-full py-3 sm:py-3.5 mb-4 bg-transparent border-b border-gray-100 dark:border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-2.5 sm:gap-4">
          <div className="flex items-center gap-2 text-xs sm:text-sm text-gray-500 dark:text-zinc-400 min-w-0">
            {/* Mobile Back Button: Minimal square icon */}
            <button
              id="brand-back-btn-mobile"
              onClick={onBack}
              className="md:hidden p-2.5 rounded-xl border border-gray-200 dark:border-zinc-700 bg-gray-50/80 dark:bg-zinc-800/80 text-gray-700 dark:text-gray-200 shadow-sm active:scale-95 transition-all cursor-pointer flex-shrink-0"
              title="Back to All Phones"
              aria-label="Back to All Phones"
            >
              <ArrowLeft className="w-4 h-4 text-gray-700 dark:text-zinc-200" />
            </button>

            {/* Desktop Back Button: Full pill */}
            <button
              id="brand-back-btn-desktop"
              onClick={onBack}
              className="hidden md:inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-gray-200 dark:border-zinc-700 bg-gray-50 dark:bg-zinc-800 text-xs font-semibold text-gray-700 dark:text-gray-200 shadow-sm hover:bg-gray-100 dark:hover:bg-zinc-700 transition-colors flex-shrink-0 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4 text-orange-600 dark:text-orange-400" />
              <span>Back to All Phones</span>
            </button>

            <span className="text-gray-300 dark:text-zinc-700 hidden sm:inline">/</span>
            <span className="text-gray-400 dark:text-zinc-500 text-xs font-medium hidden sm:inline">Brands</span>
            <span className="text-gray-300 dark:text-zinc-700">/</span>
            <span className="font-bold text-gray-900 dark:text-white text-xs sm:text-sm truncate">{brandName}</span>
          </div>

          <div className="flex items-center flex-shrink-0">
            <span className="text-[11px] sm:text-xs font-bold text-orange-800 dark:text-orange-300 bg-orange-50 dark:bg-orange-950/60 px-3 py-1 sm:py-1.5 rounded-full border border-orange-200 dark:border-orange-800/60 whitespace-nowrap shadow-2xs">
              {sortedPhones.length} Official Models
            </span>
          </div>
        </div>
      </div>

      {/* Short header: brand name + model count + sort — no intro text.
          Users check specs and prices; the old hero paragraph + warranty
          card pushed the cards below the fold. */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-5 sm:pt-6">

        <div className="flex flex-wrap items-end justify-between gap-3 pb-5 mb-6 border-b border-gray-200 dark:border-white/10">
          <div className="flex items-center gap-2.5 flex-wrap">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 dark:text-white font-['Outfit'] tracking-tight">
              {brandName} Smartphones
            </h1>
            <span className="inline-flex items-center gap-1 whitespace-nowrap px-2.5 py-0.5 rounded-full text-[11px] font-bold font-mono bg-orange-50 dark:bg-orange-950/60 text-orange-800 dark:text-orange-300 border border-orange-200/80 dark:border-orange-800/60 shadow-2xs">
              <span>{sortedPhones.length}</span>
              <span>models</span>
            </span>
          </div>

          <div className="flex items-center gap-2">
            <label htmlFor="brand-sort-select" className="text-xs font-bold text-gray-500 dark:text-zinc-400 flex items-center gap-1">
              <ArrowUpDown className="w-3.5 h-3.5 text-gray-400 dark:text-zinc-500" />
              <span>Sort:</span>
            </label>
            <select
              id="brand-sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="bg-white dark:bg-zinc-900 border border-gray-200 dark:border-white/10 text-xs font-bold text-gray-800 dark:text-zinc-200 rounded-xl px-3.5 py-2 focus:outline-none focus:border-orange-600 dark:focus:border-orange-500 shadow-2xs cursor-pointer"
            >
              <option value="featured">Featured & Trending</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
            </select>
          </div>
        </div>

        {/* Phones Grid */}
        {sortedPhones.length === 0 ? (
          <div className="p-12 text-center rounded-3xl bg-white dark:bg-white/5 dark:backdrop-blur-xl border border-gray-200 dark:border-white/10 shadow-sm dark:shadow-2xl max-w-lg mx-auto">
            <Smartphone className="w-12 h-12 text-gray-400 dark:text-zinc-500 mx-auto mb-3" />
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1">No Models Found for {brandName}</h3>
            <p className="text-xs text-gray-500 dark:text-zinc-400 mb-6">
              There are currently no active models listed under this brand.
            </p>
            <button
              onClick={onBack}
              className="px-5 py-2.5 rounded-xl bg-orange-600 text-white text-xs font-bold hover:bg-orange-700 transition-all shadow-xs"
            >
              Browse All Brands
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6">
            {sortedPhones.map((phone) => (
              <PhoneCard
                key={phone.id}
                phone={phone}
                onSelect={onSelectPhone}
                onToggleCompare={onToggleCompare}
                isCompared={comparedPhoneIds.includes(phone.id)}
              />
            ))}
          </div>
        )}

      </div>
    </div>
  );
};
