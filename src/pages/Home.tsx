import React, { useMemo, useState } from 'react';
import { FilterCategory, PhoneSpec, PriceRange } from '../types';
import { phones } from '../data/phones';
import { Spotlight } from '../components/Spotlight';
import { SectionCarousel } from '../components/SectionCarousel';
import { PhoneCard } from '../components/PhoneCard';
import { PriceBands } from '../components/PriceBands';
import { BrandGrid } from '../components/BrandGrid';
import { TrustBar } from '../components/TrustBar';
import { NewsTeaser } from '../components/NewsTeaser';
import { CatalogGrid } from '../components/CatalogGrid';
import { bestSellers, latestPhones, dealPhones, spotlightPhone } from '../utils/phoneHelpers';

export interface HomeProps {
  activeFilter: FilterCategory;
  setActiveFilter: (filter: FilterCategory) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  selectedBrand: string | null;
  setSelectedBrand: (brand: string | null) => void;
  onResetFilters: () => void;
  onSelectPhone: (phone: PhoneSpec) => void;
  onToggleCompare: (phone: PhoneSpec) => void;
  comparedPhoneIds: string[];
  onNavigateToNews: () => void;
  onSelectArticle: (slug: string) => void;
}

/**
 * 2026 storefront homepage — a genuinely new composition, not the old
 * hero + tiles + rows:
 *   Spotlight banner → Best Sellers (ranked carousel) → Shop by Price →
 *   Shop by Brand → Latest Phones → Craziest Deals → per-brand deal rows →
 *   Trust bar → News teaser → full catalog with filters.
 * The merchandising sections only show while browsing (no brand, filter,
 * search or price range active); filtering jumps straight to the catalog.
 */
export const Home: React.FC<HomeProps> = ({
  activeFilter,
  setActiveFilter,
  searchQuery,
  setSearchQuery,
  selectedBrand,
  setSelectedBrand,
  onResetFilters,
  onSelectPhone,
  onToggleCompare,
  comparedPhoneIds,
  onNavigateToNews,
  onSelectArticle,
}) => {
  const [priceRange, setPriceRange] = useState<PriceRange | null>(null);

  const isBrowsing =
    (!selectedBrand || selectedBrand === 'all') &&
    activeFilter === 'all' &&
    searchQuery.trim() === '' &&
    priceRange === null;

  const spotlight = useMemo(() => spotlightPhone(phones), []);
  const sellers = useMemo(() => bestSellers(phones, 10), []);
  const latest = useMemo(() => latestPhones(phones, 6), []);
  const deals = useMemo(() => dealPhones(phones, 10), []);
  const samsungDeals = useMemo(
    () => dealPhones(phones.filter((p) => p.brand === 'Samsung'), 6),
    []
  );
  const xiaomiDeals = useMemo(
    () => dealPhones(phones.filter((p) => p.brand === 'Xiaomi'), 6),
    []
  );

  const handleResetFilters = () => {
    onResetFilters();
    setPriceRange(null);
  };

  const viewAllDeals = () => {
    setActiveFilter('all');
    setSelectedBrand(null);
    setSearchQuery('');
    setPriceRange(null);
    document.getElementById('all-smartphones')?.scrollIntoView({ behavior: 'smooth' });
  };

  const carouselCard = (phone: PhoneSpec, prefix: string, rank?: number) => (
    <div key={phone.id} className="w-[168px] shrink-0 snap-start sm:w-[216px]">
      <PhoneCard
        phone={phone}
        onSelect={onSelectPhone}
        onToggleCompare={onToggleCompare}
        isCompared={comparedPhoneIds.includes(phone.id)}
        cardIdPrefix={prefix}
        rank={rank}
      />
    </div>
  );

  return (
    <div>
      {isBrowsing && (
        <Spotlight
          phone={spotlight}
          onSelectPhone={onSelectPhone}
          onToggleCompare={onToggleCompare}
          isCompared={comparedPhoneIds.includes(spotlight.id)}
        />
      )}

      {isBrowsing && (
        <SectionCarousel
          id="best-sellers"
          title="Best Sellers"
          subtitle="The phones Pakistan is buying right now."
          onViewAll={viewAllDeals}
        >
          {sellers.map((phone, i) => carouselCard(phone, 'best-seller', i + 1))}
        </SectionCarousel>
      )}

      {isBrowsing && <PriceBands phones={phones} activeBand={priceRange} onSelectBand={setPriceRange} />}

      {isBrowsing && <BrandGrid onSelectBrand={setSelectedBrand} />}

      {isBrowsing && (
        <section id="latest-phones" aria-label="Latest phones" className="py-5 sm:py-6">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-3">
              <h2 className="font-['Outfit'] text-xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-2xl">
                Latest Phones
              </h2>
              <p className="mt-0.5 text-xs text-slate-500 dark:text-zinc-400 sm:text-sm">
                Fresh arrivals, newest first.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
              {latest.map((phone) => (
                <PhoneCard
                  key={phone.id}
                  phone={phone}
                  onSelect={onSelectPhone}
                  onToggleCompare={onToggleCompare}
                  isCompared={comparedPhoneIds.includes(phone.id)}
                  cardIdPrefix="latest"
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {isBrowsing && deals.length > 0 && (
        <SectionCarousel
          id="craziest-deals"
          title="Craziest Deals"
          subtitle="Real discounts only — genuine price drops, updated daily."
          onViewAll={viewAllDeals}
        >
          {deals.map((phone) => carouselCard(phone, 'deal'))}
        </SectionCarousel>
      )}

      {isBrowsing && samsungDeals.length > 0 && (
        <SectionCarousel
          id="top-deals-samsung"
          title="Top Deals in Samsung"
          subtitle="Biggest savings across the Galaxy lineup."
        >
          {samsungDeals.map((phone) => carouselCard(phone, 'samsung-deal'))}
        </SectionCarousel>
      )}

      {isBrowsing && xiaomiDeals.length > 0 && (
        <SectionCarousel
          id="top-deals-xiaomi"
          title="Top Deals in Xiaomi"
          subtitle="Biggest savings across Redmi and Xiaomi phones."
        >
          {xiaomiDeals.map((phone) => carouselCard(phone, 'xiaomi-deal'))}
        </SectionCarousel>
      )}

      {isBrowsing && <TrustBar />}

      {isBrowsing && <NewsTeaser onNavigateToNews={onNavigateToNews} onSelectArticle={onSelectArticle} />}

      {/* Full catalog — always visible, filters apply here */}
      <CatalogGrid
        phones={phones}
        searchQuery={searchQuery}
        activeFilter={activeFilter}
        setActiveFilter={setActiveFilter}
        selectedBrand={selectedBrand}
        setSelectedBrand={setSelectedBrand}
        priceRange={priceRange}
        setPriceRange={setPriceRange}
        onResetFilters={handleResetFilters}
        onSelectPhone={onSelectPhone}
        onToggleCompare={onToggleCompare}
        comparedPhoneIds={comparedPhoneIds}
      />
    </div>
  );
};

export default Home;
