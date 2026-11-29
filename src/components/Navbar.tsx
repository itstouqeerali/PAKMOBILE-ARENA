import React, { useMemo, useRef, useState, useEffect } from 'react';
import { Smartphone, Scale, Menu, X, Sun, Moon, Newspaper, Search, TrendingUp } from 'lucide-react';
import { BRANDS, PHONES_DATA } from '../data/phones';
import { PhoneSpec } from '../types';
import { formatPKR } from '../utils/phoneHelpers';

export type NavbarActiveView = 'home' | 'brand' | 'phone-detail' | 'compare' | 'news';

interface NavbarProps {
  onNavigateToCompare: () => void;
  onNavigateToNews?: () => void;
  onSelectBrand?: (brand: string) => void;
  onSelectPhone: (phone: PhoneSpec) => void;
  compareCount: number;
  activeView: NavbarActiveView;
  selectedBrand?: string | null;
  onNavigateToHome: () => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

const PLACEHOLDER = '/images/phone-placeholder.svg';

/**
 * 2026 storefront header: slim utility bar, logo + live search with
 * model-first suggestions + Compare/News, theme toggle. No brand strip
 * (brands live in their own section), no tax links anywhere.
 */
export const Navbar: React.FC<NavbarProps> = ({
  onNavigateToCompare,
  onNavigateToNews,
  onSelectBrand,
  onSelectPhone,
  compareCount,
  activeView,
  selectedBrand,
  onNavigateToHome,
  theme,
  onToggleTheme,
  searchQuery,
  onSearchChange,
}) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSuggestOpen, setIsSuggestOpen] = useState(false);
  const [isMobileSuggestOpen, setIsMobileSuggestOpen] = useState(false);
  const suggestRef = useRef<HTMLDivElement>(null);
  const mobileSuggestRef = useRef<HTMLDivElement>(null);

  const today = new Date().toLocaleDateString('en-PK', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });

  const suggestions = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (q.length < 2) return [];
    return PHONES_DATA.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.model.toLowerCase().includes(q) ||
        p.specs.processor.toLowerCase().includes(q)
    ).slice(0, 6);
  }, [searchQuery]);

  useEffect(() => {
    const onDown = (e: MouseEvent) => {
      if (suggestRef.current && !suggestRef.current.contains(e.target as Node)) setIsSuggestOpen(false);
      if (mobileSuggestRef.current && !mobileSuggestRef.current.contains(e.target as Node))
        setIsMobileSuggestOpen(false);
    };
    document.addEventListener('mousedown', onDown);
    return () => document.removeEventListener('mousedown', onDown);
  }, []);

  const pickSuggestion = (phone: PhoneSpec) => {
    onSearchChange('');
    setIsSuggestOpen(false);
    setIsMobileSuggestOpen(false);
    onSelectPhone(phone);
  };

  const suggestionList = (list: PhoneSpec[]) => (
    <div className="absolute left-0 right-0 top-full z-50 mt-2 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl dark:border-white/10 dark:bg-zinc-900">
      {list.length === 0 ? (
        <div className="px-4 py-3 text-xs text-slate-500 dark:text-zinc-400">
          No matching phones for “{searchQuery}”
        </div>
      ) : (
        <ul className="max-h-80 divide-y divide-slate-100 overflow-y-auto dark:divide-white/5">
          {list.map((phone) => (
            <li key={phone.id}>
              <button
                onClick={() => pickSuggestion(phone)}
                className="flex w-full items-center gap-3 px-3 py-2.5 text-left transition-colors hover:bg-orange-50/70 dark:hover:bg-white/5"
              >
                <img
                  src={phone.image}
                  alt={phone.name}
                  className="h-10 w-10 shrink-0 rounded-lg border border-slate-100 bg-slate-50 object-contain p-1 dark:border-white/10 dark:bg-white/5"
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    const img = e.currentTarget;
                    if (!img.src.endsWith('phone-placeholder.svg')) img.src = PLACEHOLDER;
                  }}
                />
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-semibold text-slate-900 dark:text-white">
                    {phone.name}
                  </span>
                  <span className="block text-[11px] text-slate-500 dark:text-zinc-400">
                    {phone.brand} · {phone.specs.ram} · {phone.specs.storage}
                  </span>
                </span>
                <span className="shrink-0 font-mono text-xs font-bold text-orange-600 dark:text-orange-400">
                  {formatPKR(phone.pricePKR)}
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}
      <button
        onClick={() => {
          setIsSuggestOpen(false);
          setIsMobileSuggestOpen(false);
        }}
        className="flex w-full items-center justify-center gap-1.5 border-t border-slate-100 bg-slate-50 px-3 py-2 text-[11px] font-bold text-orange-700 hover:bg-orange-50 dark:border-white/5 dark:bg-white/5 dark:text-orange-400"
      >
        <TrendingUp className="h-3 w-3" />
        See all results in the catalog below
      </button>
    </div>
  );

  const navLinkClass = (isActive: boolean) =>
    `relative py-1.5 text-sm font-semibold transition-colors cursor-pointer ${
      isActive
        ? 'font-bold text-orange-600 dark:text-orange-400'
        : 'text-slate-600 hover:text-slate-900 dark:text-zinc-300 dark:hover:text-white'
    }`;

  const activeUnderline = (
    <span className="absolute -bottom-0.5 left-0 right-0 h-0.5 rounded-full bg-orange-600 dark:bg-orange-400" />
  );

  return (
    <header id="main-navbar" className="sticky top-0 z-40 w-full">
      {/* Utility bar */}
      <div className="bg-zinc-900 text-[11px] text-zinc-300 dark:bg-black">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-4 py-1.5 sm:px-6 lg:px-8">
          <span className="flex items-center gap-1.5 font-medium">
            <span className="h-1.5 w-1.5 rounded-full bg-orange-500" />
            Prices updated daily · {PHONES_DATA.length} phones · Pakistan
          </span>
          <span className="hidden font-medium sm:block">{today}</span>
        </div>
      </div>

      {/* Main bar */}
      <div className="border-b border-slate-200 bg-white/95 backdrop-blur dark:border-zinc-800 dark:bg-zinc-900/95">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-14 items-center gap-3 sm:h-16">
            {/* Logo */}
            <a
              id="brand-logo-link"
              href="#"
              onClick={(e) => {
                e.preventDefault();
                onNavigateToHome();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="group flex shrink-0 items-center gap-2.5 focus:outline-none"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-orange-600 shadow-sm transition-transform duration-200 group-hover:scale-105 sm:h-9 sm:w-9">
                <Smartphone className="h-4 w-4 text-white sm:h-5 sm:w-5" />
              </span>
              <span className="font-['Outfit'] text-base font-bold tracking-tight text-slate-900 dark:text-white sm:text-lg">
                PakMobile <span className="text-orange-600 dark:text-orange-500">Arena</span>
              </span>
            </a>

            {/* Centre search with live suggestions (desktop) */}
            <div ref={suggestRef} className="relative mx-auto hidden max-w-xl flex-1 md:block">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400 dark:text-zinc-500" />
              <input
                id="navbar-search-input"
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                onFocus={() => setIsSuggestOpen(true)}
                onKeyDown={(e) => {
                  if (e.key === 'Escape') setIsSuggestOpen(false);
                  if (e.key === 'Enter' && suggestions.length > 0) pickSuggestion(suggestions[0]);
                }}
                placeholder="Search mobiles, brands, processors..."
                autoComplete="off"
                className="w-full rounded-full bg-slate-100 py-2.5 pl-10 pr-9 text-sm font-medium text-slate-900 outline-none transition-all placeholder:text-slate-400 focus:ring-2 focus:ring-orange-500 dark:bg-zinc-800 dark:text-white dark:placeholder:text-zinc-500"
              />
              {searchQuery && (
                <button
                  id="navbar-search-clear-btn"
                  onClick={() => onSearchChange('')}
                  aria-label="Clear search text"
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-slate-400 transition-colors hover:bg-slate-200 hover:text-slate-700 dark:hover:bg-zinc-700 dark:hover:text-zinc-200"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
              {isSuggestOpen && searchQuery.trim().length >= 2 && suggestionList(suggestions)}
            </div>

            {/* Desktop nav */}
            <nav className="ml-auto hidden items-center gap-6 md:flex lg:gap-7">
              <button
                id="nav-home-btn"
                onClick={() => {
                  onNavigateToHome();
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={navLinkClass(activeView === 'home' && (!selectedBrand || selectedBrand === 'all'))}
              >
                <span>Home</span>
                {activeView === 'home' && (!selectedBrand || selectedBrand === 'all') && activeUnderline}
              </button>
              <button
                id="nav-compare-btn"
                onClick={onNavigateToCompare}
                className={`relative flex items-center gap-1.5 ${navLinkClass(activeView === 'compare')}`}
              >
                <Scale className="h-4 w-4 text-orange-600 dark:text-orange-400" />
                <span>Compare</span>
                {compareCount > 0 && (
                  <span className="flex h-4 w-4 items-center justify-center rounded-full bg-orange-600 text-[9px] font-bold text-white">
                    {compareCount}
                  </span>
                )}
                {activeView === 'compare' && activeUnderline}
              </button>
              <button
                id="nav-news-btn"
                onClick={() => {
                  if (onNavigateToNews) onNavigateToNews();
                }}
                className={`relative flex items-center gap-1.5 ${navLinkClass(activeView === 'news')}`}
              >
                <Newspaper className="h-4 w-4 text-orange-600 dark:text-orange-400" />
                <span>News</span>
                {activeView === 'news' && activeUnderline}
              </button>
            </nav>

            {/* Theme toggle (desktop) */}
            <button
              id="desktop-theme-toggle-btn"
              onClick={onToggleTheme}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
              className="hidden shrink-0 rounded-xl border border-slate-200 bg-slate-50 p-2 text-slate-700 shadow-sm transition-all hover:bg-slate-100 active:scale-95 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200 dark:hover:bg-zinc-700 md:flex"
            >
              {theme === 'dark' ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4" />}
            </button>

            {/* Mobile actions */}
            <div className="ml-auto flex items-center gap-1.5 md:hidden">
              <button
                id="mobile-theme-toggle-btn"
                onClick={onToggleTheme}
                aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
                className="rounded-lg border border-slate-200 bg-slate-50 p-1.5 text-slate-700 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200"
              >
                {theme === 'dark' ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4" />}
              </button>
              <button
                id="mobile-menu-toggle"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                aria-label="Toggle navigation menu"
                className="rounded-lg border border-slate-200 bg-slate-50 p-1.5 text-slate-700 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200"
              >
                {isMobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
              </button>
            </div>
          </div>

          {/* Mobile search row */}
          <div ref={mobileSuggestRef} className="relative pb-2.5 md:hidden">
            <Search className="pointer-events-none absolute left-3.5 top-[9px] h-4 w-4 text-slate-400 dark:text-zinc-500" />
            <input
              id="navbar-search-input-mobile"
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              onFocus={() => setIsMobileSuggestOpen(true)}
              onKeyDown={(e) => {
                if (e.key === 'Escape') setIsMobileSuggestOpen(false);
                if (e.key === 'Enter' && suggestions.length > 0) pickSuggestion(suggestions[0]);
              }}
              placeholder="Search mobiles, brands, processors..."
              autoComplete="off"
              className="w-full rounded-full bg-slate-100 py-2 pl-10 pr-9 text-sm font-medium text-slate-900 outline-none placeholder:text-slate-400 focus:ring-2 focus:ring-orange-500 dark:bg-zinc-800 dark:text-white dark:placeholder:text-zinc-500"
            />
            {searchQuery && (
              <button
                onClick={() => onSearchChange('')}
                aria-label="Clear search text"
                className="absolute right-3 top-[9px] rounded-full p-1 text-slate-400 hover:text-slate-700 dark:hover:text-zinc-200"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
            {isMobileSuggestOpen && searchQuery.trim().length >= 2 && suggestionList(suggestions)}
          </div>
        </div>
      </div>

      {/* Mobile drawer menu */}
      {isMobileMenuOpen && (
        <div
          id="mobile-nav-menu"
          className="absolute left-0 right-0 top-full z-50 border-b border-slate-100 bg-white/95 px-3 pb-4 pt-2.5 shadow-xl backdrop-blur-md dark:border-zinc-800 dark:bg-zinc-900/95 md:hidden"
        >
          <div className="grid grid-cols-3 gap-1.5">
            {[
              { id: 'mobile-nav-home', label: 'Home', active: activeView === 'home', onClick: onNavigateToHome },
              {
                id: 'mobile-nav-compare',
                label: `Compare${compareCount > 0 ? ` (${compareCount})` : ''}`,
                active: activeView === 'compare',
                onClick: onNavigateToCompare,
              },
              {
                id: 'mobile-nav-news',
                label: 'News',
                active: activeView === 'news',
                onClick: () => {
                  if (onNavigateToNews) onNavigateToNews();
                },
              },
            ].map((item) => (
              <button
                key={item.id}
                id={item.id}
                onClick={() => {
                  item.onClick();
                  setIsMobileMenuOpen(false);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`rounded-lg border px-3 py-2 text-xs font-semibold ${
                  item.active
                    ? 'border-orange-300 bg-orange-50 text-orange-900 dark:border-orange-700/60 dark:bg-orange-950/60 dark:text-orange-300'
                    : 'border-slate-200 bg-slate-50 text-slate-900 dark:border-zinc-700 dark:bg-zinc-800/60 dark:text-zinc-100'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
          <div className="mt-3 border-t border-slate-100 pt-2 dark:border-zinc-800">
            <div className="mb-1.5 px-1 text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
              Popular Brands
            </div>
            <div className="grid grid-cols-4 gap-1">
              {BRANDS.filter((b) => b.count > 0)
                .slice(0, 8)
                .map((b) => (
                  <button
                    key={b.slug}
                    id={`mobile-brand-btn-${b.slug}`}
                    onClick={() => {
                      if (onSelectBrand) onSelectBrand(b.name);
                      setIsMobileMenuOpen(false);
                    }}
                    className={`rounded-lg border px-2 py-1.5 text-center text-xs font-semibold transition-colors ${
                      selectedBrand?.toLowerCase() === b.name.toLowerCase()
                        ? 'border-orange-600 bg-orange-600 font-bold text-white'
                        : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-orange-500 dark:border-zinc-700 dark:bg-zinc-800/60 dark:text-zinc-300'
                    }`}
                  >
                    {b.name}
                  </button>
                ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
