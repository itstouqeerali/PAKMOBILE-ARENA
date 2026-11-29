import React from 'react';
import { BadgePercent, Scale, ArrowRight, Flame } from 'lucide-react';
import { PhoneSpec } from '../types';
import { formatPKR, discountPercent } from '../utils/phoneHelpers';

interface SpotlightProps {
  phone: PhoneSpec;
  onSelectPhone: (phone: PhoneSpec) => void;
  onToggleCompare: (phone: PhoneSpec) => void;
  isCompared: boolean;
}

const PLACEHOLDER = '/images/phone-placeholder.svg';

/**
 * "Phone of the Day" — one big editorial banner instead of a generic hero:
 * dark panel, huge photo on the right, price + discount + key specs on the
 * left. The spotlight phone is the flagship with the biggest real discount.
 */
export const Spotlight: React.FC<SpotlightProps> = ({
  phone,
  onSelectPhone,
  onToggleCompare,
  isCompared,
}) => {
  const discount = discountPercent(phone);

  return (
    <section id="spotlight" aria-label="Phone of the day" className="mx-auto max-w-7xl px-4 pt-4 sm:px-6 sm:pt-6 lg:px-8">
      <div className="relative overflow-hidden rounded-3xl bg-zinc-900 text-white shadow-lg dark:bg-zinc-900 dark:ring-1 dark:ring-white/10">
        {/* glow accents */}
        <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-orange-600/30 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-28 -left-10 h-64 w-64 rounded-full bg-orange-500/20 blur-3xl" />

        <div className="relative grid grid-cols-1 items-center gap-4 p-5 sm:grid-cols-2 sm:p-8">
          <div className="space-y-3 sm:space-y-4">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-orange-600 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
              <Flame className="h-3.5 w-3.5" />
              Phone of the Day
            </span>
            <h1 className="font-['Outfit'] text-2xl font-extrabold leading-tight tracking-tight sm:text-4xl">
              {phone.name}
            </h1>
            <p className="text-xs text-zinc-300 sm:text-sm">
              {phone.specs.processor} · {phone.specs.mainCamera} · {phone.specs.battery} battery
            </p>
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <span className="font-mono text-3xl font-extrabold tracking-tight text-orange-400 sm:text-4xl">
                {formatPKR(phone.pricePKR)}
              </span>
              {discount > 0 && phone.officialPricePKR && (
                <>
                  <span className="text-sm text-zinc-400 line-through">{formatPKR(phone.officialPricePKR)}</span>
                  <span className="flex items-center gap-1 rounded-md bg-orange-600 px-2 py-0.5 text-xs font-bold text-white">
                    <BadgePercent className="h-3.5 w-3.5" />
                    Save {discount}%
                  </span>
                </>
              )}
            </div>
            <p className="text-[11px] text-zinc-400">Daily updated Pakistani market price · 1-year brand warranty</p>
            <div className="flex flex-wrap gap-2 pt-1">
              <button
                onClick={() => onSelectPhone(phone)}
                className="flex items-center gap-1.5 rounded-xl bg-orange-600 px-4 py-2.5 text-sm font-bold text-white shadow-md transition-colors hover:bg-orange-500"
              >
                <span>View Full Specs</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                onClick={() => onToggleCompare(phone)}
                className={`flex items-center gap-1.5 rounded-xl border px-4 py-2.5 text-sm font-bold transition-colors ${
                  isCompared
                    ? 'border-orange-500 bg-orange-600/20 text-orange-300'
                    : 'border-white/25 bg-white/10 text-white hover:bg-white/20'
                }`}
              >
                <Scale className="h-4 w-4" />
                <span>{isCompared ? 'In Compare' : 'Add to Compare'}</span>
              </button>
            </div>
          </div>

          <button
            onClick={() => onSelectPhone(phone)}
            className="group relative mx-auto flex h-56 w-full max-w-xs cursor-pointer items-center justify-center sm:h-72"
            aria-label={`View ${phone.name}`}
          >
            <span className="absolute inset-x-6 bottom-2 top-6 rounded-full bg-white/5 blur-md transition-transform duration-300 group-hover:scale-105" />
            <img
              src={phone.image}
              alt={phone.name}
              className="relative max-h-full max-w-full object-contain drop-shadow-2xl transition-transform duration-300 group-hover:scale-[1.04]"
              referrerPolicy="no-referrer"
              onError={(e) => {
                const img = e.currentTarget;
                if (!img.src.endsWith('phone-placeholder.svg')) img.src = PLACEHOLDER;
              }}
            />
          </button>
        </div>
      </div>
    </section>
  );
};
