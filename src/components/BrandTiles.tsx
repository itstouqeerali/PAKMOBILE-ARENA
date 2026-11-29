import React from 'react';
import { BRANDS, PHONES_DATA } from '../data/phones';

interface BrandTilesProps {
  onSelectBrand: (brand: string) => void;
}

/**
 * PriceOye-style "Shop by Brand" section: visual tiles with a real phone
 * photo per brand, brand name and model count. No text lists.
 */
export const BrandTiles: React.FC<BrandTilesProps> = ({ onSelectBrand }) => {
  const brands = BRANDS.filter((b) => b.count > 0);

  return (
    <section id="shop-by-brand" aria-label="Shop by brand" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
      <div className="flex items-end justify-between mb-4">
        <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-gray-900 dark:text-white font-['Outfit']">
          Shop by Brand
        </h2>
      </div>

      <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-6 gap-3">
        {brands.map((brand) => {
          const representative = PHONES_DATA.find(
            (p) => p.brand.toLowerCase() === brand.name.toLowerCase()
          );
          return (
            <button
              key={brand.slug}
              id={`brand-tile-${brand.slug}`}
              onClick={() => onSelectBrand(brand.name)}
              className="group flex flex-col items-center gap-1.5 rounded-2xl bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 px-2 py-4 shadow-xs hover:shadow-lg hover:border-orange-400 dark:hover:border-orange-500/60 transition-all cursor-pointer"
            >
              {representative ? (
                <img
                  src={representative.image}
                  alt={brand.name}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="h-16 w-16 sm:h-20 sm:w-20 object-contain group-hover:scale-105 transition-transform duration-300"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                  }}
                />
              ) : (
                <span className="h-16 w-16 sm:h-20 sm:w-20 flex items-center justify-center rounded-xl bg-orange-50 dark:bg-orange-950/50 text-orange-600 dark:text-orange-400 text-xl font-extrabold font-['Outfit']">
                  {brand.logoText.slice(0, 1)}
                </span>
              )}
              <span className="text-xs sm:text-sm font-bold text-gray-900 dark:text-white group-hover:text-orange-600 dark:group-hover:text-orange-400 transition-colors">
                {brand.name}
              </span>
              <span className="text-[11px] text-gray-500 dark:text-zinc-400">
                {brand.count} {brand.count === 1 ? 'model' : 'models'}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
};
