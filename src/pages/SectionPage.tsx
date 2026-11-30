import React from 'react';
import { Link } from 'react-router-dom';
import { SECTIONS, getSectionPhones } from '../data/sections';
import { PhoneSpec } from '../types';
import { PhoneCard } from '../components/PhoneCard';

interface SectionPageProps {
  slug: string;
  onGoBack: () => void;
  onSelectPhone: (phone: PhoneSpec) => void;
  onToggleCompare: (phone: PhoneSpec) => void;
  comparedPhoneIds: string[];
}

/**
 * A home section as its own shareable page (e.g. /newly-launched,
 * /trending, /budget-phones, /top-deals, /all-mobiles). Same card grid
 * style as the home carousels, full list instead of 10.
 */
export const SectionPage: React.FC<SectionPageProps> = ({
  slug,
  onGoBack,
  onSelectPhone,
  onToggleCompare,
  comparedPhoneIds,
}) => {
  const meta = SECTIONS.find((s) => s.slug === slug);
  const phones = meta ? getSectionPhones(meta.slug) : [];

  if (!meta) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <h1 className="text-2xl font-extrabold text-gray-900 dark:text-white">Section Not Found</h1>
        <p className="text-sm text-gray-500 dark:text-zinc-400 mt-2">This section does not exist.</p>
        <Link
          to="/"
          className="inline-block mt-6 px-5 py-2.5 bg-orange-600 text-white text-sm font-bold rounded-xl"
        >
          Back to Home
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-10">
      <div className="mb-5">
        {/* Back, not a forward link: a Link to="/" here would push a new
            home entry, so browser Back would return to this section. */}
        <button
          onClick={onGoBack}
          className="text-xs font-bold text-orange-600 dark:text-orange-400 cursor-pointer"
        >
          ← Home
        </button>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-gray-900 dark:text-white font-['Outfit'] mt-2">
          {meta.title}
        </h1>
        <p className="text-sm text-gray-500 dark:text-zinc-400 mt-1">
          {meta.subtitle} · {phones.length} phones
        </p>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">
        {phones.map((phone) => (
          <PhoneCard
            key={phone.id}
            cardIdPrefix="section-card"
            phone={phone}
            onSelect={onSelectPhone}
            onToggleCompare={onToggleCompare}
            isCompared={comparedPhoneIds.includes(phone.id)}
          />
        ))}
      </div>
    </div>
  );
};

export default SectionPage;
