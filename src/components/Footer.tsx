import React from 'react';
import { HEADER_NAV_ITEMS, NavSection } from './Navbar';
import { NaskenLogoMark } from './NaskenVisuals';

interface FooterProps {
  onNavigate: (section: NavSection) => void;
  onOpenGame: () => void;
}

export function Footer({ onNavigate, onOpenGame }: FooterProps) {
  return (
    <footer className="bg-[#122D20] text-[#E6E0D4] border-t border-white/10 mt-16">
      <div className="max-w-[1280px] mx-auto px-5 md:px-8 py-12 grid grid-cols-1 md:grid-cols-3 gap-10">
        <div>
          <div className="flex items-center gap-3 mb-4">
            <NaskenLogoMark size={40} />
            <span className="text-base font-extrabold tracking-wider uppercase text-white">
              NASKEN COFFEE
            </span>
          </div>
          <p className="text-sm text-[#C4D0C8] leading-relaxed max-w-sm">
            A Malaysian coffee brand rooted in Kelantan, serving premium-quality coffee,
            NCM Bakery pastries, and authentic local cuisine across the East Coast.
          </p>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-white mb-4">Explore</h3>
          <ul className="grid grid-cols-2 gap-y-2.5 gap-x-6 text-sm">
            {HEADER_NAV_ITEMS.filter((item) => item.id !== 'news').map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => onNavigate(item.id)}
                  className="text-[#C4D0C8] hover:text-[#F5B82E] transition-colors text-left"
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-white mb-4">East Coast Hospitality</h3>
          <p className="text-sm text-[#C4D0C8] leading-relaxed">
            Daily Hours: 8.00 a.m – 11.00 p.m (Airport LTSIP from 6.30 a.m)
          </p>
          <p className="text-sm text-[#C4D0C8] mt-2">
            36+ Outlets across Kelantan, Terengganu &amp; Pahang
          </p>
          <p className="text-xs text-[#9BB0A3] mt-4">
            Halal Certified · Nasken Coffee · NCM Bakery · Nasken Rush
          </p>

          <div className="mt-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#F5B82E] mb-3">
              Download Nasken App
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href="https://apps.apple.com/my/search?term=Nasken%20Coffee"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Download Nasken Coffee on the App Store"
                className="inline-flex items-center gap-2.5 px-3.5 py-2 rounded-lg bg-[#0C1D15] hover:bg-[#1A3B2B] border border-white/20 text-white transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B82E]"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M16.365 1.43c0 1.14-.493 2.27-1.177 3.08-.744.9-1.99 1.57-2.987 1.57-.12 0-.23-.02-.3-.03-.01-.06-.04-.22-.04-.39 0-1.15.572-2.27 1.206-2.98.804-.94 2.142-1.64 3.248-1.68.03.13.05.28.05.43zm4.565 15.71c-.03.07-.463 1.58-1.518 3.12-.945 1.34-1.94 2.71-3.43 2.71-1.517 0-1.9-.88-3.63-.88-1.698 0-2.302.91-3.67.91-1.377 0-2.332-1.26-3.428-2.8-1.287-1.82-2.323-4.63-2.323-7.28 0-4.28 2.797-6.55 5.552-6.55 1.448 0 2.675.95 3.6.95.865 0 2.222-1.01 3.902-1.01.613 0 2.886.06 4.374 2.19-.13.09-2.383 1.37-2.383 4.19 0 3.26 2.854 4.42 2.955 4.45z" />
                </svg>
                <span className="flex flex-col leading-tight text-left">
                  <span className="text-[10px] text-[#C4D0C8]">Download on the</span>
                  <span className="text-xs font-bold text-white">App Store</span>
                </span>
              </a>

              <a
                href="https://play.google.com/store/search?q=Nasken%20Coffee&c=apps"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Get Nasken Coffee on Google Play"
                className="inline-flex items-center gap-2.5 px-3.5 py-2 rounded-lg bg-[#0C1D15] hover:bg-[#1A3B2B] border border-white/20 text-white transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B82E]"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
                  <path fill="#34A853" d="M3.6 2.4c-.4.4-.6 1-.6 1.8v15.6c0 .8.2 1.4.6 1.8l.1.1L12.5 13v-.2L3.7 2.3l-.1.1z" />
                  <path fill="#FBBC04" d="M15.4 15.9L12.5 13v-.2l2.9-2.9.1.1 3.5 2c1 .6 1 1.5 0 2.1l-3.5 1.8-.1 0z" />
                  <path fill="#EA4335" d="M15.5 15.9L12.5 12.9 3.6 21.6c.3.3.9.4 1.6 0l10.3-5.7z" />
                  <path fill="#4285F4" d="M15.5 8.1L5.2 2.4c-.7-.4-1.3-.3-1.6 0l8.9 8.7 3-3z" />
                </svg>
                <span className="flex flex-col leading-tight text-left">
                  <span className="text-[10px] text-[#C4D0C8] uppercase">Get it on</span>
                  <span className="text-xs font-bold text-white">Google Play</span>
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-[1280px] mx-auto px-5 md:px-8 pt-4 pb-16 sm:pb-14 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#9BB0A3]">
          <p>© {new Date().getFullYear()} Nasken Coffee. Local Heart, Premium Quality.</p>
          <p>Kota Bharu · Setiu · Jeli · Kuantan</p>
        </div>
      </div>
    </footer>
  );
}
