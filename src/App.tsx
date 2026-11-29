import React, { useState, useEffect, useMemo } from 'react';
import { Routes, Route, useNavigate, useLocation, useParams } from 'react-router-dom';
import { FilterCategory, PhoneSpec } from './types';
import { PHONES_DATA, BRANDS } from './data/phones';
import { Navbar, NavbarActiveView } from './components/Navbar';
import { Home } from './pages/Home';
import { BrandPage } from './components/BrandPage';
import { PhoneDetailPage } from './components/PhoneDetailPage';
import { ComparePage } from './components/ComparePage';
import News from './pages/News';
import NewsDetail from './pages/NewsDetail';
import { Footer } from './components/Footer';
import { Scale, ArrowRight, X, Smartphone } from 'lucide-react';

export type AppView = 'home' | 'brand' | 'phone-detail' | 'compare' | 'news';

const PLACEHOLDER = '/images/phone-placeholder.svg';

// Graceful Phone Detail Route with dynamic parameter lookup and friendly not-found state
interface PhoneDetailRouteProps {
  onNavigateToHome: () => void;
  onSelectBrand: (brand: string) => void;
  onToggleCompare: (phone: PhoneSpec) => void;
  comparedPhones: PhoneSpec[];
  onNavigateToCompare: () => void;
  onSelectPhone: (phone: PhoneSpec) => void;
  onAskAi?: (prompt: string) => void;
}

const PhoneDetailRoute: React.FC<PhoneDetailRouteProps> = ({
  onNavigateToHome,
  onSelectBrand,
  onToggleCompare,
  comparedPhones,
  onNavigateToCompare,
  onSelectPhone,
  onAskAi,
}) => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const phone = useMemo(() => PHONES_DATA.find((p) => p.id === id), [id]);

  if (!phone) {
    return (
      <div className="flex min-h-[65vh] flex-col items-center justify-center px-4 py-16 text-center">
        <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl border border-slate-200 bg-slate-100 text-slate-500 shadow-sm dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-400">
          <Smartphone className="h-8 w-8 text-orange-600 dark:text-orange-400" />
        </div>
        <h1 className="mb-2 font-['Outfit'] text-2xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-3xl">
          Smartphone Not Found
        </h1>
        <p className="mb-8 max-w-md text-sm text-gray-500 dark:text-zinc-400 sm:text-base">
          The requested device specification is not available in our verified Pakistani database.
        </p>
        <button
          id="not-found-back-home-btn"
          onClick={onNavigateToHome}
          className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-orange-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-orange-700 active:scale-95"
        >
          <span>Back to Phone Catalog</span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    );
  }

  return (
    <PhoneDetailPage
      key={phone.id}
      phone={phone}
      onBack={() => navigate('/')}
      onNavigateToHome={onNavigateToHome}
      onSelectBrand={onSelectBrand}
      onToggleCompare={onToggleCompare}
      isCompared={comparedPhones.some((p) => p.id === phone.id)}
      onNavigateToCompare={onNavigateToCompare}
      onSelectPhone={onSelectPhone}
      onAskAi={onAskAi}
    />
  );
};

// Brand Route supporting deep-linked /brand/:brand URLs
const BrandRoute: React.FC<{
  onNavigateToHome: () => void;
  onSelectPhone: (phone: PhoneSpec) => void;
  onToggleCompare: (phone: PhoneSpec) => void;
  comparedPhones: PhoneSpec[];
}> = ({ onNavigateToHome, onSelectPhone, onToggleCompare, comparedPhones }) => {
  const { brand } = useParams<{ brand: string }>();
  const matchedBrand = BRANDS.find(
    (b) => b.slug.toLowerCase() === brand?.toLowerCase() || b.name.toLowerCase() === brand?.toLowerCase()
  );

  if (!matchedBrand) {
    return (
      <div className="flex min-h-[65vh] flex-col items-center justify-center px-4 py-16 text-center">
        <h1 className="mb-2 font-['Outfit'] text-2xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-3xl">
          Brand Not Found
        </h1>
        <p className="mb-8 max-w-md text-sm text-gray-500 dark:text-zinc-400 sm:text-base">
          The requested mobile brand is not recognized in our catalog.
        </p>
        <button
          onClick={onNavigateToHome}
          className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-orange-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-orange-700 active:scale-95"
        >
          <span>Back to Catalog</span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    );
  }

  return (
    <BrandPage
      brandName={matchedBrand.name}
      onBackToHome={onNavigateToHome}
      onSelectPhone={onSelectPhone}
      onToggleCompare={onToggleCompare}
      comparedPhoneIds={comparedPhones.map((p) => p.id)}
    />
  );
};

// Graceful 404 Route
const NotFoundRoute: React.FC<{ onNavigateToHome: () => void }> = ({ onNavigateToHome }) => (
  <div className="flex min-h-[65vh] flex-col items-center justify-center px-4 py-16 text-center">
    <h1 className="mb-2 font-['Outfit'] text-2xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-3xl">
      Page Not Found
    </h1>
    <p className="mb-8 max-w-md text-sm text-gray-500 dark:text-zinc-400 sm:text-base">
      The page you are looking for does not exist or has been moved.
    </p>
    <button
      id="404-back-to-home-btn"
      onClick={onNavigateToHome}
      className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-orange-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-orange-700 active:scale-95"
    >
      <span>Back to Home</span>
      <ArrowRight className="h-4 w-4" />
    </button>
  </div>
);

export default function App() {
  const navigate = useNavigate();
  const location = useLocation();

  // Home filtering state preserved across views & back navigation
  const [activeFilter, setActiveFilter] = useState<FilterCategory>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedBrand, setSelectedBrand] = useState<string | null>(null);

  // Scroll & Back Restoration State
  const [lastViewedPhoneId, setLastViewedPhoneId] = useState<string | null>(null);

  // Compared phones list (up to 2)
  const [comparedPhones, setComparedPhones] = useState<PhoneSpec[]>([]);

  // Theme State ('light' | 'dark') - default to 'light' mode on initial visit
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof window !== 'undefined') {
      try {
        const saved = localStorage.getItem('theme');
        if (saved === 'dark' || saved === 'light') return saved;
      } catch {
        // Fallback if localStorage is inaccessible
      }
    }
    return 'light';
  });

  // Sync theme with <html> class & localStorage
  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    try {
      localStorage.setItem('theme', theme);
    } catch {
      // ignore
    }
  }, [theme]);

  // Dynamic canonical synchronization for client-side navigation & SEO
  useEffect(() => {
    try {
      let canonicalLink = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
      if (!canonicalLink) {
        canonicalLink = document.createElement('link');
        canonicalLink.rel = 'canonical';
        document.head.appendChild(canonicalLink);
      }
      const cleanPath = location.pathname === '/' ? '/' : location.pathname;
      canonicalLink.href = `https://pakmobilearena.online${cleanPath}`;
    } catch {
      // Safe fallback
    }
  }, [location.pathname]);

  // Scroll restoration to last viewed phone card when navigating back to home
  useEffect(() => {
    if (location.pathname === '/' && lastViewedPhoneId) {
      const timer = setTimeout(() => {
        const element = document.getElementById(`phone-card-${lastViewedPhoneId}`);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }, 120);
      return () => clearTimeout(timer);
    }
  }, [location.pathname, lastViewedPhoneId]);

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  // Navigation handlers utilizing React Router routes
  const handleNavigateToHome = () => {
    setSelectedBrand(null);
    setActiveFilter('all');
    setSearchQuery('');
    setLastViewedPhoneId(null);
    navigate('/');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectBrand = (brand: string) => {
    setSelectedBrand(brand);
    setActiveFilter('all');
    setSearchQuery('');
    navigate('/');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectCategory = (category: FilterCategory) => {
    setActiveFilter(category);
    setSelectedBrand(null);
    setSearchQuery('');
    navigate('/');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectPhone = (phone: PhoneSpec) => {
    setLastViewedPhoneId(phone.id);
    navigate(`/phone/${phone.id}`);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleNavigateToCompare = () => {
    navigate('/compare');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigateToNews = () => {
    navigate('/news');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectArticle = (slug: string) => {
    navigate(`/news/${slug}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleCompare = (phone: PhoneSpec) => {
    setComparedPhones((prev) => {
      const exists = prev.some((p) => p.id === phone.id);
      if (exists) {
        return prev.filter((p) => p.id !== phone.id);
      } else {
        if (prev.length >= 2) {
          return [prev[1], phone];
        }
        return [...prev, phone];
      }
    });
  };

  const handleRemoveComparedPhone = (phoneId: string) => {
    setComparedPhones((prev) => prev.filter((p) => p.id !== phoneId));
  };

  const handleAddComparedPhone = (phone: PhoneSpec) => {
    if (comparedPhones.length < 2 && !comparedPhones.some((p) => p.id === phone.id)) {
      setComparedPhones((prev) => [...prev, phone]);
    }
  };

  const handleClearAllCompared = () => {
    setComparedPhones([]);
  };

  const handleResetFilters = () => {
    setActiveFilter('all');
    setSelectedBrand(null);
    setSearchQuery('');
  };

  // Derive active navigation tab from current location
  const activeNavView: NavbarActiveView = useMemo(() => {
    if (location.pathname.startsWith('/news')) return 'news';
    if (location.pathname === '/compare') return 'compare';
    if (location.pathname.startsWith('/phone/')) return 'phone-detail';
    if (selectedBrand && selectedBrand !== 'all') return 'brand';
    return 'home';
  }, [location.pathname, selectedBrand]);

  const showCompareDock =
    (location.pathname === '/' || location.pathname.startsWith('/brand')) && comparedPhones.length > 0;

  return (
    <div className="flex min-h-screen flex-col bg-gray-50 font-sans text-gray-900 transition-colors duration-200 selection:bg-orange-100 selection:text-orange-900 dark:bg-zinc-950 dark:text-zinc-100 dark:selection:bg-orange-900/60 dark:selection:text-orange-200">
      {/* 1. Header Navbar */}
      <Navbar
        onNavigateToHome={handleNavigateToHome}
        onNavigateToCompare={handleNavigateToCompare}
        onNavigateToNews={handleNavigateToNews}
        onSelectBrand={handleSelectBrand}
        onSelectPhone={handleSelectPhone}
        compareCount={comparedPhones.length}
        activeView={activeNavView}
        selectedBrand={selectedBrand}
        theme={theme}
        onToggleTheme={handleToggleTheme}
        searchQuery={searchQuery}
        onSearchChange={(q) => {
          setSearchQuery(q);
          setSelectedBrand(null);
          if (location.pathname !== '/') navigate('/');
        }}
      />

      {/* 2. Routes & Page Body */}
      <main className="flex-1">
        <Routes>
          {/* News Routes */}
          <Route
            path="/news"
            element={
              <News
                onNavigateToHome={handleNavigateToHome}
                onNavigateToCompare={handleNavigateToCompare}
              />
            }
          />
          <Route
            path="/news/:slug"
            element={
              <NewsDetail
                onNavigateToHome={handleNavigateToHome}
                onNavigateToCompare={handleNavigateToCompare}
              />
            }
          />

          {/* Consistent Phone Detail Route */}
          <Route
            path="/phone/:id"
            element={
              <PhoneDetailRoute
                onNavigateToHome={handleNavigateToHome}
                onSelectBrand={handleSelectBrand}
                onToggleCompare={handleToggleCompare}
                comparedPhones={comparedPhones}
                onNavigateToCompare={handleNavigateToCompare}
                onSelectPhone={handleSelectPhone}
              />
            }
          />

          {/* Compare Route */}
          <Route
            path="/compare"
            element={
              <ComparePage
                comparedPhones={comparedPhones}
                onRemovePhone={handleRemoveComparedPhone}
                onAddPhone={handleAddComparedPhone}
                onSelectPhone={handleSelectPhone}
                onBackToHome={handleNavigateToHome}
              />
            }
          />

          {/* Optional Brand Route */}
          <Route
            path="/brand/:brand"
            element={
              <BrandRoute
                onNavigateToHome={handleNavigateToHome}
                onSelectPhone={handleSelectPhone}
                onToggleCompare={handleToggleCompare}
                comparedPhones={comparedPhones}
              />
            }
          />

          {/* Home Catalog Route */}
          <Route
            path="/"
            element={
              <Home
                activeFilter={activeFilter}
                setActiveFilter={setActiveFilter}
                searchQuery={searchQuery}
                setSearchQuery={setSearchQuery}
                selectedBrand={selectedBrand}
                setSelectedBrand={setSelectedBrand}
                onResetFilters={handleResetFilters}
                onSelectPhone={handleSelectPhone}
                onToggleCompare={handleToggleCompare}
                comparedPhoneIds={comparedPhones.map((p) => p.id)}
                onNavigateToNews={handleNavigateToNews}
                onSelectArticle={handleSelectArticle}
              />
            }
          />

          {/* Graceful 404 Catch-All Route */}
          <Route path="*" element={<NotFoundRoute onNavigateToHome={handleNavigateToHome} />} />
        </Routes>
      </main>

      {/* Floating Compare Dock on Home/Brand views when devices are selected */}
      {showCompareDock && (
        <aside
          id="floating-compare-bar"
          aria-label="Smartphone Comparison Dock"
          className="fixed bottom-4 left-1/2 z-40 flex max-w-[96vw] -translate-x-1/2 items-center gap-2 rounded-2xl border border-gray-200 bg-white/95 p-2.5 px-3 shadow-2xl backdrop-blur-2xl animate-in slide-in-from-bottom-6 duration-200 dark:border-white/10 dark:bg-zinc-900/90 dark:shadow-black/80 sm:bottom-6 sm:max-w-fit sm:gap-3.5 sm:p-3 sm:px-4"
        >
          {/* Absolute Top-Right Dismiss Button */}
          <button
            id="floating-dismiss-compare-btn"
            onClick={handleClearAllCompared}
            aria-label="Dismiss and clear all compared smartphones"
            title="Clear and close comparison dock"
            className="absolute -right-2.5 -top-2.5 z-50 flex h-6 w-6 items-center justify-center rounded-full border border-gray-300 bg-white text-gray-400 shadow-md transition-all hover:bg-rose-50 hover:text-rose-600 focus:outline-none dark:border-white/15 dark:bg-zinc-800 dark:text-zinc-400 dark:hover:bg-rose-950/50 dark:hover:text-rose-400"
          >
            <X className="h-3.5 w-3.5" />
          </button>

          <div className="flex shrink-0 items-center gap-2">
            <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-xl border border-orange-200 bg-orange-50 text-xs font-bold text-orange-700 sm:h-8 sm:w-8 dark:border-orange-800/60 dark:bg-orange-950/60 dark:text-orange-400">
              <Scale className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
            </div>
            <div className="hidden sm:block">
              <div className="text-xs font-bold text-gray-900 dark:text-white">
                {comparedPhones.length} of 2 Devices
              </div>
              <div className="text-[10px] text-gray-500 dark:text-zinc-400">1v1 Comparison</div>
            </div>
          </div>

          {/* Mini Phone Avatars */}
          <div className="flex shrink-0 items-center gap-1 sm:gap-1.5">
            {comparedPhones.map((phone) => (
              <div
                key={phone.id}
                className="group relative shrink-0 rounded-xl border border-gray-200 bg-gray-50 p-1 dark:border-white/10 dark:bg-white/10"
              >
                <img
                  src={phone.image}
                  alt={phone.name}
                  className="h-6 w-6 object-contain sm:h-7 sm:w-7"
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    const img = e.currentTarget;
                    if (!img.src.endsWith('phone-placeholder.svg')) img.src = PLACEHOLDER;
                  }}
                />
                <button
                  onClick={() => handleRemoveComparedPhone(phone.id)}
                  aria-label={`Remove ${phone.name} from comparison`}
                  className="absolute -right-1.5 -top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-rose-500 text-[10px] text-white opacity-0 transition-opacity group-hover:opacity-100"
                >
                  <X className="h-2.5 w-2.5" />
                </button>
              </div>
            ))}
          </div>

          <button
            id="floating-open-compare-page-btn"
            onClick={handleNavigateToCompare}
            className="flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl bg-orange-600 px-3.5 py-2 text-xs font-bold text-white shadow-sm transition-all hover:bg-orange-700 sm:px-4"
          >
            <span>Compare ({comparedPhones.length})</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </aside>
      )}

      {/* 3. Footer */}
      <Footer
        onNavigateToCompare={handleNavigateToCompare}
        onNavigateToNews={handleNavigateToNews}
        onNavigateToHome={handleNavigateToHome}
        onSelectBrand={handleSelectBrand}
        onSelectCategory={handleSelectCategory}
      />
    </div>
  );
}
