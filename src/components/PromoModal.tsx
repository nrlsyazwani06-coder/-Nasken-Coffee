import React, { useEffect } from 'react';
import { X } from 'lucide-react';

interface PromoModalProps {
  open: boolean;
  onClose: () => void;
}

export function PromoModal({ open, onClose }: PromoModalProps) {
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
      aria-label="Nasken Coffee App Promotion"
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-[2px] flex items-center justify-center p-4"
    >
      <div
        onClick={(event) => event.stopPropagation()}
        className="relative flex flex-col items-end max-w-[520px] w-full"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close promotion"
          className="mb-2.5 w-10 h-10 rounded-full bg-white hover:bg-[#F5B82E] text-[#17231C] border border-[#DFD9CD] shadow-lg flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B82E]"
        >
          <X className="w-5 h-5" aria-hidden="true" />
        </button>

        <img
          src="/assets/aistudio/aa7c4f7b-dc8b-4c36-b395-6709c60d82ea_7fad5538.jpeg"
          alt="Muat Turun Aplikasi Nasken Sekarang — Beli 1 Percuma 1 untuk pembelian pertama anda"
          className="w-full h-auto max-h-[calc(90vh-3.5rem)] object-contain rounded-2xl shadow-2xl border border-white/20 bg-[#2C0B04]"
        />
      </div>
    </div>
  );
}
