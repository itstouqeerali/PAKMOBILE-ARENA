import React, { useState } from 'react';
import { Smartphone, RefreshCw, Scale, Lock, FileText, Mail, Info, Newspaper, Flame, Wallet } from 'lucide-react';
import { BRANDS } from '../data/phones';
import { LegalModals, LegalModalType } from './LegalModals';
import { useExchangeRate } from '../hooks/useExchangeRate';
import { FilterCategory } from '../types';

interface FooterProps {
  onNavigateToCompare: () => void;
  onNavigateToNews?: () => void;
  onNavigateToHome: () => void;
  onSelectBrand?: (brand: string) => void;
  onSelectCategory?: (category: FilterCategory) => void;
}

export const Footer: React.FC<FooterProps> = ({
  onNavigateToCompare,
  onNavigateToNews,
  onNavigateToHome,
  onSelectBrand,
  onSelectCategory,
}) => {
  const [activeLegalModal, setActiveLegalModal] = useState<LegalModalType>(null);
  const { liveRate } = useExchangeRate();

  return (
    <>
      <footer id="main-footer" className="border-t border-slate-200 bg-white text-xs text-slate-600 transition-colors duration-200 dark:border-white/10 dark:bg-zinc-950 dark:text-zinc-400">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 md:py-14 lg:px-8">
          <div className="mb-8 grid grid-cols-1 gap-6 md:mb-12 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
            {/* Col 1: Brand Info */}
            <div className="space-y-3 sm:space-y-4 md:col-span-2 lg:col-span-4">
              <div className="flex items-center gap-2.5">
                <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-orange-600 shadow-sm">
                  <Smartphone className="h-4 w-4 text-white" />
                </div>
                <span className="font-['Outfit'] text-xl font-extrabold text-slate-900 dark:text-white">
                  PakMobile <span className="text-orange-600 dark:text-orange-500">Arena</span>
                </span>
              </div>
              <p className="max-w-sm text-xs leading-relaxed text-slate-500 dark:text-zinc-400">
                Pakistan's smartphone price guide — specifications, side-by-side comparison and daily
                updated retail prices across Karachi, Lahore, Islamabad, Rawalpindi and Peshawar.
              </p>
              <div className="flex w-fit items-center gap-2 rounded-xl border border-orange-200 bg-orange-50 px-3 py-1.5 text-xs font-bold text-orange-800 dark:border-orange-800/50 dark:bg-orange-950/50 dark:text-orange-300">
                <RefreshCw className="h-4 w-4 shrink-0 text-orange-600 dark:text-orange-400" />
                <span>Prices updated daily from the Pakistani market</span>
              </div>
            </div>

            {/* Links: 2-col grid on mobile */}
            <div className="grid grid-cols-2 gap-4 border-y border-slate-100 py-2 sm:gap-6 md:col-span-2 md:border-y-0 md:py-0 lg:col-span-5 lg:grid-cols-5 dark:border-white/5">
              {/* Column 1: Tools & Services */}
              <div className="space-y-2 lg:col-span-3">
                <h4 className="mb-1.5 font-['Outfit'] text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white">
                  Tools & Services
                </h4>
                <ul className="space-y-0.5 font-medium">
                  <li>
                    <button
                      id="footer-smartphone-comparison-btn"
                      onClick={onNavigateToCompare}
                      className="flex cursor-pointer items-center gap-1.5 py-1 text-xs text-slate-600 transition-colors hover:text-orange-700 dark:text-gray-400 dark:hover:text-orange-400"
                    >
                      <Scale className="h-3.5 w-3.5 shrink-0 text-orange-600 dark:text-orange-400" />
                      <span>Comparison</span>
                    </button>
                  </li>
                  {onNavigateToNews && (
                    <li>
                      <button
                        id="footer-market-news-btn"
                        onClick={onNavigateToNews}
                        className="flex cursor-pointer items-center gap-1.5 py-1 text-xs text-slate-600 transition-colors hover:text-orange-700 dark:text-gray-400 dark:hover:text-orange-400"
                      >
                        <Newspaper className="h-3.5 w-3.5 shrink-0 text-orange-600 dark:text-orange-400" />
                        <span>Market News & Updates</span>
                      </button>
                    </li>
                  )}
                  <li>
                    <button
                      onClick={() => {
                        if (onSelectCategory) onSelectCategory('trending');
                        else onNavigateToHome();
                      }}
                      className="flex cursor-pointer items-center gap-1.5 py-1 text-xs text-slate-600 transition-colors hover:text-orange-700 dark:text-gray-400 dark:hover:text-orange-400"
                    >
                      <Flame className="h-3.5 w-3.5 shrink-0 text-orange-600 dark:text-orange-400" />
                      <span>Trending Phones</span>
                    </button>
                  </li>
                  <li>
                    <button
                      onClick={() => {
                        if (onSelectCategory) onSelectCategory('budget');
                        else onNavigateToHome();
                      }}
                      className="flex cursor-pointer items-center gap-1.5 py-1 text-xs text-slate-600 transition-colors hover:text-orange-700 dark:text-gray-400 dark:hover:text-orange-400"
                    >
                      <Wallet className="h-3.5 w-3.5 shrink-0 text-orange-600 dark:text-orange-400" />
                      <span>Budget (&lt; ₨ 80k)</span>
                    </button>
                  </li>
                </ul>
              </div>

              {/* Column 2: Legal & Support */}
              <div className="space-y-2 lg:col-span-2">
                <h4 className="mb-1.5 font-['Outfit'] text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white">
                  Legal & Support
                </h4>
                <ul className="space-y-0.5 font-medium">
                  <li>
                    <button
                      id="footer-privacy-policy-btn"
                      onClick={() => setActiveLegalModal('privacy')}
                      className="flex cursor-pointer items-center gap-1.5 py-1 text-xs text-slate-600 transition-colors hover:text-orange-700 dark:text-gray-400 dark:hover:text-orange-400"
                    >
                      <Lock className="h-3.5 w-3.5 shrink-0 text-orange-600 dark:text-orange-400" />
                      <span>Privacy Policy</span>
                    </button>
                  </li>
                  <li>
                    <button
                      id="footer-terms-of-service-btn"
                      onClick={() => setActiveLegalModal('terms')}
                      className="flex cursor-pointer items-center gap-1.5 py-1 text-xs text-slate-600 transition-colors hover:text-orange-700 dark:text-gray-400 dark:hover:text-orange-400"
                    >
                      <FileText className="h-3.5 w-3.5 shrink-0 text-orange-600 dark:text-orange-400" />
                      <span>Terms of Service</span>
                    </button>
                  </li>
                  <li>
                    <button
                      id="footer-contact-us-btn"
                      onClick={() => setActiveLegalModal('contact')}
                      className="flex cursor-pointer items-center gap-1.5 py-1 text-xs text-slate-600 transition-colors hover:text-orange-700 dark:text-gray-400 dark:hover:text-orange-400"
                    >
                      <Mail className="h-3.5 w-3.5 shrink-0 text-orange-600 dark:text-orange-400" />
                      <span>Contact Us</span>
                    </button>
                  </li>
                  <li>
                    <button
                      id="footer-about-us-btn"
                      onClick={() => setActiveLegalModal('about')}
                      className="flex cursor-pointer items-center gap-1.5 py-1 text-xs text-slate-600 transition-colors hover:text-orange-700 dark:text-gray-400 dark:hover:text-orange-400"
                    >
                      <Info className="h-3.5 w-3.5 shrink-0 text-orange-600 dark:text-orange-400" />
                      <span>About Us</span>
                    </button>
                  </li>
                </ul>
              </div>
            </div>

            {/* Col 3: Popular Brands */}
            <div className="space-y-2 md:col-span-2 lg:col-span-3">
              <h4 className="mb-1.5 font-['Outfit'] text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white">
                Popular Mobile Brands
              </h4>
              <div className="flex flex-wrap items-center gap-2 py-2">
                {BRANDS.map((b) => (
                  <button
                    key={b.slug}
                    id={`footer-brand-btn-${b.slug}`}
                    onClick={() => {
                      if (onSelectBrand) onSelectBrand(b.name);
                    }}
                    className="cursor-pointer rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-medium text-slate-700 transition-colors hover:border-orange-500 hover:bg-orange-50 hover:text-orange-700 dark:border-white/10 dark:bg-white/5 dark:text-zinc-300 dark:hover:text-orange-400 dark:hover:bg-orange-950/40"
                  >
                    {b.name}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom status bar */}
          <div className="flex flex-col items-center justify-between gap-3 border-t border-slate-200 pt-6 font-mono text-[11px] uppercase tracking-widest text-slate-500 sm:flex-row sm:pt-8 dark:border-white/10 dark:text-zinc-500">
            <span>© 2026 PakMobile Arena</span>
            <div className="flex items-center space-x-6 sm:space-x-8">
              <span>USD / PKR: {liveRate.toFixed(2)}</span>
              <span className="flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-orange-500" />
                <span className="font-bold text-orange-700 dark:text-orange-400">Live Market Sync</span>
              </span>
            </div>
          </div>
        </div>
      </footer>

      <LegalModals activeModal={activeLegalModal} onClose={() => setActiveLegalModal(null)} />
    </>
  );
};
