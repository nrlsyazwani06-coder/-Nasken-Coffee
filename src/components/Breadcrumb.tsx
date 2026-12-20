import React from 'react';

interface BreadcrumbProps {
  currentLabel: string;
  onNavigateHome: () => void;
  tone?: 'light' | 'dark';
  className?: string;
}

export function Breadcrumb({
  currentLabel,
  onNavigateHome,
  tone = 'dark',
  className = '',
}: BreadcrumbProps) {
  const isDark = tone === 'dark';

  return (
    <nav
      aria-label="Breadcrumb"
      className={`text-xs flex items-center gap-2 ${className}`}
    >
      <button
        type="button"
        onClick={onNavigateHome}
        className={`underline-offset-2 hover:underline transition-colors focus-visible:outline-none focus-visible:ring-2 rounded-sm ${
          isDark
            ? 'text-[#C6D5CC] hover:text-[#F5B82E] focus-visible:ring-[#F5B82E]'
            : 'text-[#5B6B61] hover:text-[#163828] focus-visible:ring-[#163828]'
        }`}
      >
        Home
      </button>
      <span
        aria-hidden="true"
        className={isDark ? 'text-[#C6D5CC]/70' : 'text-[#5B6B61]'}
      >
        /
      </span>
      <span
        aria-current="page"
        className={`font-medium ${isDark ? 'text-white' : 'text-[#17231C]'}`}
      >
        {currentLabel}
      </span>
    </nav>
  );
}
