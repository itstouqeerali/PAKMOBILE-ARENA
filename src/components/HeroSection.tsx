import React, { useState, useRef, useEffect, useMemo } from 'react';
import { Search, X, Flame } from 'lucide-react';
import { FilterCategory, PhoneSpec, PriceRange } from '../types';
import { PHONES_DATA } from '../data/phones';

export const PRICE_RANGES: PriceRange[] = [
  { label: 'Under Rs 25,000', min: 0, max: 25000 },
  { label: 'Rs 25,000 – 50,000', min: 25000, max: 50000 },
  { label: 'Rs 50,000 – 100,000', min: 50000, max: 100000 },
  { label: 'Above Rs 100,000', min: 100000, max: Number.MAX_SAFE_INTEGER },
];

const CATEGORY_CHIPS: Array<{ id: FilterCategory; label: string; icon: string }> = [
  { id: 'all', label: 'All Phones', icon: '📱' },
  { id: 'trending', label: 'Trending', icon: '🔥' },
  { id: 'budget', label: 'Budget (<80k)', icon: '💰' },
  { id: 'camera', label: 'Camera Kings', icon: '📸' },
  { id: 'gaming', label: 'Gaming 120Hz+', icon: '🎮' },
  { id: 'flagship', label: 'Ultra Flagships', icon: '👑' },
];

interface HeroSectionProps {
  activeFilter: FilterCategory;
  onSelectFilter: (filter: FilterCategory) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  onSelectPhone: (phone: PhoneSpec) => void;
  priceRange: PriceRange | null;
  onSelectPriceRange: (range: PriceRange | null) => void;
}

/**
 * PriceOye-style visual hero: one short headline, one big search, visual
 * "Shop by Price" chips, and a featured best-seller phone photo on the
 * right. The old duplicated mobile/desktop search blocks and long subtitle
 * paragraphs are gone.
 */
export const HeroSection: React.FC<HeroSectionProps> = ({
  activeFilter,
  onSelectFilter,
  searchQuery,
  setSearchQuery,
  onSelectPhone,
  priceRange,
  onSelectPriceRange,
}) => {
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const searchContainerRef = useRef<HTMLDivElement>(null);

  // Best-seller visual: highest-rated trending phone
  const featuredPhone = useMemo(() => {
    const trending = PHONES_DATA.filter((p) => p.tags?.includes('trending'));
    trending.sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0));
    return trending[0] ?? PHONES_DATA[0];
  }, []);

  // Live filter matches for smart search suggestions
  const filteredSuggestions =
    searchQuery.trim() === ''
      ? []
      : PHONES_DATA.filter((phone) => {
          const q = searchQuery.toLowerCase();
          return (
            phone.name.toLowerCase().includes(q) ||
            phone.brand.toLowerCase().includes(q) ||
            phone.specs.processor.toLowerCase().includes(q) ||
            phone.specs.mainCamera.toLowerCase().includes(q)
          );
        }).slice(0, 5);

  // Handle outside click to close search dropdown suggestions
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchContainerRef.current && !searchContainerRef.current.contains(event.target as Node)) {
        setIsSearchFocused(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const formatPKR = (num: number) => '₨ ' + num.toLocaleString('en-PK');

  const chipClass = (isActive: boolean) =>
    `whitespace-nowrap px-3.5 py-1.5 rounded-full text-xs md:text-sm font-medium transition-all duration-200 flex items-center gap-1.5 flex-shrink-0 cursor-pointer ${
      isActive
        ? 'bg-orange-600 text-white border border-orange-600 shadow-md shadow-orange-600/20 font-semibold'
        : 'bg-white/80 dark:bg-zinc-800/80 backdrop-blur-sm border border-gray-200/80 dark:border-zinc-700 text-gray-700 dark:text-gray-300 shadow-xs hover:border-orange-500 hover:text-orange-700 dark:hover:text-orange-400'
    }`;

  return (
    <section
      id="hero-section"
      className="relative px-4 bg-gradient-to-b from-orange-50/80 via-white to-gray-50 dark:from-orange-950/30 dark:via-zinc-950 dark:to-zinc-950 border-b border-gray-100 dark:border-zinc-800/80 transition-colors duration-200 overflow-hidden"
    >
      {/* Ambient glow */}
      <div
        aria-hidden="true"
        className="absolute top-0 right-0 w-[26rem] h-[16rem] bg-gradient-to-tr from-orange-400/15 via-amber-400/10 to-transparent dark:from-orange-500/15 dark:via-amber-500/5 dark:to-transparent rounded-full blur-3xl pointer-events-none"
      />

      <div className="relative z-10 max-w-7xl mx-auto py-6 md:py-10 grid md:grid-cols-5 gap-6 md:gap-8 items-center">
        {/* Left: headline + search + chips (min-w-0 stops the grid track
            blowing out to the chip rows' full content width on mobile) */}
        <div className="md:col-span-3 flex flex-col items-center md:items-start text-center md:text-left min-w-0">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white/80 dark:bg-zinc-900/80 backdrop-blur-sm border border-orange-200/80 dark:border-orange-800/60 mb-3 shadow-xs">
            <span className="flex h-1.5 w-1.5 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-orange-600 dark:bg-orange-500"></span>
            </span>
            <span className="text-[10px] sm:text-xs font-bold text-orange-900 dark:text-orange-300 tracking-wide">
              Live Prices · {PHONES_DATA.length} Mobiles in Pakistan
            </span>
          </div>

          <h1
            id="hero-headline"
            className="text-2xl sm:text-3xl md:text-4xl lg:text-[2.75rem] font-extrabold tracking-tight leading-tight text-gray-900 dark:text-white font-['Outfit'] mb-2"
          >
            Pakistan&apos;s <span className="text-orange-600 dark:text-orange-500">Lowest Mobile Prices</span>
          </h1>
          <p className="text-xs sm:text-sm md:text-base text-gray-500 dark:text-zinc-400 max-w-xl mb-4 leading-relaxed">
            Compare specs and find the best price for every brand.
          </p>

          {/* Single unified search with live suggestions */}
          <div ref={searchContainerRef} className="w-full max-w-2xl relative mb-4 min-w-0">
            <div className="relative flex items-center w-full bg-white dark:bg-zinc-900 rounded-2xl shadow-md shadow-orange-500/5 border border-orange-500/20 p-1.5 transition-all focus-within:ring-2 focus-within:ring-orange-500 focus-within:border-orange-500">
              <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 dark:text-zinc-500 pointer-events-none flex items-center justify-center">
                <Search
                  className={`w-4 h-4 transition-colors ${
                    isSearchFocused ? 'text-orange-600 dark:text-orange-400' : 'text-gray-400 dark:text-zinc-500'
                  }`}
                />
              </div>
              <input
                id="hero-search-input"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => setIsSearchFocused(true)}
                placeholder="Search phone, brand, processor..."
                autoComplete="off"
                className="w-full bg-transparent text-xs sm:text-sm pl-9 pr-24 py-2.5 outline-none text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-zinc-500 font-medium"
              />
              {searchQuery && (
                <button
                  id="hero-search-clear-btn"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-20 top-1/2 -translate-y-1/2 p-1 rounded-md text-gray-400 hover:text-gray-700 dark:text-zinc-400 dark:hover:text-zinc-200 hover:bg-gray-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
                  aria-label="Clear search text"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
              <button
                id="hero-search-submit-btn"
                onClick={() => {
                  if (filteredSuggestions.length > 0) {
                    onSelectPhone(filteredSuggestions[0]);
                    setIsSearchFocused(false);
                  }
                }}
                className="absolute right-1.5 top-1/2 -translate-y-1/2 bg-orange-600 hover:bg-orange-700 text-white font-semibold text-xs px-4 py-2 rounded-xl shadow-sm cursor-pointer transition-all flex-shrink-0"
              >
                <span>Search</span>
              </button>
            </div>

            {isSearchFocused && filteredSuggestions.length > 0 && (
              <div
                id="hero-search-dropdown"
                className="absolute left-0 right-0 top-full mt-1.5 bg-white dark:bg-zinc-900 rounded-xl border border-gray-200 dark:border-zinc-800 shadow-2xl overflow-hidden z-50 text-left animate-in fade-in slide-in-from-top-1 duration-150"
              >
                <div className="px-3.5 py-2 bg-gray-50 dark:bg-zinc-800/80 border-b border-gray-100 dark:border-zinc-800 flex items-center justify-between text-[11px] font-bold text-gray-500 dark:text-zinc-400 uppercase tracking-wider">
                  <span>Matching Devices ({filteredSuggestions.length})</span>
                  <span>PKR Rates</span>
                </div>
                <div className="divide-y divide-gray-100 dark:divide-zinc-800 max-h-72 overflow-y-auto">
                  {filteredSuggestions.map((phone) => (
                    <div
                      key={phone.id}
                      onClick={() => {
                        onSelectPhone(phone);
                        setIsSearchFocused(false);
                      }}
                      className="p-2.5 sm:p-3 hover:bg-orange-50/70 dark:hover:bg-zinc-800/80 transition-colors cursor-pointer flex items-center justify-between gap-3 group"
                    >
                      <div className="flex items-center gap-2.5">
                        <img
                          src={phone.image}
                          alt={phone.name}
                          className="w-9 h-9 object-contain rounded-lg bg-gray-50 dark:bg-zinc-800 p-1 border border-gray-100 dark:border-zinc-700 flex-shrink-0"
                          referrerPolicy="no-referrer"
                          onError={(e) => {
                            e.currentTarget.src =
                              'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=800&q=80';
                          }}
                        />
                        <div>
                          <div className="text-xs font-bold text-gray-900 dark:text-white group-hover:text-orange-700 dark:group-hover:text-orange-400 transition-colors">
                            {phone.name}
                          </div>
                          <div className="text-[10px] text-gray-500 dark:text-zinc-400 flex items-center gap-1.5">
                            <span>{phone.specs.processor.split('(')[0]}</span>
                            <span>•</span>
                            <span>{phone.specs.battery}</span>
                          </div>
                        </div>
                      </div>
                      <div className="text-right flex-shrink-0">
                        <div className="text-xs font-bold text-orange-700 dark:text-orange-400 font-mono">
                          {formatPKR(phone.pricePKR)}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Shop by Price chips (min-w-0: the row scrolls inside its own
              container instead of widening the page) */}
          <div className="w-full min-w-0">
            <div className="text-[11px] font-bold uppercase tracking-wider text-gray-500 dark:text-zinc-400 mb-1.5 text-left">
              Shop by Price
            </div>
            <div
              id="hero-price-ranges"
              className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1 justify-start md:flex-wrap"
            >
              <button
                id="price-range-all"
                onClick={() => onSelectPriceRange(null)}
                className={chipClass(priceRange === null)}
              >
                <span>All Prices</span>
              </button>
              {PRICE_RANGES.map((range) => (
                <button
                  key={range.label}
                  id={`price-range-${range.min}`}
                  onClick={() => onSelectPriceRange(range)}
                  className={chipClass(priceRange?.label === range.label)}
                >
                  <span>{range.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Category filter chips (min-w-0: same as above) */}
          <div className="w-full min-w-0 mt-2">
            <div
              id="hero-quick-filters"
              className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1 justify-start md:flex-wrap"
            >
              {CATEGORY_CHIPS.map((chip) => (
                <button
                  key={chip.id}
                  id={`filter-chip-${chip.id}`}
                  onClick={() => onSelectFilter(chip.id)}
                  className={chipClass(activeFilter === chip.id)}
                >
                  <span>{chip.icon}</span>
                  <span>{chip.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right: featured best-seller visual (desktop) */}
        {featuredPhone && (
          <div className="hidden md:block md:col-span-2">
            <button
              id="hero-featured-phone"
              onClick={() => onSelectPhone(featuredPhone)}
              className="group w-full relative rounded-3xl bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 shadow-lg hover:shadow-xl hover:border-orange-400 dark:hover:border-orange-500/60 transition-all overflow-hidden cursor-pointer text-left"
            >
              <div className="absolute top-3 left-3 z-10 flex items-center gap-1 px-2.5 py-1 rounded-full bg-orange-600 text-white text-[11px] font-bold shadow-md">
                <Flame className="w-3 h-3" />
                <span>Best Seller</span>
              </div>
              <div className="w-full h-64 lg:h-72 bg-gradient-to-b from-orange-50/80 to-white dark:from-orange-950/30 dark:to-zinc-900 p-6 flex items-center justify-center">
                <img
                  src={featuredPhone.image}
                  alt={featuredPhone.name}
                  className="h-full max-w-[90%] object-contain drop-shadow-lg group-hover:scale-105 transition-transform duration-300"
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    e.currentTarget.src =
                      'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=800&q=80';
                  }}
                />
              </div>
              <div className="p-4 border-t border-gray-100 dark:border-white/10">
                <div className="text-base font-bold text-gray-900 dark:text-white font-['Outfit'] group-hover:text-orange-600 dark:group-hover:text-orange-400 transition-colors line-clamp-1">
                  {featuredPhone.name}
                </div>
                <div className="flex items-baseline gap-2 mt-1">
                  <span className="text-lg font-extrabold text-orange-600 dark:text-orange-400 font-mono">
                    {formatPKR(featuredPhone.pricePKR)}
                  </span>
                  {featuredPhone.officialPricePKR && featuredPhone.officialPricePKR > featuredPhone.pricePKR && (
                    <span className="text-sm text-gray-400 dark:text-zinc-500 line-through">
                      {formatPKR(featuredPhone.officialPricePKR)}
                    </span>
                  )}
                </div>
                <div className="text-xs text-gray-500 dark:text-zinc-400 mt-1">
                  {featuredPhone.specs.ram} · {featuredPhone.specs.storage} · {featuredPhone.specs.battery}
                </div>
              </div>
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
