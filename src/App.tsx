import React, { useState, useEffect, useMemo } from 'react';
import { Routes, Route, useNavigate, useLocation, useParams } from 'react-router-dom';
import { FilterCategory, PhoneSpec } from './types';
import { PHONES_DATA, BRANDS } from './data/phones';
import { SECTIONS, getSectionPhones } from './data/sections';
import { getNewsArticleBySlug } from './data/news';
import { SectionPage } from './pages/SectionPage';
import { Navbar, NavbarActiveView } from './components/Navbar';
import { Home } from './pages/Home';
import { BrandPage } from './components/BrandPage';
import { PhoneDetailPage } from './components/PhoneDetailPage';
import { ComparePage } from './components/ComparePage';
import News from './pages/News';
import NewsDetail from './pages/NewsDetail';
import { Footer } from './components/Footer';
import { TrustStrip } from './components/TrustStrip';
import { Scale, ArrowRight, X, Smartphone } from 'lucide-react';

export type AppView = 'home' | 'brand' | 'phone-detail' | 'compare' | 'section' | 'news';

// Graceful Phone Detail Route with dynamic parameter lookup and friendly not-found state
interface PhoneDetailRouteProps {
  onNavigateToHome: () => void;
  onGoBack: () => void;
  onSelectBrand: (brand: string) => void;
  onToggleCompare: (phone: PhoneSpec) => void;
  comparedPhones: PhoneSpec[];
  onNavigateToCompare: () => void;
  onSelectPhone: (phone: PhoneSpec) => void;
  onAskAi?: (prompt: string) => void;
}

const PhoneDetailRoute: React.FC<PhoneDetailRouteProps> = ({
  onNavigateToHome,
  onGoBack,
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
      <div className="min-h-[65vh] flex flex-col items-center justify-center px-4 py-16 text-center">
        <div className="w-16 h-16 rounded-2xl bg-slate-100 dark:bg-zinc-800 text-slate-500 dark:text-zinc-400 flex items-center justify-center mb-4 border border-slate-200 dark:border-zinc-700 shadow-xs">
          <Smartphone className="w-8 h-8 text-orange-600 dark:text-orange-400" />
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-gray-900 dark:text-white font-['Outfit'] mb-2">
          Smartphone Not Found
        </h1>
        <p className="text-sm sm:text-base text-gray-500 dark:text-zinc-400 max-w-md mb-8">
          The requested device specification is not available in our verified Pakistani database.
        </p>
        <button
          id="not-found-back-home-btn"
          onClick={onNavigateToHome}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-semibold text-sm transition-all shadow-xs shadow-orange-600/20 active:scale-95 cursor-pointer"
        >
          <span>Back to Phone Catalog</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    );
  }

  return (
    <PhoneDetailPage
      key={phone.id}
      phone={phone}
      onBack={onGoBack}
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
  onGoBack: () => void;
  onSelectPhone: (phone: PhoneSpec) => void;
  onToggleCompare: (phone: PhoneSpec) => void;
  comparedPhones: PhoneSpec[];
}> = ({ onNavigateToHome, onGoBack, onSelectPhone, onToggleCompare, comparedPhones }) => {
  const { brand } = useParams<{ brand: string }>();
  const matchedBrand = BRANDS.find(
    (b) => b.slug.toLowerCase() === brand?.toLowerCase() || b.name.toLowerCase() === brand?.toLowerCase()
  );

  if (!matchedBrand) {
    return (
      <div className="min-h-[65vh] flex flex-col items-center justify-center px-4 py-16 text-center">
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-gray-900 dark:text-white font-['Outfit'] mb-2">
          Brand Not Found
        </h1>
        <p className="text-sm sm:text-base text-gray-500 dark:text-zinc-400 max-w-md mb-8">
          The requested mobile brand is not recognized in our catalog.
        </p>
        <button
          onClick={onNavigateToHome}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-semibold text-sm transition-all shadow-xs shadow-orange-600/20 active:scale-95 cursor-pointer"
        >
          <span>Back to Catalog</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    );
  }

  return (
    <BrandPage
      brandName={matchedBrand.name}
      onBack={onGoBack}
      onSelectPhone={onSelectPhone}
      onToggleCompare={onToggleCompare}
      comparedPhoneIds={comparedPhones.map((p) => p.id)}
    />
  );
};

// Graceful 404 Route
const NotFoundRoute: React.FC<{ onNavigateToHome: () => void }> = ({ onNavigateToHome }) => (
  <div className="min-h-[65vh] flex flex-col items-center justify-center px-4 py-16 text-center">
    <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-gray-900 dark:text-white font-['Outfit'] mb-2">
      Page Not Found
    </h1>
    <p className="text-sm sm:text-base text-gray-500 dark:text-zinc-400 max-w-md mb-8">
      The page you are looking for does not exist or has been moved.
    </p>
    <button
      id="404-back-to-home-btn"
      onClick={onNavigateToHome}
      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-semibold text-sm transition-all shadow-xs shadow-orange-600/20 active:scale-95 cursor-pointer"
    >
      <span>Back to Home</span>
      <ArrowRight className="w-4 h-4" />
    </button>
  </div>
);

export default function App() {
  const navigate = useNavigate();
  const location = useLocation();

  // Home filtering state preserved across views & back navigation
  const [activeFilter, setActiveFilter] = useState<FilterCategory>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // The selected brand is DERIVED from the URL (/brand/:slug) — the URL
  // is the single source of truth. The old dual state (selectedBrand
  // state + route) drifted apart: a brand click pushed /brand/:slug AND
  // set state, so browser Back to '/' rendered the brand-filtered
  // catalog instead of home — a phantom intermediate view that took a
  // second Back to escape. Deriving from the route kills that drift.
  const selectedBrand = useMemo(() => {
    const match = location.pathname.match(/^\/brand\/([^/]+)$/);
    if (!match) return null;
    return BRANDS.find((b) => b.slug.toLowerCase() === match[1].toLowerCase())?.name ?? null;
  }, [location.pathname]);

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

  // Per-page SEO: unique title + meta description + canonical + OG/Twitter
  // tags for every route (phone, brand, section, news, compare, search).
  // Phone detail pages set their own tags too (PhoneDetailPage's effect
  // runs after this one and writes the same values).
  useEffect(() => {
    try {
      const site = 'https://pakmobilearena.online';
      const params = new URLSearchParams(location.search);
      const pageUrl = `${site}${location.pathname}`;
      let title = "PakMobile Arena — Pakistan's Premier Smartphone Specs & Prices";
      let description =
        'Explore smartphone specifications, daily updated Pakistani market prices (PKR), and compare mobile phones on PakMobile Arena.';
      let image: string | null = null;

      const phoneMatch = location.pathname.match(/^\/phone\/([^/]+)$/);
      const brandMatch = location.pathname.match(/^\/brand\/([^/]+)$/);
      const newsMatch = location.pathname.match(/^\/news\/([^/]+)$/);
      if (phoneMatch) {
        const phone = PHONES_DATA.find((p) => p.id === phoneMatch[1]);
        if (phone) {
          title = phone.metaTitle || `${phone.name} Price in Pakistan — PakMobile Arena`;
          description =
            phone.metaDescription ||
            `Official ${phone.name} price in Pakistan. View full specs, camera details, battery life, and prices.`;
          image = phone.image.startsWith('http') ? phone.image : `${site}${phone.image}`;
        }
      } else if (brandMatch) {
        const brand = BRANDS.find((b) => b.slug === brandMatch[1]);
        if (brand) {
          title = `${brand.name} Mobiles Price in Pakistan — PakMobile Arena`;
          description = `Explore the complete lineup of official ${brand.name} smartphones in Pakistan. Compare verified PKR retail market prices, camera & processor specifications.`;
        }
      } else if (location.pathname === '/compare') {
        title = 'Compare Smartphones — PakMobile Arena';
        description =
          'Side-by-side smartphone comparison with Pakistan market prices (PKR). Compare specs, cameras, batteries and prices.';
      } else if (location.pathname === '/news') {
        title = 'Mobile News — PakMobile Arena';
        description = 'Latest mobile news, launches, price updates and market trends from Pakistan.';
      } else if (newsMatch) {
        const article = getNewsArticleBySlug(newsMatch[1]);
        if (article) {
          title = article.metaTitle || `${article.title} — PakMobile Arena`;
          description = article.metaDescription || article.summary;
          const img = article.imageUrl || article.image;
          if (img) image = img.startsWith('http') ? img : `${site}${img}`;
        }
      } else if (location.pathname === '/search') {
        const q = params.get('q') ?? '';
        title = q ? `Search results for "${q}" — PakMobile Arena` : 'Search Mobiles — PakMobile Arena';
        description = q ? `Mobiles matching "${q}" with prices in Pakistan.` : description;
      } else {
        const section = SECTIONS.find((sec) => `/${sec.slug}` === location.pathname);
        if (section) {
          title = `${section.title} — PakMobile Arena`;
          description = `${section.subtitle} Browse ${getSectionPhones(section.slug).length} phones with prices in Pakistan.`;
        }
      }

      document.title = title;
      const setMetaTag = (attr: string, key: string, content: string) => {
        let tag = document.querySelector(`meta[${attr}="${key}"]`);
        if (!tag) {
          tag = document.createElement('meta');
          tag.setAttribute(attr, key);
          document.head.appendChild(tag);
        }
        tag.setAttribute('content', content);
      };
      setMetaTag('name', 'description', description);
      setMetaTag('property', 'og:title', title);
      setMetaTag('property', 'og:description', description);
      setMetaTag('property', 'og:url', pageUrl);
      setMetaTag('property', 'og:type', phoneMatch ? 'product' : 'website');
      setMetaTag('name', 'twitter:card', 'summary_large_image');
      setMetaTag('name', 'twitter:title', title);
      setMetaTag('name', 'twitter:description', description);
      if (image) {
        setMetaTag('property', 'og:image', image);
        setMetaTag('name', 'twitter:image', image);
      }
      let canonicalLink = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
      if (!canonicalLink) {
        canonicalLink = document.createElement('link');
        canonicalLink.rel = 'canonical';
        document.head.appendChild(canonicalLink);
      }
      canonicalLink.href = pageUrl;
    } catch {
      // Safe fallback
    }
  }, [location.pathname, location.search]);

  // Restore the search query when a shared /search link is opened
  useEffect(() => {
    if (location.pathname === '/search') {
      const q = new URLSearchParams(location.search).get('q') ?? '';
      if (q !== searchQuery) setSearchQuery(q);
    }
  }, [location.pathname, location.search, searchQuery]);

  // Restore a shared comparison from /compare?phones=id1,id2
  useEffect(() => {
    if (location.pathname !== '/compare') return;
    const raw = new URLSearchParams(location.search).get('phones');
    if (!raw) return; // no param: the state->URL effect below writes it
    const ids = raw
      .split(',')
      .filter(Boolean)
      .filter((id) => PHONES_DATA.some((p) => p.id === id));
    const current = comparedPhones.map((p) => p.id);
    if (ids.length !== current.length || ids.some((id, i) => id !== current[i])) {
      setComparedPhones(ids.map((id) => PHONES_DATA.find((p) => p.id === id)!));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.pathname, location.search]);

  // Keep /compare shareable: the URL carries the compared phone ids.
  // location.search is a dep on purpose: the restore effect can land the
  // strip-navigation after the state update, and without it this effect
  // would see the old search with the new state and never re-run.
  useEffect(() => {
    if (location.pathname !== '/compare') return;
    const ids = comparedPhones.map((p) => p.id).join(',');
    const current = new URLSearchParams(location.search).get('phones') ?? '';
    if (current !== ids) {
      navigate(ids ? `/compare?phones=${ids}` : '/compare', { replace: true });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [comparedPhones, location.pathname, location.search]);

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
    setActiveFilter('all');
    setSearchQuery('');
    setLastViewedPhoneId(null);
    // Never push a duplicate '/' entry when already home.
    if (location.pathname !== '/') navigate('/');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // In-page "Back" buttons must behave like the browser Back button:
  // one real step back, never a push to '/'. Pushing '/' here created a
  // forward loop (brand page -> Back -> home -> browser Back -> brand
  // page again). React Router stores the history position in
  // window.history.state.idx (0 on the first entry): only go back when
  // there really is a previous entry; a deep link (idx 0) falls back to
  // home instead of exiting to the tab's blank page. (history.length
  // alone can't tell — it counts the blank start page too.)
  const handleGoBack = () => {
    const idx = window.history.state?.idx;
    if (typeof idx === 'number' ? idx > 0 : window.history.length > 1) {
      navigate(-1);
    } else {
      navigate('/', { replace: true });
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectBrand = (brand: string) => {
    setActiveFilter('all');
    setSearchQuery('');
    if (brand === 'all') {
      if (location.pathname !== '/') navigate('/');
    } else {
      const slug = BRANDS.find((b) => b.name === brand)?.slug || brand.toLowerCase();
      // One push only — and never a duplicate entry for the brand already open.
      if (location.pathname !== `/brand/${slug}`) navigate(`/brand/${slug}`);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Search: the URL carries the query (/search?q=iphone) so a shared
  // search link restores the same results. The FIRST step into /search
  // is a PUSH so browser Back returns home; further keystrokes replace
  // so typing adds no history entries. The push/replace decision reads
  // window.location (live), not the render closure's location — with
  // fast typing the closure is still stale from before the first push
  // and a second keystroke would push a duplicate /search entry.
  const handleSearchChange = (query: string) => {
    setSearchQuery(query);
    const q = query.trim();
    const onSearchPage = window.location.pathname === '/search';
    if (q) {
      if (!onSearchPage || new URLSearchParams(window.location.search).get('q') !== q) {
        navigate(`/search?q=${encodeURIComponent(q)}`, { replace: onSearchPage });
      }
    } else if (onSearchPage) {
      navigate('/', { replace: true });
    }
  };

  const handleSelectPhone = (phone: PhoneSpec) => {
    setLastViewedPhoneId(phone.id);
    navigate(`/phone/${phone.id}`);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleNavigateToCompare = () => {
    if (location.pathname !== '/compare') navigate('/compare');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigateToNews = () => {
    if (location.pathname !== '/news') navigate('/news');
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
    setSearchQuery('');
  };

  // Derive active navigation tab from current location
  const activeNavView: NavbarActiveView = useMemo(() => {
    if (location.pathname.startsWith('/news')) return 'news';
    if (location.pathname === '/compare') return 'compare';
    if (location.pathname.startsWith('/phone/')) return 'phone-detail';
    if (location.pathname.startsWith('/brand/')) return 'brand';
    if (selectedBrand && selectedBrand !== 'all') return 'brand';
    if (
      ['/newly-launched', '/trending', '/budget-phones', '/top-deals', '/all-mobiles'].includes(
        location.pathname
      ) ||
      location.pathname === '/search'
    )
      return 'section';
    return 'home';
  }, [location.pathname, selectedBrand]);

  // Home element shared by '/' and '/search' so the same Home instance
  // (and the search input focus) survives the route switch while typing.
  const homeElement = (
    <Home
      activeFilter={activeFilter}
      setActiveFilter={setActiveFilter}
      searchQuery={searchQuery}
      setSearchQuery={handleSearchChange}
      selectedBrand={selectedBrand}
      onResetFilters={handleResetFilters}
      onSelectPhone={handleSelectPhone}
      onToggleCompare={handleToggleCompare}
      comparedPhoneIds={comparedPhones.map((p) => p.id)}
    />
  );

  const showCompareDock =
    (location.pathname === '/' || location.pathname.startsWith('/brand')) && comparedPhones.length > 0;

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-zinc-950 text-gray-900 dark:text-zinc-100 font-sans flex flex-col selection:bg-orange-100 selection:text-orange-900 dark:selection:bg-orange-900/60 dark:selection:text-orange-200 transition-colors duration-200">
      {/* 1. Header Navbar */}
      <Navbar
        onNavigateToHome={handleNavigateToHome}
        onNavigateToCompare={handleNavigateToCompare}
        onNavigateToNews={handleNavigateToNews}
        onSelectBrand={handleSelectBrand}
        compareCount={comparedPhones.length}
        activeView={activeNavView}
        selectedBrand={selectedBrand}
        theme={theme}
        onToggleTheme={handleToggleTheme}
        searchQuery={searchQuery}
        onSearchChange={handleSearchChange}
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
                onGoBack={handleGoBack}
              />
            }
          />

          {/* Consistent Phone Detail Route */}
          <Route
            path="/phone/:id"
            element={
              <PhoneDetailRoute
                onNavigateToHome={handleNavigateToHome}
                onGoBack={handleGoBack}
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
                onBack={handleGoBack}
              />
            }
          />

          {/* Home section pages — each with its own shareable URL */}
          <Route
            path="/newly-launched"
            element={
              <SectionPage
                slug="newly-launched"
                onGoBack={handleGoBack}
                onSelectPhone={handleSelectPhone}
                onToggleCompare={handleToggleCompare}
                comparedPhoneIds={comparedPhones.map((p) => p.id)}
              />
            }
          />
          <Route
            path="/trending"
            element={
              <SectionPage
                slug="trending"
                onGoBack={handleGoBack}
                onSelectPhone={handleSelectPhone}
                onToggleCompare={handleToggleCompare}
                comparedPhoneIds={comparedPhones.map((p) => p.id)}
              />
            }
          />
          <Route
            path="/budget-phones"
            element={
              <SectionPage
                slug="budget-phones"
                onGoBack={handleGoBack}
                onSelectPhone={handleSelectPhone}
                onToggleCompare={handleToggleCompare}
                comparedPhoneIds={comparedPhones.map((p) => p.id)}
              />
            }
          />
          <Route
            path="/top-deals"
            element={
              <SectionPage
                slug="top-deals"
                onGoBack={handleGoBack}
                onSelectPhone={handleSelectPhone}
                onToggleCompare={handleToggleCompare}
                comparedPhoneIds={comparedPhones.map((p) => p.id)}
              />
            }
          />
          <Route
            path="/all-mobiles"
            element={
              <SectionPage
                slug="all-mobiles"
                onGoBack={handleGoBack}
                onSelectPhone={handleSelectPhone}
                onToggleCompare={handleToggleCompare}
                comparedPhoneIds={comparedPhones.map((p) => p.id)}
              />
            }
          />

          {/* Search results — the URL carries the query (?q=) */}
          <Route path="/search" element={homeElement} />

          {/* Optional Brand Route */}
          <Route
            path="/brand/:brand"
            element={
              <BrandRoute
                onNavigateToHome={handleNavigateToHome}
                onGoBack={handleGoBack}
                onSelectPhone={handleSelectPhone}
                onToggleCompare={handleToggleCompare}
                comparedPhones={comparedPhones}
              />
            }
          />

          {/* Home Catalog Route */}
          <Route path="/" element={homeElement} />

          {/* Graceful 404 Catch-All Route */}
          <Route path="*" element={<NotFoundRoute onNavigateToHome={handleNavigateToHome} />} />
        </Routes>
      </main>

      {/* Floating Compare Dock on Home/Brand views when devices are selected */}
      {showCompareDock && (
        <aside
          id="floating-compare-bar"
          aria-label="Smartphone Comparison Dock"
          className="fixed bottom-4 sm:bottom-6 left-1/2 -translate-x-1/2 z-40 bg-white/95 dark:bg-zinc-900/90 backdrop-blur-2xl border border-gray-200 dark:border-white/10 shadow-2xl dark:shadow-black/80 rounded-2xl p-2.5 sm:p-3 px-3 sm:px-4 flex items-center gap-2 sm:gap-3.5 animate-in slide-in-from-bottom-6 duration-200 max-w-[96vw] sm:max-w-fit relative"
        >
          {/* Absolute Top-Right Dismiss Button */}
          <button
            id="floating-dismiss-compare-btn"
            onClick={handleClearAllCompared}
            aria-label="Dismiss and clear all compared smartphones"
            title="Clear and close comparison dock"
            className="absolute -top-2.5 -right-2.5 w-6 h-6 bg-white dark:bg-zinc-800 hover:bg-rose-50 dark:hover:bg-rose-950/50 text-gray-400 dark:text-zinc-400 hover:text-rose-600 dark:hover:text-rose-400 rounded-full border border-gray-300 dark:border-white/15 shadow-md flex items-center justify-center transition-all z-50 focus:outline-none"
          >
            <X className="w-3.5 h-3.5" />
          </button>

          <div className="flex items-center gap-2 flex-shrink-0">
            <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-xl bg-orange-50 dark:bg-orange-950/60 text-orange-700 dark:text-orange-400 flex items-center justify-center font-bold text-xs border border-orange-200 dark:border-orange-800/60 flex-shrink-0">
              <Scale className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </div>
            <div className="hidden sm:block">
              <div className="text-xs font-bold text-gray-900 dark:text-white">
                {comparedPhones.length} of 2 Devices
              </div>
              <div className="text-[10px] text-gray-500 dark:text-zinc-400">1v1 Comparison</div>
            </div>
          </div>

          {/* Mini Phone Avatars */}
          <div className="flex items-center gap-1 sm:gap-1.5 flex-shrink-0">
            {comparedPhones.map((phone) => (
              <div
                key={phone.id}
                className="relative group bg-gray-50 dark:bg-white/10 rounded-xl p-1 border border-gray-200 dark:border-white/10 flex-shrink-0"
              >
                <img
                  src={phone.image}
                  alt={phone.name}
                  className="w-6 h-6 sm:w-7 sm:h-7 object-contain"
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    e.currentTarget.src =
                      'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=800&q=80';
                  }}
                />
                <button
                  onClick={() => handleRemoveComparedPhone(phone.id)}
                  aria-label={`Remove ${phone.name} from comparison`}
                  className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-rose-500 text-white rounded-full flex items-center justify-center text-[10px] opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <X className="w-2.5 h-2.5" />
                </button>
              </div>
            ))}
          </div>

          <button
            id="floating-open-compare-page-btn"
            onClick={handleNavigateToCompare}
            className="px-3.5 sm:px-4 py-2 bg-orange-600 hover:bg-orange-700 text-white text-xs font-bold rounded-xl transition-all shadow-xs flex items-center gap-1.5 whitespace-nowrap flex-shrink-0"
          >
            <span>Compare ({comparedPhones.length})</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </aside>
      )}

      {/* 3. Trust strip + Footer */}
      <TrustStrip />
      <Footer
        onNavigateToCompare={handleNavigateToCompare}
        onNavigateToNews={handleNavigateToNews}
        onSelectBrand={handleSelectBrand}
      />
    </div>
  );
}
