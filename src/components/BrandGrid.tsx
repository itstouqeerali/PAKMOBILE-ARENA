import React from 'react';
import { ChevronRight } from 'lucide-react';
import { BRANDS, PHONES_DATA } from '../data/phones';
import { brandMinPrice } from '../utils/phoneHelpers';

interface BrandGridProps {
  onSelectBrand: (brand: string) => void;
}

/**
 * Shop by Brand — one tile per brand with its model count and the lowest
 * price in the lineup. Tapping a tile opens the brand page.
 */
export const BrandGrid: React.FC<BrandGridProps> = ({ onSelectBrand }) => {
  const brands = BRANDS.filter((b) => b.count > 0);

  return (
    <section id="shop-by-brand" aria-label="Shop by brand" className="py-5 sm:py-6">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-3">
          <h2 className="font-['Outfit'] text-xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-2xl">
            Shop by Brand
          </h2>
          <p className="mt-0.5 text-xs text-slate-500 dark:text-zinc-400 sm:text-sm">
            Official lineups from every major brand in Pakistan.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3 lg:grid-cols-4">
          {brands.map((brand) => {
            const min = brandMinPrice(PHONES_DATA, brand.name);
            return (
              <button
                key={brand.slug}
                onClick={() => onSelectBrand(brand.name)}
                className="group flex items-center justify-between gap-2 rounded-2xl border border-slate-200 bg-white p-3 text-left shadow-sm transition-all hover:-translate-y-0.5 hover:border-orange-300 hover:shadow-md sm:p-4 dark:border-white/10 dark:bg-zinc-900 dark:hover:border-orange-500/50"
              >
                <span className="min-w-0">
                  <span className="block truncate font-['Outfit'] text-base font-extrabold tracking-wide text-slate-900 dark:text-white sm:text-lg">
                    {brand.logoText}
                  </span>
                  <span className="mt-0.5 block text-[11px] font-medium text-slate-500 dark:text-zinc-400">
                    {brand.count} {brand.count === 1 ? 'model' : 'models'}
                    {min > 0 && ` · from ₨ ${min.toLocaleString('en-PK')}`}
                  </span>
                </span>
                <ChevronRight className="h-4 w-4 shrink-0 text-slate-300 transition-all group-hover:translate-x-0.5 group-hover:text-orange-600 dark:text-zinc-600" />
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
