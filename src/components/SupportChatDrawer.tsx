import React, { useState } from 'react';
import { MessageCircle, X } from 'lucide-react';
import { NavSection } from './Navbar';

interface SupportChatDrawerProps {
  onNavigate: (section: NavSection) => void;
}

export function SupportChatDrawer({ onNavigate }: SupportChatDrawerProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-4 right-4 z-30">
      {open ? (
        <div
          role="dialog"
          aria-label="Nasken Coffee Help"
          className="bg-white border border-[#D4CBB8] rounded-2xl shadow-xl w-72 p-4 space-y-3"
        >
          <div className="flex items-center justify-between">
            <p className="text-sm font-bold text-[#163828]">Need Help?</p>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close help panel"
              className="p-1 rounded-md text-[#4D5E53] hover:bg-[#EFE8D8]"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <p className="text-xs text-[#4D5E53] leading-relaxed">
            Most Nasken Coffee outlets operate daily from 8.00 a.m – 11.00 p.m (LTSIP
            Airport from 6.30 a.m). All branches are Halal Certified.
          </p>
          <div className="flex flex-col gap-2">
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                onNavigate('outlet');
              }}
              className="w-full py-2 px-3 rounded-lg bg-[#163828] text-white text-xs font-semibold text-left"
            >
              Find Nearest Outlet
            </button>
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                onNavigate('contact');
              }}
              className="w-full py-2 px-3 rounded-lg border border-[#D4CBB8] text-[#17231C] text-xs font-semibold text-left hover:bg-[#F7F5F0]"
            >
              Send Catering / Career Inquiry
            </button>
          </div>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Need Help? Chat with us"
          className="inline-flex items-center gap-2.5 p-1.5 sm:pr-4 sm:pl-2 sm:py-1.5 rounded-full bg-white border border-[#D4CBB8] shadow-md hover:border-[#163828] transition-colors"
        >
          <span className="w-8 h-8 sm:w-7 sm:h-7 rounded-full bg-[#1DB954] text-white flex items-center justify-center">
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
          </span>
          <span className="hidden sm:inline text-xs font-medium text-[#17231C] whitespace-nowrap">
            Need Help? <strong className="font-bold">Chat with us</strong>
          </span>
        </button>
      )}
    </div>
  );
}
