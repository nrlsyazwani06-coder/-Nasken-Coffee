import React, { useState } from 'react';
import { ArrowUpRight, RotateCcw, Search, X } from 'lucide-react';
import { NEWS_ARTICLES, NewsArticle, NewsCategory } from '../data/naskenData';
import { filterNewsArticles, formatArticleCountLabel } from '../utils/newsLogic';
import { NewsVisualArtwork } from './NaskenVisuals';
import { Breadcrumb } from './Breadcrumb';

interface NewsSectionProps {
  selectedArticleId: string | null;
  onSelectArticle: (id: string | null) => void;
  onNavigateHome: () => void;
}

const CATEGORIES: ('All categories' | NewsCategory)[] = [
  'All categories',
  'Cawangan',
  'Info',
  'Uncategorized',
];

export function NewsSection({
  selectedArticleId,
  onSelectArticle,
  onNavigateHome,
}: NewsSectionProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [category, setCategory] = useState<'All categories' | NewsCategory>('All categories');

  const filtered = filterNewsArticles(NEWS_ARTICLES, searchQuery, category);
  const activeArticle: NewsArticle | undefined = NEWS_ARTICLES.find(
    (a) => a.id === selectedArticleId
  );

  const handleReset = () => {
    setSearchQuery('');
    setCategory('All categories');
  };

  return (
    <div>
      {/* Deep Forest Green Header Banner matching naskencoffee.com/news-promotions/ */}
      <section className="bg-[#163828] text-white py-12 md:py-16">
        <div className="max-w-[1280px] mx-auto px-5 md:px-8 space-y-8">
          <Breadcrumb
            currentLabel="News & Promotion"
            onNavigateHome={onNavigateHome}
            tone="dark"
          />

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div>
              <p className="text-xs font-semibold tracking-wider uppercase text-[#F5B82E] mb-3">
                NASKEN COFFEE
              </p>
              <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight leading-[1.03] text-white">
                News &amp;{' '}
                <br />
                Promotions
              </h1>
            </div>

            <div className="border-t border-white/25 pt-3 md:min-w-[200px]">
              <p className="text-xs font-bold tracking-wider uppercase text-white">
                NASKEN COFFEE
              </p>
              <p className="text-xs text-[#C6D5CC] mt-1">News / Events / Community</p>
            </div>
          </div>
        </div>
      </section>

      {/* Filter Bar & Grid */}
      <section className="max-w-[1280px] mx-auto px-5 md:px-8 py-10 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
          <div className="md:col-span-9">
            <label
              htmlFor="news-search"
              className="block text-xs font-semibold text-[#394A40] mb-1.5"
            >
              Explore our stories
            </label>
            <div className="relative">
              <Search
                className="w-4 h-4 text-[#5B6B61] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="news-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search news and promotions.."
                className="w-full pl-10 pr-4 py-2.5 text-sm bg-white border border-[#D4CBB8] rounded-md text-[#17231C] placeholder:text-[#728278] focus:outline-none focus:border-[#163828]"
              />
            </div>
          </div>

          <div className="md:col-span-3">
            <label
              htmlFor="news-category"
              className="block text-xs font-semibold text-[#394A40] mb-1.5"
            >
              Category
            </label>
            <select
              id="news-category"
              value={category}
              onChange={(e) =>
                setCategory(e.target.value as 'All categories' | NewsCategory)
              }
              className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D4CBB8] rounded-md text-[#17231C] focus:outline-none focus:border-[#163828]"
            >
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex items-center justify-between text-xs text-[#5B6B61]">
          <span className="tabular-nums">
            {formatArticleCountLabel(filtered.length, NEWS_ARTICLES.length)}
          </span>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 font-medium text-[#314137] hover:text-[#163828] underline underline-offset-4"
          >
            <span>Reset filters</span>
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>

        {filtered.length === 0 ? (
          <div className="bg-white border border-[#DFD9CD] rounded-xl p-10 text-center space-y-3">
            <p className="text-base font-bold text-[#17231C]">No stories found</p>
            <p className="text-sm text-[#5B6B61]">
              Try a different keyword or reset your category filter.
            </p>
            <button
              type="button"
              onClick={handleReset}
              className="px-4 py-2 rounded-lg bg-[#163828] text-white text-xs font-semibold"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 pt-2">
            {filtered.map((article) => (
              <article
                key={article.id}
                className="flex flex-col justify-between bg-white border border-[#DFD9CD] rounded-xl overflow-hidden"
              >
                <div>
                  <div className="aspect-[4/3] w-full overflow-hidden">
                    <NewsVisualArtwork theme={article.visualTheme} title={article.title} />
                  </div>
                  <div className="p-5">
                    <div className="flex items-center justify-between text-xs text-[#5B6B61]">
                      <span>{article.date}</span>
                      <span>{article.category}</span>
                    </div>
                    <h2 className="text-lg font-bold text-[#17231C] mt-2.5 leading-snug">
                      {article.title}
                    </h2>
                    <p className="text-sm text-[#4D5E53] mt-2.5 leading-relaxed">
                      {article.excerpt}
                    </p>
                  </div>
                </div>

                <div className="px-5 pb-5">
                  <button
                    type="button"
                    onClick={() => onSelectArticle(article.id)}
                    className="inline-flex items-center gap-3 text-xs font-semibold text-[#17231C] hover:text-[#163828] border-b border-[#C9C1B2] pb-1.5 transition-colors"
                  >
                    <span>Read More</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* Article Reader Modal */}
      {activeArticle && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="article-modal-title"
          className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4"
        >
          <div className="bg-white border border-[#DFD9CD] rounded-2xl max-w-2xl w-full max-h-[88vh] overflow-y-auto shadow-2xl">
            <div className="aspect-[16/9] w-full overflow-hidden">
              <NewsVisualArtwork
                theme={activeArticle.visualTheme}
                title={activeArticle.title}
              />
            </div>

            <div className="p-6 md:p-8 space-y-4">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-2 text-xs text-[#5B6B61]">
                  <span>{activeArticle.date}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeArticle.category}</span>
                  {activeArticle.locationLabel && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span>{activeArticle.locationLabel}</span>
                    </>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => onSelectArticle(null)}
                  aria-label="Close article"
                  className="p-1.5 rounded-lg text-[#4D5E53] hover:bg-[#EFE8D8]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <h2
                id="article-modal-title"
                className="text-2xl font-bold text-[#17231C] leading-snug"
              >
                {activeArticle.title}
              </h2>

              <div className="space-y-3 text-sm md:text-base text-[#394A40] leading-relaxed">
                {activeArticle.fullContent.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>

              <div className="pt-4 border-t border-[#DFD9CD] flex justify-end">
                <button
                  type="button"
                  onClick={() => onSelectArticle(null)}
                  className="px-5 py-2.5 rounded-lg bg-[#163828] text-white text-xs font-semibold hover:bg-[#1F4A35]"
                >
                  Back to News &amp; Promotions
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
