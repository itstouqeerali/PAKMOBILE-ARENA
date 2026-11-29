import React from 'react';
import { Scale, Eye, Check, ShieldCheck, Star } from 'lucide-react';
import { PhoneSpec } from '../types';
import { usePhoneReviewStats } from '../hooks/usePhoneReviewStats';

interface PhoneCardProps {
  phone: PhoneSpec;
  onSelect: (phone: PhoneSpec) => void;
  onToggleCompare: (phone: PhoneSpec) => void;
  isCompared: boolean;
  /** DOM id prefix — deal rows reuse this card, so they use a different prefix to avoid duplicate ids. */
  cardIdPrefix?: string;
}

/**
 * PriceOye-style product card: big phone photo first, price badge dominant,
 * one compact spec line. The old four-pill spec grid is gone.
 */
export const PhoneCard: React.FC<PhoneCardProps> = ({
  phone,
  onSelect,
  onToggleCompare,
  isCompared,
  cardIdPrefix = 'phone-card',
}) => {
  const { ratingDisplay, totalReviews, hasReviews } = usePhoneReviewStats(phone);

  const formatPKR = (val: number) => '₨ ' + val.toLocaleString('en-PK');

  const discountPercent =
    phone.officialPricePKR && phone.officialPricePKR > phone.pricePKR
      ? Math.round(((phone.officialPricePKR - phone.pricePKR) / phone.officialPricePKR) * 100)
      : 0;

  return (
    <div
      id={`${cardIdPrefix}-${phone.id}`}
      className="group relative flex flex-col justify-between rounded-2xl sm:rounded-3xl bg-white dark:bg-white/5 dark:backdrop-blur-xl border border-gray-200 dark:border-white/10 shadow-2xs hover:shadow-lg dark:hover:shadow-orange-950/30 hover:border-orange-300 dark:hover:border-orange-500/50 transition-all duration-300 overflow-hidden scroll-mt-24 h-full"
    >
      {/* Top badges: brand + discount / PTA */}
      <div className="absolute top-2 left-2 right-2 sm:top-3 sm:left-3 sm:right-3 z-10 flex items-center justify-between pointer-events-none gap-1">
        <span className="px-1.5 sm:px-2 py-0.5 text-[9px] sm:text-[10px] font-bold uppercase tracking-wider rounded-md sm:rounded-lg bg-white/95 dark:bg-zinc-900/90 backdrop-blur-md text-gray-700 dark:text-zinc-200 border border-gray-200 dark:border-white/10 shadow-2xs truncate">
          {phone.brand}
        </span>
        {discountPercent > 0 ? (
          <span className="px-1.5 sm:px-2 py-0.5 text-[9px] sm:text-[10px] font-bold rounded-md sm:rounded-lg bg-orange-600 text-white shadow-2xs flex-shrink-0">
            -{discountPercent}%
          </span>
        ) : (
          <span
            className={`px-1.5 sm:px-2 py-0.5 text-[9px] sm:text-[10px] font-bold uppercase tracking-wider rounded-md sm:rounded-lg backdrop-blur-md border flex items-center gap-0.5 sm:gap-1 shadow-2xs flex-shrink-0 ${
              phone.ptaTax.status.includes('Approved')
                ? 'bg-orange-50 dark:bg-orange-950/60 text-orange-800 dark:text-orange-300 border-orange-200 dark:border-orange-800/60'
                : 'bg-amber-50 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 border-amber-200 dark:border-amber-800/60'
            }`}
          >
            <ShieldCheck className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
            <span>{phone.ptaTax.status.includes('Approved') ? 'PTA' : 'Non-PTA'}</span>
          </span>
        )}
      </div>

      {/* Big image */}
      <div
        onClick={() => onSelect(phone)}
        className="relative w-full h-40 sm:h-52 bg-gradient-to-b from-gray-50/80 to-orange-50/30 dark:from-white/[0.02] dark:to-orange-950/20 p-3 sm:p-4 flex items-center justify-center cursor-pointer overflow-hidden group/img pt-8 sm:pt-10"
      >
        <img
          src={phone.image}
          alt={phone.name}
          className="h-32 sm:h-44 max-w-[85%] object-contain mx-auto drop-shadow-sm dark:drop-shadow-[0_8px_16px_rgba(0,0,0,0.5)] group-hover/img:scale-105 transition-transform duration-300"
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={(e) => {
            e.currentTarget.src =
              'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=800&q=80';
          }}
        />
        <div className="hidden sm:flex absolute inset-0 bg-orange-950/10 dark:bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-200 items-center justify-center backdrop-blur-[2px]">
          <span className="px-3 py-1.5 rounded-xl bg-white dark:bg-zinc-900 text-gray-900 dark:text-white text-xs font-bold border border-gray-200 dark:border-white/20 shadow-md flex items-center gap-1.5 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-200">
            <Eye className="w-3.5 h-3.5 text-orange-600 dark:text-orange-400" />
            <span>View Specs</span>
          </span>
        </div>
      </div>

      {/* Card content */}
      <div className="p-2.5 sm:p-4 flex-1 flex flex-col justify-between space-y-2.5 sm:space-y-3">
        <div>
          {/* Rating */}
          <div className="flex items-center gap-1 text-[10px] sm:text-xs text-gray-500 dark:text-zinc-400 mb-1">
            <Star
              className={`w-3 h-3 ${hasReviews ? 'fill-amber-400 text-amber-400' : 'text-gray-300 dark:text-zinc-600'}`}
            />
            <span className={hasReviews ? 'text-amber-500 font-bold' : 'text-gray-600 dark:text-zinc-400'}>
              {ratingDisplay}
            </span>
            <span className="text-gray-400 dark:text-zinc-500 font-normal">
              ({totalReviews} {totalReviews === 1 ? 'review' : 'reviews'})
            </span>
          </div>

          {/* Phone name */}
          <h3
            onClick={() => onSelect(phone)}
            className="text-xs sm:text-sm font-semibold text-gray-900 dark:text-white group-hover:text-orange-600 dark:group-hover:text-orange-400 transition-colors cursor-pointer line-clamp-1 font-['Outfit']"
            title={phone.name}
          >
            {phone.name}
          </h3>

          {/* One compact spec line */}
          <div className="text-[10px] sm:text-[11px] text-gray-500 dark:text-zinc-400 mt-1 truncate">
            {phone.specs.ram} · {phone.specs.storage} · {phone.specs.battery}
          </div>
        </div>

        {/* Price + actions */}
        <div className="pt-2 sm:pt-2.5 border-t border-gray-100 dark:border-white/10 space-y-2">
          <div>
            <div className="flex items-baseline gap-2 flex-wrap">
              <span className="text-base sm:text-lg font-extrabold text-orange-600 dark:text-orange-400 font-mono tracking-tight">
                {formatPKR(phone.pricePKR)}
              </span>
              {phone.officialPricePKR && phone.officialPricePKR > phone.pricePKR && (
                <span className="text-[11px] sm:text-xs text-gray-400 dark:text-zinc-500 line-through">
                  {formatPKR(phone.officialPricePKR)}
                </span>
              )}
            </div>
            <div className="text-[9px] sm:text-[10px] text-gray-500 dark:text-zinc-400 mt-0.5 truncate">
              PTA Tax:{' '}
              <span className="font-mono font-semibold text-gray-700 dark:text-zinc-300">
                {formatPKR(phone.ptaPassportTax ?? phone.ptaTax.passportTaxPKR)}
              </span>
              {(phone.isLocallyAssembled || phone.ptaTax.isLocallyAssembled) && (
                <span className="ml-1 text-[9px] text-orange-600 dark:text-orange-400 font-semibold">(Pre-paid)</span>
              )}
              {phone.ptaTax.status.includes('Approved') && (
                <span className="ml-1.5 inline-flex items-center gap-0.5 text-orange-700 dark:text-orange-400 font-semibold">
                  <ShieldCheck className="w-3 h-3" />
                  PTA Approved
                </span>
              )}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-1.5">
            <button
              id={`compare-btn-${phone.id}`}
              onClick={() => onToggleCompare(phone)}
              className={`py-1.5 px-1.5 sm:px-2 rounded-lg text-[10px] sm:text-xs font-semibold flex items-center justify-center gap-1 transition-all border ${
                isCompared
                  ? 'bg-orange-50 dark:bg-orange-950/60 text-orange-800 dark:text-orange-300 border-orange-300 dark:border-orange-700/60'
                  : 'bg-white dark:bg-white/5 text-gray-700 dark:text-zinc-300 hover:bg-gray-50 dark:hover:bg-white/10 border-gray-200 dark:border-white/10'
              }`}
              title="Compare phone"
            >
              {isCompared ? (
                <>
                  <Check className="w-3 h-3 text-orange-600 dark:text-orange-400 flex-shrink-0" />
                  <span className="truncate">Added</span>
                </>
              ) : (
                <>
                  <Scale className="w-3 h-3 text-orange-600 dark:text-orange-400 flex-shrink-0" />
                  <span className="truncate">Compare</span>
                </>
              )}
            </button>

            <button
              id={`view-specs-btn-${phone.id}`}
              onClick={() => onSelect(phone)}
              className="py-1.5 px-1.5 sm:px-2 rounded-lg bg-orange-600 hover:bg-orange-700 text-white text-[10px] sm:text-xs font-bold transition-all shadow-xs flex items-center justify-center gap-1"
            >
              <span>Specs</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
