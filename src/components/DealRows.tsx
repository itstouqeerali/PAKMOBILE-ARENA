import React, { useMemo } from 'react';
import { PHONES_DATA } from '../data/phones';
import { PhoneSpec } from '../types';
import { Link } from 'react-router-dom';
import { PhoneCard } from './PhoneCard';

interface DealRowsProps {
  onSelectPhone: (phone: PhoneSpec) => void;
  onToggleCompare: (phone: PhoneSpec) => void;
  comparedPhoneIds: string[];
}

const parseReleaseDate = (value: string): number => {
  const t = Date.parse(value);
  return Number.isNaN(t) ? 0 : t;
};

interface DealRowProps {
  id: string;
  title: string;
  viewAllHref?: string;
  phones: PhoneSpec[];
  onSelectPhone: (phone: PhoneSpec) => void;
  onToggleCompare: (phone: PhoneSpec) => void;
  comparedPhoneIds: string[];
}

const DealRow: React.FC<DealRowProps> = ({
  id,
  title,
  viewAllHref,
  phones,
  onSelectPhone,
  onToggleCompare,
  comparedPhoneIds,
}) => {
  if (phones.length === 0) return null;
  return (
    <section id={id} aria-label={title} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
      <div className="flex items-end justify-between mb-4">
        <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-gray-900 dark:text-white font-['Outfit']">
          {title}
        </h2>
        <span className="flex items-center gap-3">
          <span className="text-xs font-bold text-orange-600 dark:text-orange-400 whitespace-nowrap">
            {phones.length} phones
          </span>
          {viewAllHref && (
            <Link
              to={viewAllHref}
              className="text-xs font-bold text-gray-700 dark:text-zinc-300 hover:text-orange-600 dark:hover:text-orange-400 whitespace-nowrap"
            >
              View all →
            </Link>
          )}
        </span>
      </div>
      {/* NO scroll snapping here at all (owner, 2026-12-05 — second report):
          snap-proximity still pulled short/slow swipes back to the row start,
          which on a real phone feels exactly like the row sticking + jolting.
          Free momentum scrolling only, like PriceOye rows. touchAction
          pan-x pan-y tells the browser the swipe IS a scroll, so it commits
          immediately instead of waiting to disambiguate the gesture.
          overscroll-x-contain stops the swipe chaining into the page. */}
      <div
        className="flex gap-4 overflow-x-auto no-scrollbar pb-2 overscroll-x-contain select-none"
        style={{ touchAction: 'pan-x pan-y' }}
      >
        {phones.map((phone) => (
          <div key={phone.id} className="w-44 sm:w-60 shrink-0">
            <PhoneCard
              cardIdPrefix="deal-card"
              phone={phone}
              onSelect={onSelectPhone}
              onToggleCompare={onToggleCompare}
              isCompared={comparedPhoneIds.includes(phone.id)}
            />
          </div>
        ))}
      </div>
    </section>
  );
};

/**
 * PriceOye-style home merchandising rows: Newly Launched, Trending Now,
 * Budget Picks and Top Deals as horizontal image-first carousels. Shown
 * only while browsing (no brand, filter, search or price range active).
 */
export const DealRows: React.FC<DealRowsProps> = ({
  onSelectPhone,
  onToggleCompare,
  comparedPhoneIds,
}) => {
  const newArrivals = useMemo(
    () =>
      [...PHONES_DATA]
        .sort((a, b) => parseReleaseDate(b.releaseDate) - parseReleaseDate(a.releaseDate))
        .slice(0, 10),
    []
  );

  const bestSellers = useMemo(
    () =>
      PHONES_DATA.filter((p) => p.tags?.includes('trending'))
        .sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0))
        .slice(0, 10),
    []
  );

  const budgetPhones = useMemo(
    () =>
      PHONES_DATA.filter((p) => p.pricePKR < 80000)
        .sort((a, b) => a.pricePKR - b.pricePKR)
        .slice(0, 10),
    []
  );

  const topDeals = useMemo(
    () =>
      PHONES_DATA.filter((p) => (p.officialPricePKR ?? 0) > p.pricePKR)
        .map((p) => ({
          phone: p,
          discount: ((p.officialPricePKR ?? 0) - p.pricePKR) / (p.officialPricePKR ?? 1),
        }))
        .sort((a, b) => b.discount - a.discount)
        .slice(0, 10)
        .map((entry) => entry.phone),
    []
  );

  return (
    <div className="space-y-0">
      <DealRow
        id="new-arrivals-row"
        title="Newly Launched"
        viewAllHref="/newly-launched"
        phones={newArrivals}
        onSelectPhone={onSelectPhone}
        onToggleCompare={onToggleCompare}
        comparedPhoneIds={comparedPhoneIds}
      />
      <DealRow
        id="best-sellers-row"
        title="Trending Now"
        viewAllHref="/trending"
        phones={bestSellers}
        onSelectPhone={onSelectPhone}
        onToggleCompare={onToggleCompare}
        comparedPhoneIds={comparedPhoneIds}
      />
      <DealRow
        id="budget-phones-row"
        title="Budget Picks"
        viewAllHref="/budget-phones"
        phones={budgetPhones}
        onSelectPhone={onSelectPhone}
        onToggleCompare={onToggleCompare}
        comparedPhoneIds={comparedPhoneIds}
      />
      <DealRow
        id="top-deals-row"
        title="Top Deals"
        viewAllHref="/top-deals"
        phones={topDeals}
        onSelectPhone={onSelectPhone}
        onToggleCompare={onToggleCompare}
        comparedPhoneIds={comparedPhoneIds}
      />
    </div>
  );
};
