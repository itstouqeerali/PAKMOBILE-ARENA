import React from 'react';
import { Scale, Check, BadgePercent } from 'lucide-react';
import { PhoneSpec } from '../types';
import { formatPKR, discountPercent } from '../utils/phoneHelpers';

interface PhoneCardProps {
  phone: PhoneSpec;
  onSelect: (phone: PhoneSpec) => void;
  onToggleCompare: (phone: PhoneSpec) => void;
  isCompared: boolean;
  /** DOM id prefix — carousels reuse this card, so they use a different prefix to avoid duplicate ids. */
  cardIdPrefix?: string;
  /** Rank badge shown on Best Sellers (1-based). */
  rank?: number;
}

const PLACEHOLDER = '/images/phone-placeholder.svg';

/**
 * 2026 storefront card: big phone photo first, price right below it,
 * discount badge only when the strikethrough is genuine, short spec chips
 * that wrap instead of truncating. No ratings (none exist yet), no tax lines.
 */
export const PhoneCard: React.FC<PhoneCardProps> = ({
  phone,
  onSelect,
  onToggleCompare,
  isCompared,
  cardIdPrefix = 'phone-card',
  rank,
}) => {
  const discount = discountPercent(phone);
  const hasDiscount = discount > 0;

  const specChips: string[] = [];
  if (phone.specs.ram) specChips.push(phone.specs.ram);
  if (phone.specs.storage) specChips.push(phone.specs.storage);
  if (phone.specs.battery) specChips.push(phone.specs.battery);

  return (
    <article
      id={`${cardIdPrefix}-${phone.id}`}
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-orange-300 hover:shadow-lg hover:shadow-orange-600/10 dark:border-white/10 dark:bg-zinc-900 dark:hover:border-orange-500/50"
    >
      {/* Photo */}
      <div
        onClick={() => onSelect(phone)}
        className="relative flex h-44 cursor-pointer items-center justify-center overflow-hidden bg-gradient-to-b from-slate-50 to-orange-50/60 p-4 dark:from-white/[0.03] dark:to-orange-950/25 sm:h-52"
      >
        {typeof rank === 'number' && (
          <span className="absolute left-2.5 top-2.5 z-10 flex h-7 w-7 items-center justify-center rounded-full bg-zinc-900 text-xs font-extrabold text-white shadow-md dark:bg-orange-600">
            {rank}
          </span>
        )}
        <span className="absolute right-2.5 top-2.5 z-10 rounded-md bg-white/95 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-slate-600 shadow-sm ring-1 ring-slate-200 dark:bg-zinc-800 dark:text-zinc-300 dark:ring-white/10">
          {phone.brand}
        </span>
        {hasDiscount && (
          <span className="absolute bottom-2.5 right-2.5 z-10 flex items-center gap-1 rounded-md bg-orange-600 px-2 py-0.5 text-[10px] font-bold text-white shadow-sm">
            <BadgePercent className="h-3 w-3" />
            -{discount}%
          </span>
        )}
        <img
          src={phone.image}
          alt={phone.name}
          loading="lazy"
          className="h-36 max-w-[85%] object-contain drop-shadow-sm transition-transform duration-300 group-hover:scale-[1.06] sm:h-44"
          referrerPolicy="no-referrer"
          onError={(e) => {
            const img = e.currentTarget;
            if (img.src.endsWith('phone-placeholder.svg')) return;
            img.src = PLACEHOLDER;
          }}
        />
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col gap-2 p-3 sm:p-4">
        <h3
          onClick={() => onSelect(phone)}
          className="cursor-pointer font-['Outfit'] text-sm font-semibold leading-snug text-slate-900 transition-colors group-hover:text-orange-600 dark:text-white dark:group-hover:text-orange-400 sm:text-[15px]"
          title={phone.name}
        >
          <span className="line-clamp-2">{phone.name}</span>
        </h3>

        {/* Spec chips — wrap, never truncate */}
        <div className="flex flex-wrap gap-1">
          {specChips.map((chip) => (
            <span
              key={chip}
              className="rounded-md bg-slate-100 px-1.5 py-0.5 text-[10px] font-semibold text-slate-600 dark:bg-white/10 dark:text-zinc-300"
            >
              {chip}
            </span>
          ))}
        </div>

        {/* Price */}
        <div className="mt-auto pt-1">
          <div className="flex flex-wrap items-baseline gap-x-2">
            <span className="font-mono text-lg font-extrabold tracking-tight text-orange-600 dark:text-orange-400">
              {formatPKR(phone.pricePKR)}
            </span>
            {hasDiscount && phone.officialPricePKR && (
              <span className="text-xs text-slate-400 line-through dark:text-zinc-500">
                {formatPKR(phone.officialPricePKR)}
              </span>
            )}
          </div>
          <p className="mt-0.5 text-[10px] text-slate-400 dark:text-zinc-500">
            Daily updated market price
          </p>
        </div>

        {/* Actions */}
        <div className="mt-1 grid grid-cols-2 gap-1.5">
          <button
            id={`compare-btn-${phone.id}`}
            onClick={() => onToggleCompare(phone)}
            className={`flex items-center justify-center gap-1 rounded-lg border py-1.5 px-1 text-[11px] font-semibold transition-all sm:text-xs ${
              isCompared
                ? 'border-orange-300 bg-orange-50 text-orange-800 dark:border-orange-700/60 dark:bg-orange-950/60 dark:text-orange-300'
                : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-white/10 dark:bg-white/5 dark:text-zinc-300 dark:hover:bg-white/10'
            }`}
          >
            {isCompared ? (
              <>
                <Check className="h-3 w-3 shrink-0 text-orange-600 dark:text-orange-400" />
                <span className="truncate">Added</span>
              </>
            ) : (
              <>
                <Scale className="h-3 w-3 shrink-0 text-orange-600 dark:text-orange-400" />
                <span className="truncate">Compare</span>
              </>
            )}
          </button>
          <button
            id={`view-specs-btn-${phone.id}`}
            onClick={() => onSelect(phone)}
            className="rounded-lg bg-orange-600 py-1.5 px-1 text-[11px] font-bold text-white shadow-sm transition-all hover:bg-orange-700 sm:text-xs"
          >
            View Specs
          </button>
        </div>
      </div>
    </article>
  );
};
