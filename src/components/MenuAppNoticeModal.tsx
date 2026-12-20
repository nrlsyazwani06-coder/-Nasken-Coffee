import React, { useEffect } from 'react';
import { Award, Smartphone, TicketPercent, Truck, X } from 'lucide-react';

interface MenuAppNoticeModalProps {
  open: boolean;
  onClose: () => void;
}

const APP_ONLY_FEATURES = [
  {
    id: 'delivery',
    title: 'Delivery',
    description: 'Doorstep delivery orders cannot be placed on the website. Website orders are for self-pickup only.',
    Icon: Truck,
  },
  {
    id: 'voucher',
    title: 'Voucher Claim',
    description: 'Promo vouchers can only be claimed and redeemed inside the Nasken Coffee App.',
    Icon: TicketPercent,
  },
  {
    id: 'points',
    title: 'Points Collected',
    description: 'Loyalty points are only earned, collected, and tracked via your Nasken Coffee App account.',
    Icon: Award,
  },
] as const;

export function MenuAppNoticeModal({ open, onClose }: MenuAppNoticeModalProps) {
  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="menu-app-notice-title"
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-[2px] flex items-center justify-center p-4"
    >
      <div
        onClick={(event) => event.stopPropagation()}
        className="relative flex flex-col items-end max-w-[480px] w-full"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close app notice"
          className="mb-2.5 w-10 h-10 rounded-full bg-white hover:bg-[#F5B82E] text-[#17231C] border border-[#DFD9CD] shadow-lg flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B82E]"
        >
          <X className="w-5 h-5" aria-hidden="true" />
        </button>

        <div className="w-full rounded-2xl overflow-hidden shadow-2xl border border-[#DFD9CD] bg-[#FAF8F4]">
          <div className="bg-[#163828] px-6 py-5 text-white">
            <div className="flex items-center gap-2 text-[#F5B82E] text-[11px] font-bold uppercase tracking-wider">
              <Smartphone className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Important Reminder</span>
            </div>
            <h2
              id="menu-app-notice-title"
              className="text-xl font-extrabold tracking-tight text-white mt-1.5"
            >
              Some Features Require the Nasken App
            </h2>
            <p className="text-xs text-[#D3DDD6] mt-1.5 leading-relaxed">
              This website supports <span className="font-semibold text-white">self-pickup orders only</span>. The following options cannot be made or used on the website:
            </p>
          </div>

          <div className="p-6 space-y-5">
            <ul className="space-y-3">
              {APP_ONLY_FEATURES.map(({ id, title, description, Icon }) => (
                <li
                  key={id}
                  className="flex items-start gap-3 p-3 rounded-xl bg-white border border-[#E4DDD0]"
                >
                  <div className="w-9 h-9 rounded-lg bg-[#FEF0C7] text-[#9A5B04] flex items-center justify-center shrink-0">
                    <Icon className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-[#17231C]">{title}</p>
                    <p className="text-xs text-[#4D5E53] leading-relaxed mt-0.5">
                      {description}
                    </p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="space-y-2.5 pt-1">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#5B6B61] text-center">
                Download Nasken App for Full Features
              </p>
              <div className="grid grid-cols-2 gap-2.5">
                <a
                  href="https://apps.apple.com/my/search?term=Nasken%20Coffee"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Download Nasken Coffee on the App Store"
                  className="inline-flex items-center justify-center gap-2 px-3 py-2 rounded-lg bg-[#0C1D15] hover:bg-[#1A3B2B] text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B82E]"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M16.365 1.43c0 1.14-.493 2.27-1.177 3.08-.744.9-1.99 1.57-2.987 1.57-.12 0-.23-.02-.3-.03-.01-.06-.04-.22-.04-.39 0-1.15.572-2.27 1.206-2.98.804-.94 2.142-1.64 3.248-1.68.03.13.05.28.05.43zm4.565 15.71c-.03.07-.463 1.58-1.518 3.12-.945 1.34-1.94 2.71-3.43 2.71-1.517 0-1.9-.88-3.63-.88-1.698 0-2.302.91-3.67.91-1.377 0-2.332-1.26-3.428-2.8-1.287-1.82-2.323-4.63-2.323-7.28 0-4.28 2.797-6.55 5.552-6.55 1.448 0 2.675.95 3.6.95.865 0 2.222-1.01 3.902-1.01.613 0 2.886.06 4.374 2.19-.13.09-2.383 1.37-2.383 4.19 0 3.26 2.854 4.42 2.955 4.45z" />
                  </svg>
                  <span className="flex flex-col leading-tight text-left">
                    <span className="text-[9px] text-[#C4D0C8]">Download on the</span>
                    <span className="text-xs font-bold text-white">App Store</span>
                  </span>
                </a>

                <a
                  href="https://play.google.com/store/search?q=Nasken%20Coffee&c=apps"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Get Nasken Coffee on Google Play"
                  className="inline-flex items-center justify-center gap-2 px-3 py-2 rounded-lg bg-[#0C1D15] hover:bg-[#1A3B2B] text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B82E]"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
                    <path fill="#34A853" d="M3.6 2.4c-.4.4-.6 1-.6 1.8v15.6c0 .8.2 1.4.6 1.8l.1.1L12.5 13v-.2L3.7 2.3l-.1.1z" />
                    <path fill="#FBBC04" d="M15.4 15.9L12.5 13v-.2l2.9-2.9.1.1 3.5 2c1 .6 1 1.5 0 2.1l-3.5 1.8-.1 0z" />
                    <path fill="#EA4335" d="M15.5 15.9L12.5 12.9 3.6 21.6c.3.3.9.4 1.6 0l10.3-5.7z" />
                    <path fill="#4285F4" d="M15.5 8.1L5.2 2.4c-.7-.4-1.3-.3-1.6 0l8.9 8.7 3-3z" />
                  </svg>
                  <span className="flex flex-col leading-tight text-left">
                    <span className="text-[9px] text-[#C4D0C8] uppercase">Get it on</span>
                    <span className="text-xs font-bold text-white">Google Play</span>
                  </span>
                </a>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="w-full py-3 rounded-lg bg-[#F5B82E] hover:bg-[#F7C752] text-[#17231C] font-bold text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#163828]"
            >
              Got It, Browse Menu
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
