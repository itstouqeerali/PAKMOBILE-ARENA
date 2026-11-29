import React from 'react';
import { ShieldCheck, Truck, BadgePercent, RefreshCw } from 'lucide-react';

/**
 * Trust strip — plain trust marks only. No tax figures, no tax labels.
 */
const ITEMS = [
  { icon: ShieldCheck, title: '1 Year Brand Warranty', sub: 'Official local warranty' },
  { icon: Truck, title: 'Fast Delivery', sub: 'Nationwide, 2–4 working days' },
  { icon: BadgePercent, title: 'Lowest Prices', sub: 'Checked against the market daily' },
  { icon: RefreshCw, title: 'Daily Updated Prices', sub: 'Refreshed every morning' },
];

export const TrustBar: React.FC = () => (
  <section id="trust-bar" aria-label="Why shop with us" className="py-5 sm:py-6">
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-2 gap-2.5 lg:grid-cols-4">
        {ITEMS.map((item) => (
          <div
            key={item.title}
            className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-3 shadow-sm sm:p-4 dark:border-white/10 dark:bg-zinc-900"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-orange-100 text-orange-700 dark:bg-orange-950/70 dark:text-orange-400">
              <item.icon className="h-5 w-5" />
            </span>
            <span className="min-w-0">
              <span className="block truncate text-xs font-bold text-slate-900 dark:text-white sm:text-sm">
                {item.title}
              </span>
              <span className="block truncate text-[11px] text-slate-500 dark:text-zinc-400">{item.sub}</span>
            </span>
          </div>
        ))}
      </div>
    </div>
  </section>
);
