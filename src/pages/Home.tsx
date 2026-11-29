import React, { useState } from 'react';
import { HeroSection } from '../components/HeroSection';
import { BrandTiles } from '../components/BrandTiles';
import { DealRows } from '../components/DealRows';
import { PhoneGridShowcase } from '../components/PhoneGridShowcase';
import { FilterCategory, PhoneSpec, PriceRange } from '../types';
import { phones } from '../data/phones';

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
}

/**
 * PriceOye-style home: visual hero with search + Shop by Price, brand tiles,
 * New Arrivals / Best Sellers / Top Deals carousels, then the full catalog.
 * The merchandising sections only show while browsing (no brand, filter,
 * search or price range active).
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
}) => {
  const [priceRange, setPriceRange] = useState<PriceRange | null>(null);

  const isBrowsing =
    (!selectedBrand || selectedBrand === 'all') &&
    activeFilter === 'all' &&
    searchQuery.trim() === '' &&
    priceRange === null;

  const handleResetFilters = () => {
    onResetFilters();
    setPriceRange(null);
  };

  return (
    <div>
      {/* Visual hero with search & Shop by Price — hidden on brand pages */}
      {(!selectedBrand || selectedBrand === 'all') && (
        <HeroSection
          activeFilter={activeFilter}
          onSelectFilter={(f) => {
            setActiveFilter(f);
            setSelectedBrand(null);
          }}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          onSelectPhone={onSelectPhone}
          priceRange={priceRange}
          onSelectPriceRange={setPriceRange}
        />
      )}

      {/* Shop by Brand tiles + deal carousels — browse mode only */}
      {isBrowsing && <BrandTiles onSelectBrand={setSelectedBrand} />}
      {isBrowsing && (
        <DealRows
          onSelectPhone={onSelectPhone}
          onToggleCompare={onToggleCompare}
          comparedPhoneIds={comparedPhoneIds}
        />
      )}

      {/* Full catalog */}
      <PhoneGridShowcase
        phones={phones}
        activeFilter={activeFilter}
        searchQuery={searchQuery}
        selectedBrand={selectedBrand}
        priceRange={priceRange}
        onClearPriceRange={() => setPriceRange(null)}
        onResetFilters={handleResetFilters}
        onSelectPhone={onSelectPhone}
        onToggleCompare={onToggleCompare}
        comparedPhoneIds={comparedPhoneIds}
      />
    </div>
  );
};

export default Home;
