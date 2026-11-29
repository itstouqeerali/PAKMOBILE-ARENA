import React from 'react';
import { Wallet, ArrowRight } from 'lucide-react';
import { PhoneSpec, PriceRange } from '../types';
import { PRICE_BANDS, phonesInBand, bandFromPrice } from '../utils/phoneHelpers';

interface PriceBandsProps {
  phones: PhoneSpec[];
  activeBand: PriceRange | null;
  onSelectBand: (band: PriceRange | null) => void;
}

/**
 * Shop by Price — the 8 PriceOye-style bands as visual tiles with the
 * phone count and the lowest price in the band. Tapping a tile filters
 * the catalog below.
 */
export const PriceBands: React.FC<PriceBandsProps> = ({ phones, activeBand, onSelectBand }) => (
  <section id="shop-by-price" aria-label="Shop by price" className="py-5 sm:py-6">
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="mb-3 flex items-end justify-between gap-3">
        <div>
          <h2 className="font-['Outfit'] text-xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-2xl">
            Shop by Price
          </h2>
          <p className="mt-0.5 text-xs text-slate-500 dark:text-zinc-400 sm:text-sm">
            Pick a budget — every price is the latest Pakistani market rate.
          </p>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-3">
        {PRICE_BANDS.map((band) => {
          const inBand = phonesInBand(phones, band);
          const isActive = activeBand?.label === band.label;
          return (
            <button
              key={band.label}
              onClick={() => onSelectBand(isActive ? null : band)}
              className={`group flex flex-col items-start gap-1 rounded-2xl border p-3 text-left transition-all sm:p-4 ${
                isActive
                  ? 'border-orange-500 bg-orange-50 shadow-md shadow-orange-600/10 dark:border-orange-500 dark:bg-orange-950/50'
                  : 'border-slate-200 bg-white shadow-sm hover:-translate-y-0.5 hover:border-orange-300 hover:shadow-md dark:border-white/10 dark:bg-zinc-900 dark:hover:border-orange-500/50'
              }`}
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-orange-100 text-orange-700 dark:bg-orange-950/70 dark:text-orange-400">
                <Wallet className="h-4 w-4" />
              </span>
              <span className="text-sm font-bold leading-tight text-slate-900 dark:text-white">{band.label}</span>
              <span className="text-[11px] font-medium text-slate-500 dark:text-zinc-400">
                {inBand.length} {inBand.length === 1 ? 'phone' : 'phones'}
                {inBand.length > 0 && ` · from ${bandFromPrice(phones, band)}`}
              </span>
              <span className="mt-0.5 flex items-center gap-1 text-[11px] font-bold text-orange-600 opacity-0 transition-opacity group-hover:opacity-100 dark:text-orange-400">
                <span>Browse</span>
                <ArrowRight className="h-3 w-3" />
              </span>
            </button>
          );
        })}
      </div>
    </div>
  </section>
);
