import React, { useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  ChevronDown,
  ChevronUp,
  Phone,
  Search,
} from 'lucide-react';
import { MenuItem } from '../data/naskenData';
import {
  BAKERY_CATEGORIES,
  BakeryProduct,
  NCM_BAKERY_CONTACTS,
  NCM_BAKERY_PRODUCTS,
} from '../data/ncmBakeryData';
import {
  BakeryCategoryFilter,
  BakeryPurchaseOption,
  filterBakeryProducts,
  groupBakeryProductsByCategory,
  toBakeryCartItem,
} from '../utils/bakeryLogic';
import {
  BakeryHeroDisplayShowcase,
  BakeryProductVisual,
} from './NcmBakeryVisuals';
import { Breadcrumb } from './Breadcrumb';

interface NcmBakerySectionProps {
  onAddToCart: (item: MenuItem) => void;
  onNavigateHome: () => void;
}

function BakeryProductCard({
  product,
  onOrderOption,
}: {
  product: BakeryProduct;
  onOrderOption: (product: BakeryProduct, option: BakeryPurchaseOption) => void;
}) {
  const [detailsOpen, setDetailsOpen] = useState(true);
  const hasDetails = Boolean(
    product.ingredients ||
      product.texture ||
      product.density ||
      product.weightSize ||
      product.base ||
      product.taste
  );

  return (
    <article className="bg-[#FBF9F4] border border-[#DFD9CD] rounded-2xl overflow-hidden flex flex-col">
      <div className="aspect-[4/3] w-full overflow-hidden border-b border-[#E7E2D6]">
        <BakeryProductVisual variant={product.visualVariant} name={product.name} />
      </div>

      <div className="p-5 flex-1 flex flex-col space-y-4">
        <h3 className="text-lg font-bold text-[#17231C] leading-snug">
          {product.name}
        </h3>

        {/* Price / Order Options */}
        {product.tubPrice !== undefined ? (
          <div className="space-y-2.5">
            <button
              type="button"
              onClick={() => onOrderOption(product, 'Tub')}
              aria-label={`Add Tub of ${product.name} RM ${product.tubPrice}`}
              className="w-full px-3.5 py-2.5 rounded-lg bg-[#FEF0C7] hover:bg-[#FDE39E] border border-[#F59E0B]/50 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D97706]"
            >
              <span className="block text-[11px] font-semibold text-[#7C3A06]">
                Add Tub
              </span>
              <span className="block text-base font-extrabold text-[#C25300] tabular-nums">
                RM{product.tubPrice}
              </span>
            </button>
            {product.tubInfo && (
              <p className="text-xs text-[#4D5E53]">{product.tubInfo}</p>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-2.5">
            {product.slicePrice !== undefined && (
              <button
                type="button"
                onClick={() => onOrderOption(product, 'Slice')}
                aria-label={`Add Slice of ${product.name} RM ${product.slicePrice}`}
                className="px-3.5 py-2.5 rounded-lg bg-[#FEF0C7] hover:bg-[#FDE39E] border border-[#F59E0B]/50 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D97706]"
              >
                <span className="block text-[11px] font-semibold text-[#7C3A06]">
                  Add Slice
                </span>
                <span className="block text-base font-extrabold text-[#C25300] tabular-nums">
                  RM{product.slicePrice}
                </span>
              </button>
            )}
            {product.wholePrice !== undefined && (
              <button
                type="button"
                onClick={() => onOrderOption(product, 'Whole')}
                aria-label={`Add Whole ${product.name} RM ${product.wholePrice}`}
                className="px-3.5 py-2.5 rounded-lg bg-[#F7B52B] hover:bg-[#F9C449] border border-[#E59312] text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B45309]"
              >
                <span className="block text-[11px] font-semibold text-[#451F02]">
                  Add Whole
                </span>
                <span className="block text-base font-extrabold text-[#17231C] tabular-nums">
                  RM{product.wholePrice}
                </span>
              </button>
            )}
          </div>
        )}

        {product.description && (
          <p className="text-xs text-[#4D5E53] leading-relaxed">
            {product.description}
          </p>
        )}

        {product.allergyNote && (
          <p className="text-[11px] text-[#4A3B31] leading-relaxed border-l-2 border-[#B5691E] pl-2.5 py-0.5 bg-[#F4EFE4] rounded-r">
            {product.allergyNote}
          </p>
        )}

        {hasDetails && (
          <div className="pt-1 border-t border-[#EAE5D9] mt-auto">
            <button
              type="button"
              onClick={() => setDetailsOpen((prev) => !prev)}
              aria-expanded={detailsOpen}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#17231C] hover:text-[#163828] py-1"
            >
              {detailsOpen ? (
                <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
              ) : (
                <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
              )}
              <span>Ingredients &amp; cake details</span>
            </button>

            {detailsOpen && (
              <dl className="mt-2 space-y-2 text-[11px] leading-relaxed text-[#4D5E53]">
                {product.ingredients && (
                  <div>
                    <dt className="font-bold text-[#17231C]">Ingredients</dt>
                    <dd>{product.ingredients}</dd>
                  </div>
                )}
                {product.texture && (
                  <div>
                    <dt className="font-bold text-[#17231C]">Texture</dt>
                    <dd>{product.texture}</dd>
                  </div>
                )}
                {product.density && (
                  <div>
                    <dt className="font-bold text-[#17231C]">Density</dt>
                    <dd>{product.density}</dd>
                  </div>
                )}
                {product.weightSize && (
                  <div>
                    <dt className="font-bold text-[#17231C]">Weight / Size</dt>
                    <dd>{product.weightSize}</dd>
                  </div>
                )}
                {product.base && (
                  <div>
                    <dt className="font-bold text-[#17231C]">Base</dt>
                    <dd>{product.base}</dd>
                  </div>
                )}
                {product.taste && (
                  <div>
                    <dt className="font-bold text-[#17231C]">Taste</dt>
                    <dd>{product.taste}</dd>
                  </div>
                )}
              </dl>
            )}
          </div>
        )}
      </div>
    </article>
  );
}

export function NcmBakerySection({
  onAddToCart,
  onNavigateHome,
}: NcmBakerySectionProps) {
  const [selectedCategory, setSelectedCategory] =
    useState<BakeryCategoryFilter>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProducts = filterBakeryProducts(
    NCM_BAKERY_PRODUCTS,
    selectedCategory,
    searchQuery
  );
  const groupedSections = groupBakeryProductsByCategory(filteredProducts);

  const handleOrderOption = (
    product: BakeryProduct,
    option: BakeryPurchaseOption
  ) => {
    const cartItem = toBakeryCartItem(product, option);
    if (cartItem) {
      onAddToCart(cartItem);
    }
  };

  const scrollToCatalog = () => {
    document
      .getElementById('ncm-bakery-categories')
      ?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="bg-[#F5F2EB] -mb-16">
      {/* Hero Banner matching naskencoffee.com/ncm-bakery/ */}
      <section className="border-b border-[#DFD9CD]">
        <div className="max-w-[1280px] mx-auto px-5 md:px-8 pt-8">
          <Breadcrumb
            currentLabel="NCM Bakery"
            onNavigateHome={onNavigateHome}
            tone="light"
          />
        </div>
        <div className="max-w-[1280px] mx-auto px-5 md:px-8 py-10 md:py-14 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 space-y-5">
            <p className="text-[11px] font-bold tracking-[0.16em] uppercase text-[#4D5E53]">
              NCM BAKERY AT NASKEN COFFEE
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[54px] font-semibold tracking-tight leading-[1.04] text-[#17231C]">
              A cake for{' '}
              <em className="italic font-normal text-[#B5691E] block sm:inline">
                every occasion.
              </em>
            </h1>
            <p className="text-sm md:text-base text-[#4D5E53] leading-relaxed max-w-md">
              From burnt cheesecakes to layered mille crepes, enjoy a slice or share a
              whole cake.
            </p>
            <div className="pt-1">
              <button
                type="button"
                onClick={scrollToCatalog}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#143625] hover:bg-[#1E4D36] text-white text-xs font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#163828]"
              >
                <span>Explore the cakes</span>
                <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-7">
            <BakeryHeroDisplayShowcase />
          </div>
        </div>
      </section>

      {/* Find Your Favourite — Category Filter & Catalog */}
      <section
        id="ncm-bakery-categories"
        className="max-w-[1280px] mx-auto px-5 md:px-8 py-12 space-y-8"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#DFD9CD] pb-6">
          <div>
            <p className="text-[11px] font-bold tracking-[0.16em] uppercase text-[#5B6B61]">
              FIND YOUR FAVOURITE
            </p>
            <h2 className="font-serif text-3xl md:text-4xl font-semibold text-[#17231C] mt-1">
              Cakes &amp; cookies
            </h2>
          </div>

          <p className="text-xs text-[#4D5E53] leading-relaxed max-w-sm">
            Browse cakes by the slice or whole, and cookies by the tub. Confirm current
            prices, availability and any allergy concerns with{' '}
            <span className="underline underline-offset-2 font-medium text-[#17231C]">
              NCM Bakery
            </span>{' '}
            before ordering.
          </p>
        </div>

        {/* Category Toolbar & Search */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setSelectedCategory('All')}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold border transition-colors whitespace-nowrap shrink-0 ${
                selectedCategory === 'All'
                  ? 'bg-[#143625] border-[#143625] text-white'
                  : 'bg-[#ECE7DB] border-[#D9D2C2] text-[#28362D] hover:border-[#143625]'
              }`}
            >
              All Categories
            </button>

            {BAKERY_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-semibold border transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#143625] border-[#143625] text-white'
                      : 'bg-[#ECE7DB] border-[#D9D2C2] text-[#28362D] hover:border-[#143625]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-64">
            <Search
              className="w-4 h-4 text-[#5B6B61] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <label htmlFor="bakery-search" className="sr-only">
              Search NCM Bakery cakes and cookies
            </label>
            <input
              id="bakery-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search burnt cheese, biscoff..."
              className="w-full pl-9 pr-3 py-2 text-xs bg-white border border-[#D4CBB8] rounded-lg text-[#17231C] placeholder:text-[#728278] focus:outline-none focus:border-[#143625]"
            />
          </div>
        </div>

        {/* Grouped Product Sections */}
        {groupedSections.length === 0 ? (
          <div className="bg-white border border-[#DFD9CD] rounded-2xl p-10 text-center space-y-3">
            <p className="text-base font-bold text-[#17231C]">No bakery items found</p>
            <p className="text-xs text-[#5B6B61]">
              Try a different keyword or view all NCM Bakery categories.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('All');
                setSearchQuery('');
              }}
              className="px-4 py-2 rounded-lg bg-[#143625] text-white text-xs font-semibold"
            >
              Show All Cakes &amp; Cookies
            </button>
          </div>
        ) : (
          <div className="space-y-14">
            {groupedSections.map((group) => (
              <div key={group.category} className="space-y-5">
                <div className="flex items-center justify-between border-b border-[#DFD9CD] pb-3">
                  <h3 className="font-serif text-2xl md:text-3xl font-semibold text-[#17231C]">
                    {group.category}
                  </h3>

                  <button
                    type="button"
                    onClick={() => {
                      setSelectedCategory('All');
                      scrollToCatalog();
                    }}
                    className="inline-flex items-center gap-1 text-xs font-medium text-[#4D5E53] hover:text-[#143625] underline underline-offset-4"
                  >
                    <ArrowUp className="w-3 h-3" aria-hidden="true" />
                    <span>Back to categories</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {group.items.map((product) => (
                    <BakeryProductCard
                      key={product.id}
                      product={product}
                      onOrderOption={handleOrderOption}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Inquiries Contact Section matching final screenshot */}
      <section className="border-t border-[#DFD9CD] bg-[#EFECE4]">
        <div className="max-w-[1280px] mx-auto px-5 md:px-8 py-12 space-y-6">
          <div>
            <p className="text-[11px] font-bold tracking-[0.16em] uppercase text-[#4D5E53]">
              NCM BAKERY
            </p>
            <h2 className="font-serif text-3xl md:text-4xl font-semibold text-[#17231C] mt-1">
              For any inquiries, please contact
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl">
            {NCM_BAKERY_CONTACTS.map((person) => (
              <div
                key={person.name}
                className="bg-[#EAE6DC] border border-[#D8D2C4] rounded-xl p-5 space-y-1.5"
              >
                <p className="text-sm font-bold text-[#17231C]">{person.name}</p>
                <p className="text-xs text-[#4D5E53]">{person.role}</p>
                <a
                  href={person.telHref}
                  className="inline-flex items-center gap-1.5 pt-2 text-sm font-bold text-[#143625] hover:text-[#1E4D36] underline underline-offset-4 tabular-nums"
                >
                  <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{person.phone}</span>
                </a>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-[#143625] text-white py-3.5">
          <div className="max-w-[1280px] mx-auto px-5 md:px-8 text-xs font-semibold tracking-wide">
            NCM Bakery · Nasken Coffee
          </div>
        </div>
      </section>
    </div>
  );
}
