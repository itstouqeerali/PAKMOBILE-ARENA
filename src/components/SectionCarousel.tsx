import React, { useRef } from 'react';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';

interface SectionCarouselProps {
  id: string;
  title: string;
  subtitle?: string;
  onViewAll?: () => void;
  viewAllLabel?: string;
  children: React.ReactNode;
}

/**
 * Horizontal snap carousel. The scroll container carries its own horizontal
 * padding so the last card is never clipped at the viewport edge, and the
 * section header + scroll controls sit above it.
 */
export const SectionCarousel: React.FC<SectionCarouselProps> = ({
  id,
  title,
  subtitle,
  onViewAll,
  viewAllLabel = 'View all',
  children,
}) => {
  const scroller = useRef<HTMLDivElement>(null);

  const scrollBy = (dir: 1 | -1) => {
    const el = scroller.current;
    if (!el) return;
    el.scrollBy({ left: dir * Math.min(el.clientWidth * 0.8, 640), behavior: 'smooth' });
  };

  return (
    <section id={id} aria-label={title} className="py-5 sm:py-6">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-3 flex items-end justify-between gap-3">
          <div>
            <h2 className="font-['Outfit'] text-xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-2xl">
              {title}
            </h2>
            {subtitle && <p className="mt-0.5 text-xs text-slate-500 dark:text-zinc-400 sm:text-sm">{subtitle}</p>}
          </div>
          <div className="flex shrink-0 items-center gap-2">
            {onViewAll && (
              <button
                onClick={onViewAll}
                className="flex items-center gap-1 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-orange-700 transition-colors hover:border-orange-300 hover:bg-orange-50 dark:border-white/10 dark:bg-white/5 dark:text-orange-400 dark:hover:bg-orange-950/40"
              >
                <span>{viewAllLabel}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            )}
            <div className="hidden gap-1.5 sm:flex">
              <button
                onClick={() => scrollBy(-1)}
                aria-label="Scroll left"
                className="rounded-full border border-slate-200 bg-white p-2 text-slate-600 transition-colors hover:border-orange-300 hover:text-orange-600 dark:border-white/10 dark:bg-white/5 dark:text-zinc-300"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                onClick={() => scrollBy(1)}
                aria-label="Scroll right"
                className="rounded-full border border-slate-200 bg-white p-2 text-slate-600 transition-colors hover:border-orange-300 hover:text-orange-600 dark:border-white/10 dark:bg-white/5 dark:text-zinc-300"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
      <div
        ref={scroller}
        className="no-scrollbar flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-1 pt-0.5 sm:px-6 lg:px-[max(2rem,calc((100vw-80rem)/2+2rem))]"
        style={{ scrollPaddingLeft: '1rem', scrollPaddingRight: '1rem' }}
      >
        {children}
      </div>
    </section>
  );
};
