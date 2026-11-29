import React, { useMemo, useState } from 'react';
import { SearchX, RotateCcw, ArrowUpDown } from 'lucide-react';
import { FilterCategory, PhoneSpec, PriceRange } from '../types';
import { PhoneCard } from './PhoneCard';
import { PRICE_BANDS, phonesInBand } from '../utils/phoneHelpers';
import { filterPhonesByCategory } from '../utils/filterUtils';

export type CatalogSort = 'featured' | 'price-asc' | 'price-desc' | 'newest' | 'name';

interface CatalogGridProps {
  phones: PhoneSpec[];
  searchQuery: string;
  activeFilter: FilterCategory;
  setActiveFilter: (f: FilterCategory) => void;
  selectedBrand: string | null;
  setSelectedBrand: (b: string | null) => void;
  priceRange: PriceRange | null;
  setPriceRange: (r: PriceRange | null) => void;
  onResetFilters: () => void;
  onSelectPhone: (phone: PhoneSpec) => void;
  onToggleCompare: (phone: PhoneSpec) => void;
  comparedPhoneIds: string[];
}

const CATEGORY_CHIPS: Array<{ id: FilterCategory; label: string }> = [
  { id: 'all', label: 'All Phones' },
  { id: 'trending', label: 'Trending' },
  { id: 'flagship', label: 'Flagship' },
  { id: 'budget', label: 'Budget' },
  { id: 'camera', label: 'Camera' },
  { id: 'gaming', label: 'Gaming' },
];

const SORTS: Array<{ id: CatalogSort; label: string }> = [
  { id: 'featured', label: 'Featured' },
  { id: 'price-asc', label: 'Price: Low to High' },
  { id: 'price-desc', label: 'Price: High to Low' },
  { id: 'newest', label: 'Newest First' },
  { id: 'name', label: 'Name A–Z' },
];

/**
 * Full catalog grid — the bottom of the homepage. Filters (category chips,
 * brand, price band, sort) combine with the header search. Mobile-first:
 * 2 columns on phones, up to 5 on wide desktop.
 */
export const CatalogGrid: React.FC<CatalogGridProps> = ({
  phones,
  searchQuery,
  activeFilter,
  setActiveFilter,
  selectedBrand,
  setSelectedBrand,
  priceRange,
  setPriceRange,
  onResetFilters,
  onSelectPhone,
  onToggleCompare,
  comparedPhoneIds,
}) => {
  const [sort, setSort] = useState<CatalogSort>('featured');

  const brands = useMemo(() => {
    const seen = new Map<string, number>();
    phones.forEach((p) => seen.set(p.brand, (seen.get(p.brand) ?? 0) + 1));
    return [...seen.entries()].sort((a, b) => b[1] - a[1]).map(([name]) => name);
  }, [phones]);

  const filtered = useMemo(() => {
    let list = filterPhonesByCategory(phones, activeFilter);
    if (selectedBrand && selectedBrand !== 'all') {
      list = list.filter((p) => p.brand.toLowerCase() === selectedBrand.toLowerCase());
    }
    if (priceRange) list = phonesInBand(list, priceRange);
    const q = searchQuery.trim().toLowerCase();
    if (q) {
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.model.toLowerCase().includes(q) ||
          p.specs.processor.toLowerCase().includes(q)
      );
    }
    const sorted = [...list];
    switch (sort) {
      case 'price-asc':
        sorted.sort((a, b) => a.pricePKR - b.pricePKR);
        break;
      case 'price-desc':
        sorted.sort((a, b) => b.pricePKR - a.pricePKR);
        break;
      case 'newest':
        sorted.sort((a, b) => b.releaseDate.localeCompare(a.releaseDate));
        break;
      case 'name':
        sorted.sort((a, b) => a.name.localeCompare(b.name));
        break;
      default:
        break;
    }
    return sorted;
  }, [phones, activeFilter, selectedBrand, priceRange, searchQuery, sort]);

  const hasActiveFilters =
    activeFilter !== 'all' ||
    (selectedBrand !== null && selectedBrand !== 'all') ||
    priceRange !== null ||
    searchQuery.trim() !== '';

  return (
    <section id="all-smartphones" aria-label="All smartphones" className="py-5 sm:py-6">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-3 flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 className="font-['Outfit'] text-xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-2xl">
              All Smartphones
            </h2>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-zinc-400 sm:text-sm">
              {filtered.length} {filtered.length === 1 ? 'phone' : 'phones'}
              {searchQuery.trim() && (
                <>
                  {' '}
                  for “<span className="font-semibold text-slate-700 dark:text-zinc-200">{searchQuery.trim()}</span>”
                </>
              )}
            </p>
          </div>
          {hasActiveFilters && (
            <button
              onClick={() => {
                onResetFilters();
                setPriceRange(null);
              }}
              className="flex items-center gap-1 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-600 transition-colors hover:border-orange-300 hover:text-orange-700 dark:border-white/10 dark:bg-white/5 dark:text-zinc-300"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Clear filters
            </button>
          )}
        </div>

        {/* Filter bar */}
        <div className="mb-4 space-y-2.5">
          <div className="no-scrollbar flex gap-1.5 overflow-x-auto pb-0.5">
            {CATEGORY_CHIPS.map((chip) => {
              const active = activeFilter === chip.id;
              return (
                <button
                  key={chip.id}
                  onClick={() => setActiveFilter(chip.id)}
                  className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors ${
                    active
                      ? 'bg-orange-600 text-white shadow-sm'
                      : 'border border-slate-200 bg-white text-slate-700 hover:border-orange-300 hover:text-orange-700 dark:border-white/10 dark:bg-white/5 dark:text-zinc-300'
                  }`}
                >
                  {chip.label}
                </button>
              );
            })}
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <select
              aria-label="Filter by brand"
              value={selectedBrand ?? 'all'}
              onChange={(e) => setSelectedBrand(e.target.value === 'all' ? null : e.target.value)}
              className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 outline-none focus:border-orange-500 dark:border-white/10 dark:bg-zinc-900 dark:text-zinc-200"
            >
              <option value="all">All Brands</option>
              {brands.map((b) => (
                <option key={b} value={b}>
                  {b}
                </option>
              ))}
            </select>
            <select
              aria-label="Filter by price"
              value={priceRange?.label ?? 'all'}
              onChange={(e) => {
                const band = PRICE_BANDS.find((b) => b.label === e.target.value) ?? null;
                setPriceRange(band);
              }}
              className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 outline-none focus:border-orange-500 dark:border-white/10 dark:bg-zinc-900 dark:text-zinc-200"
            >
              <option value="all">All Prices</option>
              {PRICE_BANDS.map((b) => (
                <option key={b.label} value={b.label}>
                  {b.label}
                </option>
              ))}
            </select>
            <label className="flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 dark:border-white/10 dark:bg-zinc-900 dark:text-zinc-200">
              <ArrowUpDown className="h-3.5 w-3.5 text-orange-600 dark:text-orange-400" />
              <select
                aria-label="Sort phones"
                value={sort}
                onChange={(e) => setSort(e.target.value as CatalogSort)}
                className="bg-transparent text-xs font-semibold outline-none dark:bg-zinc-900"
              >
                {SORTS.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.label}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>

        {/* Grid */}
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center gap-3 rounded-2xl border border-dashed border-slate-300 bg-white px-4 py-14 text-center dark:border-white/10 dark:bg-zinc-900">
            <SearchX className="h-10 w-10 text-slate-300 dark:text-zinc-600" />
            <div>
              <h3 className="font-['Outfit'] text-lg font-bold text-slate-900 dark:text-white">No phones found</h3>
              <p className="mt-1 text-sm text-slate-500 dark:text-zinc-400">
                Try a different search or clear the filters to see the full catalog.
              </p>
            </div>
            <button
              onClick={() => {
                onResetFilters();
                setPriceRange(null);
              }}
              className="rounded-xl bg-orange-600 px-4 py-2 text-sm font-bold text-white hover:bg-orange-700"
            >
              Show All Phones
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 xl:grid-cols-5">
            {filtered.map((phone) => (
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
    </section>
  );
};
