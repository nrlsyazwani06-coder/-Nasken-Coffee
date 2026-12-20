import React, { useState } from 'react';
import { Plus, Search, Smartphone, Zap } from 'lucide-react';
import { MENU_ITEMS, MenuCategory, MenuItem } from '../data/naskenData';
import { filterMenuItems, formatRM, getMenuItemDisclaimer } from '../utils/menuLogic';
import { MenuVisualArtwork } from './NaskenVisuals';
import { Breadcrumb } from './Breadcrumb';
import { MenuAppNoticeModal } from './MenuAppNoticeModal';

interface MenuSectionProps {
  onAddToCart: (item: MenuItem) => void;
  initialRushOnly?: boolean;
  onNavigateHome: () => void;
  hasSeenAppNotice: boolean;
  onAppNoticeSeen: () => void;
}

const CATEGORIES: ('All' | MenuCategory)[] = [
  'All',
  'Coffee & Matcha',
  'Cake',
  'Pastry',
  'Food',
  '1L Bottle',
];

export function MenuSection({
  onAddToCart,
  initialRushOnly = false,
  onNavigateHome,
  hasSeenAppNotice,
  onAppNoticeSeen,
}: MenuSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<'All' | MenuCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [rushOnly, setRushOnly] = useState(initialRushOnly);
  const [appNoticeOpen, setAppNoticeOpen] = useState(!hasSeenAppNotice);

  const handleCloseAppNotice = () => {
    setAppNoticeOpen(false);
    if (!hasSeenAppNotice) {
      onAppNoticeSeen();
    }
  };

  const filteredItems = filterMenuItems(MENU_ITEMS, selectedCategory, searchQuery, rushOnly);

  return (
    <div>
      {/* Forest Green Header Banner */}
      <section className="bg-[#163828] text-white py-12">
        <div className="max-w-[1280px] mx-auto px-5 md:px-8">
          <Breadcrumb
            currentLabel="Menu"
            onNavigateHome={onNavigateHome}
            tone="dark"
            className="mb-5"
          />
          <p className="text-xs font-semibold tracking-wider uppercase text-[#F5B82E]">
            Nasken Coffee &amp; NCM Bakery
          </p>
          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white mt-2">
            Our Café Menu
          </h1>
        </div>
      </section>

      {/* Filter & Search Toolbar */}
      <section className="max-w-[1280px] mx-auto px-5 md:px-8 pt-8 pb-12 space-y-8">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          {/* Category Segmented Filter */}
          <div className="flex flex-wrap items-center gap-1.5 p-1 bg-[#EAE4D7] rounded-xl">
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#163828] text-white'
                      : 'text-[#314137] hover:text-[#163828]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div className="relative flex-1 sm:w-64">
              <Search
                className="w-4 h-4 text-[#5B6B61] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <label htmlFor="menu-search" className="sr-only">
                Search menu items
              </label>
              <input
                id="menu-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search coffee, pastries, wings..."
                className="w-full pl-9 pr-3 py-2 text-sm bg-white border border-[#D4CBB8] rounded-lg text-[#17231C] placeholder:text-[#728278] focus:outline-none focus:border-[#163828]"
              />
            </div>

            <button
              type="button"
              onClick={() => setRushOnly((prev) => !prev)}
              aria-pressed={rushOnly}
              className={`inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold border transition-colors whitespace-nowrap shrink-0 ${
                rushOnly
                  ? 'bg-[#F5B82E] border-[#E0A31A] text-[#17231C]'
                  : 'bg-white border-[#D4CBB8] text-[#314137] hover:border-[#163828]'
              }`}
            >
              <Zap className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Nasken Rush Ready</span>
            </button>
          </div>
        </div>

        {/* Result Count */}
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#5B6B61]">
          <span className="tabular-nums">
            Showing {filteredItems.length} of {MENU_ITEMS.length} menu items
          </span>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setAppNoticeOpen(true)}
              className="inline-flex items-center gap-1.5 font-semibold text-[#9A5B04] hover:underline"
            >
              <Smartphone className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>App-only notice</span>
            </button>
            {(selectedCategory !== 'All' || searchQuery || rushOnly) && (
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('All');
                  setSearchQuery('');
                  setRushOnly(false);
                }}
                className="font-semibold text-[#163828] hover:underline"
              >
                Reset menu filters
              </button>
            )}
          </div>
        </div>

        {/* Menu Grid */}
        {filteredItems.length === 0 ? (
          <div className="bg-white border border-[#DFD9CD] rounded-2xl p-12 text-center space-y-3">
            <p className="text-lg font-bold text-[#17231C]">No matching menu items found</p>
            <p className="text-sm text-[#5B6B61]">
              Try clearing your search or switching back to all menu categories.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('All');
                setSearchQuery('');
                setRushOnly(false);
              }}
              className="px-4 py-2 rounded-lg bg-[#163828] text-white text-xs font-semibold"
            >
              Show Full Menu
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item) => {
              const disclaimer = getMenuItemDisclaimer(item);
              return (
                <article
                  key={item.id}
                  className="bg-white border border-[#DFD9CD] rounded-xl overflow-hidden flex flex-col justify-between transition-transform duration-150 hover:-translate-y-0.5"
                >
                  <div>
                    <div className="aspect-[4/3] w-full overflow-hidden">
                      <MenuVisualArtwork
                        visual={item.visual}
                        imageUrl={item.imageUrl}
                        bakeryVisual={item.bakeryVisual}
                        title={item.name}
                      />
                    </div>
                    <div className="p-5">
                      <div className="flex items-center gap-2 text-xs text-[#5B6B61]">
                        <span>{item.category}</span>
                        {item.isRushExpress && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="font-medium text-[#163828]">Nasken Rush</span>
                          </>
                        )}
                      </div>
                      <div className="flex items-start justify-between gap-3 mt-1.5">
                        <h2 className="text-base font-bold text-[#17231C]">{item.name}</h2>
                        <div className="flex flex-col items-end shrink-0">
                          {item.category === 'Cake' && (
                            <span className="text-[11px] font-semibold lowercase tracking-wide text-[#9A4A06] leading-none mb-1">
                              per slice
                            </span>
                          )}
                          <span className="text-sm font-extrabold text-[#B45309] bg-[#FEF0C7] border border-[#F59E0B]/45 px-2.5 py-0.5 rounded-md tabular-nums">
                            {formatRM(item.price)}
                          </span>
                        </div>
                      </div>
                      <p className="text-xs font-medium text-[#6B5A48] mt-1">{item.tagline}</p>
                      <p className="text-sm text-[#4D5E53] leading-relaxed mt-2.5">
                        {item.description}
                      </p>
                      {disclaimer && (
                        <p className="mt-3 text-[11px] text-[#4A3B31] leading-relaxed border-l-2 border-[#B5691E] pl-2.5 py-1 bg-[#F4EFE4] rounded-r">
                          {disclaimer}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="px-5 pb-5">
                    <button
                      type="button"
                      onClick={() => onAddToCart(item)}
                      className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg bg-[#163828] hover:bg-[#1F4A35] text-white text-xs font-semibold transition-colors"
                    >
                      <Plus className="w-4 h-4" aria-hidden="true" />
                      <span>Add {item.name}</span>
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      <MenuAppNoticeModal open={appNoticeOpen} onClose={handleCloseAppNotice} />
    </div>
  );
}
