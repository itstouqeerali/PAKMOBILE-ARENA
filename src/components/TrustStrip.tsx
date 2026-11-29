import React from 'react';
import { ShieldCheck, BadgeCheck, Truck, Tag } from 'lucide-react';

/**
 * PriceOye-style trust strip: four visual promises with icons, no paragraphs.
 * Rendered above the footer on every page.
 */
const TRUST_ITEMS = [
  { icon: ShieldCheck, title: 'PTA Approved', sub: 'DIRBS verified devices' },
  { icon: BadgeCheck, title: '1 Year Brand Warranty', sub: 'Official warranty' },
  { icon: Truck, title: 'Fast Delivery', sub: 'All over Pakistan' },
  { icon: Tag, title: 'Lowest Prices', sub: 'Daily market rates' },
];

export const TrustStrip: React.FC = () => {
  return (
    <section
      id="trust-strip"
      aria-label="Why shop with PakMobile Arena"
      className="border-t border-gray-200 dark:border-white/10 bg-white dark:bg-zinc-900"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 grid grid-cols-2 lg:grid-cols-4 gap-4">
        {TRUST_ITEMS.map((item) => (
          <div key={item.title} className="flex items-center gap-3">
            <div className="w-10 h-10 shrink-0 rounded-xl bg-orange-50 dark:bg-orange-950/50 border border-orange-100 dark:border-orange-800/50 flex items-center justify-center">
              <item.icon className="w-5 h-5 text-orange-600 dark:text-orange-400" />
            </div>
            <div className="min-w-0">
              <div className="text-sm font-bold text-gray-900 dark:text-white leading-tight truncate">
                {item.title}
              </div>
              <div className="text-xs text-gray-500 dark:text-zinc-400 leading-tight truncate">
                {item.sub}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
