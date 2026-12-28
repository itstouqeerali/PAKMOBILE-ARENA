import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import {
  Smartphone,
  Scale,
  Menu,
  X,
  Layers,
  Sun,
  Moon,
  Newspaper,
  Search,
} from 'lucide-react';
import { BRANDS } from '../data/phones';

export type NavbarActiveView = 'home' | 'brand' | 'phone-detail' | 'compare' | 'section' | 'news';

interface NavbarProps {
  onNavigateToCompare: () => void;
  onNavigateToNews?: () => void;
  onSelectBrand?: (brand: string) => void;
  compareCount: number;
  activeView: NavbarActiveView;
  selectedBrand?: string | null;
  onNavigateToHome: () => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

/**
 * PriceOye-style header: sticky white bar with logo, a big centre search
 * (desktop), quick nav links, and a scrollable brand strip underneath.
 * The old text-heavy brands dropdown is gone — brands live in the strip.
 */
export const Navbar: React.FC<NavbarProps> = ({
  onNavigateToCompare,
  onNavigateToNews,
  onSelectBrand,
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

  // PrepCon-style drawer: Escape closes it
  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isMobileMenuOpen]);

  const navLinkClass = (isActive: boolean) =>
    `text-sm font-semibold transition-all py-1.5 relative cursor-pointer ${
      isActive
        ? 'text-orange-600 dark:text-orange-400 font-bold'
        : 'text-gray-600 dark:text-zinc-300 hover:text-gray-900 dark:hover:text-white'
    }`;

  const activeUnderline = (
    <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-orange-600 dark:bg-orange-400 rounded-full" />
  );

  return (
    <header
      id="main-navbar"
      className="sticky top-0 z-40 w-full bg-white/95 dark:bg-zinc-900/95 backdrop-blur border-b border-gray-200 dark:border-zinc-800 transition-colors duration-200"
    >
      {/* Row 1: logo + search + nav */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3 h-14 sm:h-16">
          {/* Logo */}
          <div className="flex items-center flex-shrink-0">
            <a
              id="brand-logo-link"
              href="#"
              onClick={(e) => {
                e.preventDefault();
                onNavigateToHome();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="group flex items-center space-x-2.5 focus:outline-none"
            >
              <div className="h-8 w-8 sm:h-9 sm:w-9 bg-orange-600 rounded-xl flex items-center justify-center shadow-xs transition-transform duration-200 group-hover:scale-105">
                <Smartphone className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
              </div>
              <span className="text-base sm:text-lg font-bold tracking-tight text-gray-900 dark:text-white font-['Outfit']">
                PakMobile <span className="text-orange-600 dark:text-orange-500">Arena</span>
              </span>
            </a>
          </div>

          {/* Centre search (desktop) */}
          <div className="hidden md:flex flex-1 max-w-xl mx-auto relative">
            <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 dark:text-zinc-500 pointer-events-none">
              <Search className="w-4 h-4" />
            </div>
            <input
              id="navbar-search-input"
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search mobiles, brands, processors..."
              autoComplete="off"
              className="w-full bg-gray-100 dark:bg-zinc-800 text-sm pl-10 pr-9 py-2.5 rounded-full outline-none text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-zinc-500 font-medium focus:ring-2 focus:ring-orange-500 transition-all"
            />
            {searchQuery && (
              <button
                id="navbar-search-clear-btn"
                onClick={() => onSearchChange('')}
                aria-label="Clear search text"
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-full text-gray-400 hover:text-gray-700 dark:text-zinc-400 dark:hover:text-zinc-200 hover:bg-gray-200 dark:hover:bg-zinc-700 transition-colors cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center space-x-6 lg:space-x-7 ml-auto">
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
              className={`relative flex items-center space-x-1.5 ${navLinkClass(activeView === 'compare')}`}
            >
              <Scale className="w-4 h-4 text-orange-600 dark:text-orange-400" />
              <span>Compare</span>
              {compareCount > 0 && (
                <span className="flex items-center justify-center w-4 h-4 text-[9px] font-bold text-white bg-orange-600 rounded-full shadow-2xs">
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
              className={`relative flex items-center space-x-1.5 ${navLinkClass(activeView === 'news')}`}
            >
              <Newspaper className="w-4 h-4 text-orange-600 dark:text-orange-400" />
              <span>News</span>
              {activeView === 'news' && activeUnderline}
            </button>
          </nav>

          {/* Theme toggle (desktop) */}
          <div className="hidden md:flex items-center flex-shrink-0">
            <button
              id="desktop-theme-toggle-btn"
              onClick={onToggleTheme}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
              title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
              className="p-2 rounded-xl bg-gray-50 dark:bg-zinc-800 hover:bg-gray-100 dark:hover:bg-zinc-700 text-gray-700 dark:text-zinc-200 border border-gray-200 dark:border-zinc-700 transition-all shadow-2xs active:scale-95 focus:outline-none flex items-center justify-center cursor-pointer"
            >
              {theme === 'dark' ? (
                <Sun className="w-4.5 h-4.5 text-amber-400 transition-transform rotate-0 hover:rotate-45" />
              ) : (
                <Moon className="w-4.5 h-4.5 text-gray-700 transition-transform" />
              )}
            </button>
          </div>

          {/* Mobile actions */}
          <div className="flex items-center gap-1.5 md:hidden ml-auto">
            <button
              id="mobile-theme-toggle-btn"
              onClick={onToggleTheme}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
              className="p-1.5 rounded-lg bg-gray-50 dark:bg-zinc-800 border border-gray-200 dark:border-zinc-700 text-gray-700 dark:text-zinc-200 hover:text-gray-900 dark:hover:text-white focus:outline-none cursor-pointer"
            >
              {theme === 'dark' ? (
                <Sun className="w-4 h-4 text-amber-400" />
              ) : (
                <Moon className="w-4 h-4 text-gray-700" />
              )}
            </button>
            <button
              id="mobile-menu-toggle"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
              className="p-1.5 rounded-lg bg-gray-50 dark:bg-zinc-800 border border-gray-200 dark:border-zinc-700 text-gray-700 dark:text-zinc-200 hover:text-gray-900 dark:hover:text-white focus:outline-none cursor-pointer"
            >
              {isMobileMenuOpen ? <X className="w-4 h-4 text-gray-900 dark:text-white" /> : <Menu className="w-4 h-4 text-gray-700 dark:text-zinc-200" />}
            </button>
          </div>
        </div>
      </div>

      {/* Row 2: brand strip (home page only, horizontally scrollable, no heading) */}
      {activeView === 'home' && (
      <div className="border-t border-gray-100 dark:border-zinc-800 bg-white dark:bg-zinc-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            id="navbar-brand-strip"
            className="flex items-center gap-2 overflow-x-auto no-scrollbar py-2"
          >
            <button
              id="brand-strip-all"
              onClick={() => {
                if (onSelectBrand) onSelectBrand('all');
              }}
              className={`whitespace-nowrap px-3 py-1.5 rounded-full text-xs font-bold transition-colors cursor-pointer flex-shrink-0 ${
                !selectedBrand || selectedBrand === 'all'
                  ? 'bg-orange-600 text-white shadow-sm'
                  : 'bg-gray-100 dark:bg-zinc-800 text-gray-700 dark:text-zinc-300 hover:text-orange-700 dark:hover:text-orange-400'
              }`}
            >
              All Brands
            </button>
            {BRANDS.filter((b) => b.count > 0).map((b) => {
              const isActive = selectedBrand?.toLowerCase() === b.name.toLowerCase();
              return (
                <button
                  key={b.slug}
                  id={`brand-strip-${b.slug}`}
                  onClick={() => {
                    if (onSelectBrand) onSelectBrand(b.name);
                  }}
                  className={`whitespace-nowrap px-3 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer flex-shrink-0 flex items-center gap-1.5 ${
                    isActive
                      ? 'bg-orange-600 text-white shadow-sm'
                      : 'bg-gray-100 dark:bg-zinc-800 text-gray-700 dark:text-zinc-300 hover:text-orange-700 dark:hover:text-orange-400'
                  }`}
                >
                  <span>{b.name}</span>
                  <span className={`text-[10px] font-mono ${isActive ? 'text-orange-100' : 'text-gray-400 dark:text-zinc-500'}`}>
                    {b.count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
      )}

      {/* Mobile drawer — PrepCon-style right slide-in panel with overlay */}
      {isMobileMenuOpen &&
        createPortal(
          <>
            <div
              id="mobile-nav-overlay"
              onClick={() => setIsMobileMenuOpen(false)}
              className="md:hidden fixed inset-0 bg-black/55 z-[70] transition-opacity duration-200"
              aria-hidden="true"
            />
            <div
              id="mobile-nav-drawer"
              role="dialog"
              aria-label="Menu"
              className="md:hidden fixed top-0 right-0 bottom-0 w-[min(300px,84vw)] z-[80] bg-white dark:bg-zinc-900 border-l border-gray-200 dark:border-zinc-800 shadow-[-24px_0_60px_rgba(0,0,0,0.35)] flex flex-col p-5 overflow-y-auto"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm font-extrabold text-gray-900 dark:text-white font-['Outfit']">
                  Menu
                </span>
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  aria-label="Close menu"
                  className="w-9 h-9 rounded-full border border-gray-200 dark:border-zinc-700 flex items-center justify-center text-gray-700 dark:text-zinc-200 hover:bg-gray-100 dark:hover:bg-zinc-800 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <nav className="flex flex-col gap-1.5">
                <button
                  id="mobile-nav-home"
                  onClick={() => {
                    onNavigateToHome();
                    setIsMobileMenuOpen(false);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className={`flex items-center gap-2 px-3 py-2.5 rounded-xl border text-sm font-semibold text-left ${
                    activeView === 'home' && (!selectedBrand || selectedBrand === 'all')
                      ? 'bg-orange-50 dark:bg-orange-950/60 text-orange-900 dark:text-orange-300 border-orange-300 dark:border-orange-700/60'
                      : 'bg-gray-50 dark:bg-zinc-800/60 border-gray-200 dark:border-zinc-700 text-gray-900 dark:text-zinc-100'
                  }`}
                >
                  <Smartphone className="w-4 h-4 text-orange-600 dark:text-orange-400" />
                  <span>Home</span>
                </button>

                <button
                  id="mobile-nav-news"
                  onClick={() => {
                    if (onNavigateToNews) onNavigateToNews();
                    setIsMobileMenuOpen(false);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className={`flex items-center gap-2 px-3 py-2.5 rounded-xl border text-sm font-semibold text-left ${
                    activeView === 'news'
                      ? 'bg-orange-50 dark:bg-orange-950/60 text-orange-900 dark:text-orange-300 border-orange-300 dark:border-orange-700/60'
                      : 'bg-gray-50 dark:bg-zinc-800/60 border-gray-200 dark:border-zinc-700 text-gray-900 dark:text-zinc-100'
                  }`}
                >
                  <Newspaper className="w-4 h-4 text-orange-600 dark:text-orange-400" />
                  <span>News</span>
                </button>

                <button
                  id="mobile-nav-compare"
                  onClick={() => {
                    onNavigateToCompare();
                    setIsMobileMenuOpen(false);
                  }}
                  className={`flex items-center justify-between px-3 py-2.5 rounded-xl border text-sm font-semibold text-left ${
                    activeView === 'compare'
                      ? 'bg-orange-50 dark:bg-orange-950/60 text-orange-900 dark:text-orange-300 border-orange-300 dark:border-orange-700/60'
                      : 'bg-gray-50 dark:bg-zinc-800/60 border-gray-200 dark:border-zinc-700 text-gray-900 dark:text-zinc-100'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <Scale className="w-4 h-4 text-orange-600 dark:text-orange-400" />
                    <span>Compare</span>
                  </div>
                  {compareCount > 0 && (
                    <span className="flex items-center justify-center w-5 h-5 text-[10px] font-bold text-white bg-orange-600 rounded-full">
                      {compareCount}
                    </span>
                  )}
                </button>
              </nav>

              {/* All brands grid in mobile drawer (owner, 2026-12-28: every
                  brand must be here, not just the first few) */}
              <div className="pt-3 mt-3 border-t border-gray-100 dark:border-zinc-800">
                <div className="text-[11px] font-bold text-gray-500 dark:text-zinc-400 mb-2 px-1 uppercase tracking-wider flex items-center justify-between">
                  <span>All Brands</span>
                  <Layers className="w-3.5 h-3.5 text-orange-600" />
                </div>
                <div className="grid grid-cols-3 gap-1.5">
                  {BRANDS.filter((b) => b.count > 0)
                    .map((b) => (
                      <button
                        key={b.slug}
                        id={`mobile-brand-btn-${b.slug}`}
                        onClick={() => {
                          if (onSelectBrand) onSelectBrand(b.name);
                          setIsMobileMenuOpen(false);
                        }}
                        className={`px-2 py-2 rounded-lg text-center text-xs font-semibold border transition-colors ${
                          selectedBrand?.toLowerCase() === b.name.toLowerCase()
                            ? 'bg-orange-600 text-white border-orange-600 font-bold'
                            : 'bg-gray-50 dark:bg-zinc-800/60 border-gray-200 dark:border-zinc-700 text-gray-700 dark:text-zinc-300 hover:border-orange-500'
                        }`}
                      >
                        {b.name}
                      </button>
                    ))}
                </div>
              </div>

              <div className="mt-auto pt-4 text-center text-[11px] text-gray-400 dark:text-zinc-500">
                PakMobile Arena — Pakistan&apos;s mobile prices
              </div>
            </div>
          </>,
          document.body
        )}
    </header>
  );
};
