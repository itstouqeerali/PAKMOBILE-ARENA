import React from 'react';
import { ArrowRight, Clock } from 'lucide-react';
import { getSortedNews } from '../data/news';

interface NewsTeaserProps {
  onNavigateToNews: () => void;
  onSelectArticle: (slug: string) => void;
}

/**
 * Latest mobile news — the 3 freshest articles, editorial teaser above the
 * full catalog. Keeps the site feeling alive between price updates.
 */
export const NewsTeaser: React.FC<NewsTeaserProps> = ({ onNavigateToNews, onSelectArticle }) => {
  const latest = getSortedNews().slice(0, 3);

  return (
    <section id="latest-news" aria-label="Latest mobile news" className="py-5 sm:py-6">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-3 flex items-end justify-between gap-3">
          <div>
            <h2 className="font-['Outfit'] text-xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-2xl">
              Latest Mobile News
            </h2>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-zinc-400 sm:text-sm">
              Launches, price drops and market updates from Pakistan.
            </p>
          </div>
          <button
            onClick={onNavigateToNews}
            className="flex shrink-0 items-center gap-1 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-orange-700 transition-colors hover:border-orange-300 hover:bg-orange-50 dark:border-white/10 dark:bg-white/5 dark:text-orange-400 dark:hover:bg-orange-950/40"
          >
            <span>All News</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {latest.map((article) => (
            <button
              key={article.id}
              onClick={() => onSelectArticle(article.slug)}
              className="group overflow-hidden rounded-2xl border border-slate-200 bg-white text-left shadow-sm transition-all hover:-translate-y-0.5 hover:border-orange-300 hover:shadow-md dark:border-white/10 dark:bg-zinc-900 dark:hover:border-orange-500/50"
            >
              <div className="relative h-36 overflow-hidden bg-slate-100 dark:bg-white/5">
                <img
                  src={article.imageUrl}
                  alt={article.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                  }}
                />
                <span className="absolute left-2.5 top-2.5 rounded-md bg-white/95 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-slate-600 shadow-sm dark:bg-zinc-800 dark:text-zinc-300">
                  {article.category}
                </span>
              </div>
              <div className="space-y-1.5 p-3.5">
                <h3 className="line-clamp-2 font-['Outfit'] text-sm font-bold leading-snug text-slate-900 group-hover:text-orange-600 dark:text-white dark:group-hover:text-orange-400">
                  {article.title}
                </h3>
                <p className="line-clamp-2 text-xs leading-relaxed text-slate-500 dark:text-zinc-400">
                  {article.summary}
                </p>
                <span className="flex items-center gap-1 pt-0.5 text-[11px] font-medium text-slate-400 dark:text-zinc-500">
                  <Clock className="h-3 w-3" />
                  {article.date}
                  {article.readTime ? ` · ${article.readTime}` : ''}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};
