import React from 'react';
import { ArrowUpRight, Coffee, Gamepad2, MapPin } from 'lucide-react';
import { GALLERY_ITEMS, NEWS_ARTICLES } from '../data/naskenData';
import { NavSection } from './Navbar';
import {
  HeroIcedLatteArtwork,
  MenuVisualArtwork,
  NewsVisualArtwork,
} from './NaskenVisuals';

interface HomeSectionProps {
  onNavigate: (section: NavSection) => void;
  onOpenGame: () => void;
  onSelectArticle: (id: string) => void;
}

export function HomeSection({
  onNavigate,
  onOpenGame,
  onSelectArticle,
}: HomeSectionProps) {
  const galleryItems = GALLERY_ITEMS;
  const latestNews = NEWS_ARTICLES.slice(0, 3);

  return (
    <div>
      {/* Hero Section matching Nasken Coffee signature aesthetic */}
      <section className="relative bg-[#163828] text-white overflow-hidden">
        {/* Warm beige podium band at bottom edge */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-20 md:h-28 bg-gradient-to-t from-[#E8DFCE] via-[#EDE6D7] to-[#163828]/0 pointer-events-none"
        />

        <div className="relative z-10 max-w-[1280px] mx-auto px-5 md:px-8 pt-10 pb-16 md:pt-14 md:pb-20 grid grid-cols-1 lg:grid-cols-12 items-center gap-10">
          <div className="lg:col-span-6 space-y-6">
            <p className="text-sm font-semibold tracking-wide text-[#F5B82E]">
              The East Coast&apos;s Preferred Coffee Shop
            </p>
            <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-extrabold tracking-tight leading-[1.08] text-white max-w-xl">
              Start Your Day With A Cup Of Nasken Coffee
            </h1>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('outlet')}
                className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-[#F5B82E] hover:bg-[#F7C752] text-[#17231C] font-bold text-sm transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <span>Located Us</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('menu')}
                className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-[#1F4A35] hover:bg-[#275B42] text-white border border-white/15 font-semibold text-sm transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B82E]"
              >
                <span>View All Menu</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <HeroIcedLatteArtwork />
          </div>
        </div>
      </section>

      {/* Hero Section ends */}

      {/* Our Gallery — Signature Combos & Drinks from User Screenshots */}
      <section className="relative overflow-hidden bg-[#211B17] text-[#F5F1E8] pb-16">
        <img
          src="/assets/aistudio/ededbc5ec936e3134b0bbaea59c76df7_01676d7f.jpg"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover pointer-events-none select-none"
        />

        <div className="relative z-10 overflow-hidden border-b border-white/20 bg-[#2A1C12] bg-[url('/assets/aistudio/e71c76147d62b2f93eafccb05ddafa13_3627739b.jpg')] bg-repeat-x bg-center bg-[length:auto_100%]">
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[#140D08]/35 pointer-events-none"
          />

          <div className="relative z-10 max-w-[1280px] mx-auto px-5 md:px-8 py-9 md:py-11 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="bg-[#160F0A]/80 border border-white/15 rounded-xl px-5 py-3.5 shadow-md">
              <p className="text-xs font-semibold tracking-wider uppercase text-[#F5B82E] mb-1">
                Nasken Signatures
              </p>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white">
                Our Gallery
              </h2>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('menu')}
              className="self-start sm:self-auto px-5 py-2.5 rounded-md bg-[#160F0A]/85 hover:bg-[#160F0A] border border-white/50 hover:border-[#F5B82E] hover:text-[#F5B82E] text-sm font-medium text-white shadow-md transition-colors whitespace-nowrap shrink-0"
            >
              View All Menu
            </button>
          </div>
        </div>

        <div className="relative z-10 max-w-[1280px] mx-auto px-5 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 pt-10">
            {galleryItems.map((item) => (
              <article
                key={item.id}
                className="flex flex-col bg-[#29221D]/90 border border-white/15 rounded-xl overflow-hidden shadow-lg transition-transform duration-150 hover:-translate-y-0.5"
              >
                <div className="aspect-[4/3] w-full overflow-hidden">
                  <MenuVisualArtwork visual={item.visual} title={item.name} />
                </div>

                <div className="p-6 flex flex-col flex-1">
                  <h3 className="text-lg font-bold text-white">{item.name}</h3>
                  <p className="text-xs text-[#C7BEB0] mt-1">{item.category}</p>
                  <p className="text-sm text-[#E2DBD0] leading-relaxed mt-3">
                    {item.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Local Heart Editorial Preview + Café XO Corner */}
      <section className="max-w-[1280px] mx-auto px-5 md:px-8 py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-7 bg-white border border-[#DFD9CD] rounded-2xl p-8 md:p-10 flex flex-col justify-between">
          <div>
            <p className="text-xs font-semibold tracking-wider uppercase text-[#1F5134]">
              About Nasken
            </p>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-[#17231C] mt-2">
              Local Heart, Premium Quality
            </h2>
            <p className="text-base text-[#425248] leading-relaxed mt-4 max-w-2xl">
              Nasken Coffee is a Malaysian coffee brand that originated in Kelantan.
              Inspired by modern café culture and Malaysian flavours, we welcome
              teenagers, adults, senior citizens, and families to connect, celebrate,
              and create memorable moments together.
            </p>
          </div>

          <div className="pt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => onNavigate('about')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#163828] hover:bg-[#1F4A35] text-white text-sm font-semibold transition-colors"
            >
              <span>Read Our Story</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('rush')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-[#C9C1B2] hover:border-[#163828] text-[#17231C] text-sm font-semibold transition-colors"
            >
              <Coffee className="w-4 h-4" aria-hidden="true" />
              <span>Try Nasken Rush</span>
            </button>
          </div>
        </div>

        <div className="lg:col-span-5 bg-[#EFE8D8] border border-[#DDD3BE] rounded-2xl p-8 md:p-10 flex flex-col justify-between">
          <div>
            <p className="text-xs font-semibold tracking-wider uppercase text-[#6E4427]">
              Café Corner
            </p>
            <h2 className="font-serif text-3xl font-bold text-[#17231C] mt-2">
              Nasken XO Café Challenge
            </h2>
            <p className="text-sm text-[#4A3B31] leading-relaxed mt-3">
              Take a little coffee break and challenge your friend over a cup of iced
              latte! Keep score across rounds right at your table.
            </p>
          </div>

          <div className="pt-8 flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={onOpenGame}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#3A2216] hover:bg-[#523222] text-white text-sm font-semibold transition-colors"
            >
              <Gamepad2 className="w-4 h-4" aria-hidden="true" />
              <span>Play XO Challenge</span>
            </button>
            <span className="text-xs font-medium text-[#6E4427]">2-Player Break Game</span>
          </div>
        </div>
      </section>

      {/* Latest News & Promotions Teaser */}
      <section className="max-w-[1280px] mx-auto px-5 md:px-8 pb-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-semibold tracking-wider uppercase text-[#1F5134]">
              Latest Updates
            </p>
            <h2 className="text-2xl md:text-3xl font-bold text-[#17231C] mt-1">
              News &amp; Promotions
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('news')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#163828] hover:text-[#1F5134] underline underline-offset-4"
          >
            <span>Explore all stories</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {latestNews.map((article) => (
            <article
              key={article.id}
              className="bg-white border border-[#DFD9CD] rounded-xl overflow-hidden flex flex-col justify-between"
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
                  <h3 className="text-base font-bold text-[#17231C] mt-2 leading-snug">
                    {article.title}
                  </h3>
                  <p className="text-sm text-[#4D5E53] mt-2 line-clamp-3">
                    {article.excerpt}
                  </p>
                </div>
              </div>
              <div className="px-5 pb-5">
                <button
                  type="button"
                  onClick={() => onSelectArticle(article.id)}
                  className="inline-flex items-center gap-2 text-xs font-semibold text-[#163828] hover:text-[#1F5134] border-b border-[#DFD9CD] pb-1"
                >
                  <span>Read More</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Quick Outlet CTA Bar */}
      <section className="max-w-[1280px] mx-auto px-5 md:px-8 pt-6">
        <div className="bg-[#163828] text-white rounded-2xl p-8 md:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h2 className="text-2xl font-bold text-white">
              Visit Your Nearest East Coast Outlet
            </h2>
            <p className="text-sm text-[#D6E1DA] mt-1.5 max-w-xl">
              From Kota Bharu and LTSIP Airport (Cawangan Ke-36) to Setiu, Jeli, Kuala
              Terengganu, and Kuantan — open daily for dine-in and Nasken Rush pickup.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('outlet')}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#F5B82E] hover:bg-[#F7C752] text-[#17231C] font-bold text-sm transition-colors whitespace-nowrap shrink-0"
          >
            <MapPin className="w-4 h-4" aria-hidden="true" />
            <span>Find an Outlet</span>
          </button>
        </div>
      </section>
    </div>
  );
}
