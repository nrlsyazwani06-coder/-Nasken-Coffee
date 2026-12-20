import React, { useEffect } from 'react';
import { AlertCircle, ArrowRight, ShoppingBag, X } from 'lucide-react';
import { MenuItem } from '../data/naskenData';
import { formatRM, getMenuItemDisclaimer } from '../utils/menuLogic';

interface AddToCartPromptModalProps {
  item: MenuItem | null;
  onProceed: () => void;
  onChooseOtherMenu: () => void;
}

export function AddToCartPromptModal({
  item,
  onProceed,
  onChooseOtherMenu,
}: AddToCartPromptModalProps) {
  useEffect(() => {
    if (!item) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onChooseOtherMenu();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [item, onChooseOtherMenu]);

  if (!item) return null;

  const disclaimer = getMenuItemDisclaimer(item);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="add-to-cart-modal-title"
      className="fixed inset-0 z-50 bg-black/55 flex items-center justify-center p-4"
    >
      <div className="bg-[#FAF8F4] border border-[#DFD9CD] rounded-2xl w-full max-w-md shadow-2xl overflow-hidden">
        <div className="px-5 py-4 bg-[#163828] text-white flex items-center justify-between">
          <div className="flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-[#F5B82E] shrink-0" aria-hidden="true" />
            <h2 id="add-to-cart-modal-title" className="text-sm font-bold tracking-wide">
              Confirm Drink Selection
            </h2>
          </div>
          <button
            type="button"
            onClick={onChooseOtherMenu}
            aria-label="Close confirmation dialog"
            className="p-1 rounded-lg hover:bg-white/10 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 space-y-4">
          <div className="bg-white border border-[#DFD9CD] rounded-xl p-4 flex items-start justify-between gap-3">
            <div className="min-w-0">
              <p className="text-xs font-medium text-[#5B6B61]">{item.category}</p>
              <p className="text-base font-bold text-[#17231C] mt-0.5">{item.name}</p>
              <p className="text-xs text-[#4D5E53] mt-1">
                Select Proceed to add this item to your order bag.
              </p>
            </div>
            <span className="text-sm font-extrabold text-[#B45309] bg-[#FEF0C7] border border-[#F59E0B]/45 px-2.5 py-0.5 rounded-md tabular-nums shrink-0">
              {formatRM(item.price)}
            </span>
          </div>

          {disclaimer && (
            <p className="text-xs text-[#4A3B31] leading-relaxed border-l-2 border-[#B5691E] pl-3 py-1.5 bg-[#F4EFE4] rounded-r">
              {disclaimer}
            </p>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            <button
              type="button"
              onClick={onChooseOtherMenu}
              className="w-full py-2.5 px-4 rounded-lg border border-[#C9C1B2] bg-white hover:bg-[#EFECE4] text-[#17231C] text-xs font-bold transition-colors"
            >
              Choose Other Menu
            </button>
            <button
              type="button"
              onClick={onProceed}
              className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg bg-[#163828] hover:bg-[#1F4A35] text-white text-xs font-bold transition-colors"
            >
              <ShoppingBag className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Proceed</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
