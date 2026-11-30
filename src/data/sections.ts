import { PHONES_DATA } from './phones';
import { PhoneSpec } from '../types';

const parseReleaseDate = (value: string): number => {
  const t = Date.parse(value);
  return Number.isNaN(t) ? 0 : t;
};

/** Home section pages: slug -> title/subtitle + the phones they list. */
export interface SectionMeta {
  slug: string;
  title: string;
  subtitle: string;
}

export const SECTIONS: SectionMeta[] = [
  { slug: 'newly-launched', title: 'Newly Launched', subtitle: 'The freshest arrivals, newest first.' },
  { slug: 'trending', title: 'Trending Now', subtitle: 'The phones Pakistan is searching for right now.' },
  { slug: 'budget-phones', title: 'Budget Picks', subtitle: 'Great phones under Rs 80,000.' },
  { slug: 'top-deals', title: 'Top Deals', subtitle: 'Biggest price drops vs official prices.' },
  { slug: 'all-mobiles', title: 'All Mobiles', subtitle: 'Every smartphone in the catalog.' },
];

export function getSectionPhones(slug: string): PhoneSpec[] {
  switch (slug) {
    case 'newly-launched':
      return [...PHONES_DATA].sort(
        (a, b) => parseReleaseDate(b.releaseDate) - parseReleaseDate(a.releaseDate)
      );
    case 'trending':
      return PHONES_DATA.filter((p) => p.tags?.includes('trending')).sort(
        (a, b) => (b.rating ?? 0) - (a.rating ?? 0)
      );
    case 'budget-phones':
      return PHONES_DATA.filter((p) => p.pricePKR < 80000).sort((a, b) => a.pricePKR - b.pricePKR);
    case 'top-deals':
      return PHONES_DATA.filter((p) => (p.officialPricePKR ?? 0) > p.pricePKR)
        .map((p) => ({
          phone: p,
          discount: ((p.officialPricePKR ?? 0) - p.pricePKR) / (p.officialPricePKR ?? 1),
        }))
        .sort((a, b) => b.discount - a.discount)
        .map((entry) => entry.phone);
    case 'all-mobiles':
      return [...PHONES_DATA];
    default:
      return [];
  }
}
