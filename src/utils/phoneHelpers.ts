import { PhoneSpec, PriceRange } from '../types';

/** Format a PKR amount with the rupee symbol, e.g. "₨ 54,999". */
export const formatPKR = (val: number): string => '₨ ' + val.toLocaleString('en-PK');

/** Real discount percentage (0 when there is no genuine strikethrough price). */
export const discountPercent = (phone: PhoneSpec): number =>
  phone.officialPricePKR && phone.officialPricePKR > phone.pricePKR
    ? Math.round(((phone.officialPricePKR - phone.pricePKR) / phone.officialPricePKR) * 100)
    : 0;

/** Shop-by-Price bands (PriceOye-style bands, PKR). */
export const PRICE_BANDS: PriceRange[] = [
  { label: 'Under Rs 15,000', min: 0, max: 14999 },
  { label: 'Rs 15,000 – 25,000', min: 15000, max: 25000 },
  { label: 'Rs 25,000 – 40,000', min: 25001, max: 40000 },
  { label: 'Rs 40,000 – 60,000', min: 40001, max: 60000 },
  { label: 'Rs 60,000 – 80,000', min: 60001, max: 80000 },
  { label: 'Rs 80,000 – 100,000', min: 80001, max: 100000 },
  { label: 'Rs 100,000 – 150,000', min: 100001, max: 150000 },
  { label: 'Above Rs 150,000', min: 150001, max: Number.MAX_SAFE_INTEGER },
];

export const phonesInBand = (phones: PhoneSpec[], band: PriceRange): PhoneSpec[] =>
  phones.filter((p) => p.pricePKR >= band.min && p.pricePKR <= band.max);

/** Best Sellers: trending phones, newest first. */
export const bestSellers = (phones: PhoneSpec[], n = 10): PhoneSpec[] =>
  [...phones]
    .filter((p) => p.tags?.includes('trending'))
    .sort((a, b) => b.releaseDate.localeCompare(a.releaseDate))
    .slice(0, n);

/** Latest phones by release date. */
export const latestPhones = (phones: PhoneSpec[], n = 6): PhoneSpec[] =>
  [...phones].sort((a, b) => b.releaseDate.localeCompare(a.releaseDate)).slice(0, n);

/** Real deals only (genuine strikethrough), biggest discount first. */
export const dealPhones = (phones: PhoneSpec[], n = 10): PhoneSpec[] =>
  [...phones]
    .filter((p) => discountPercent(p) > 0)
    .sort((a, b) => discountPercent(b) - discountPercent(a))
    .slice(0, n);

/** Spotlight phone of the day: biggest discount among flagships. */
export const spotlightPhone = (phones: PhoneSpec[]): PhoneSpec => {
  const flagships = phones.filter((p) => p.tags?.includes('flagship') && discountPercent(p) > 0);
  const pool = flagships.length > 0 ? flagships : phones.filter((p) => discountPercent(p) > 0);
  const sorted = [...pool].sort((a, b) => discountPercent(b) - discountPercent(a));
  return sorted[0] ?? phones[0];
};

/** Lowest current price for a brand (for "from Rs X" labels). */
export const brandMinPrice = (phones: PhoneSpec[], brandName: string): number => {
  const list = phones.filter((p) => p.brand.toLowerCase() === brandName.toLowerCase());
  return list.length > 0 ? Math.min(...list.map((p) => p.pricePKR)) : 0;
};

/** Human "from" price label for a band. */
export const bandFromPrice = (phones: PhoneSpec[], band: PriceRange): string => {
  const list = phonesInBand(phones, band);
  if (list.length === 0) return '';
  return formatPKR(Math.min(...list.map((p) => p.pricePKR)));
};
