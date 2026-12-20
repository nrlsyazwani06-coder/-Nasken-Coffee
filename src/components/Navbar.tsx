import React, { useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { NaskenLogoMark } from './NaskenVisuals';

export type NavSection =
  | 'home'
  | 'about'
  | 'menu'
  | 'bakery'
  | 'outlet'
  | 'rush'
  | 'career'
  | 'news'
  | 'contact';

export const HEADER_NAV_ITEMS: { id: NavSection; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About Nasken' },
  { id: 'menu', label: 'Menu' },
  { id: 'bakery', label: 'NCM Bakery' },
  { id: 'outlet', label: 'Outlet' },
  { id: 'rush', label: 'Nasken Rush' },
  { id: 'career', label: 'Career' },
  { id: 'news', label: 'News & Promotion' },
  { id: 'contact', label: 'Contact Us' },
];

interface NavbarProps {
  activeSection: NavSection;
  onNavigate: (section: NavSection) => void;
  cartCount: number;
  onOpenCart: () => void;
}

export function Navbar({
  activeSection,
  onNavigate,
  cartCount,
  onOpenCart,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSelect = (section: NavSection) => {
    onNavigate(section);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#163828] text-white border-b border-white/10">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-5 md:px-8 h-16 flex items-center justify-between gap-3 lg:gap-6">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleSelect('home')}
          className="flex items-center gap-2.5 text-left whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B82E] rounded-md"
        >
          <NaskenLogoMark size={36} />
          <span className="text-sm md:text-base font-extrabold tracking-wider uppercase text-white">
            NASKEN COFFEE
          </span>
        </button>

        {/* Zone 2: Header Navigation Items */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-3 xl:gap-5 text-[13px] font-medium"
        >
          {HEADER_NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-1.5 whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B82E] rounded-sm ${
                  isActive
                    ? 'text-white font-semibold'
                    : 'text-white/80 hover:text-white'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute left-0 right-0 -bottom-0.5 h-[3px] bg-[#F5B82E] rounded-full"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Menu Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenCart}
            aria-label={cartCount > 0 ? `Open Order Bag (${cartCount} items)` : 'Open Order Bag'}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-bold text-[#17231C] bg-[#F5B82E] hover:bg-[#F7C752] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <ShoppingBag className="w-4 h-4" aria-hidden="true" />
            <span className="tabular-nums">
              {cartCount > 0 ? `Order Bag (${cartCount})` : 'Order Bag'}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden p-2 rounded-lg text-white hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B82E]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="lg:hidden bg-[#112D1F] border-t border-white/10 px-5 py-3 flex flex-col gap-1"
        >
          {HEADER_NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`text-left px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-[#1F4733] text-[#F5B82E] font-semibold'
                    : 'text-white/85 hover:bg-white/5 hover:text-white'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>
      )}
    </header>
  );
}
