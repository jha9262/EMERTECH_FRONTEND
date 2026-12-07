import React from 'react';

interface BrandLogoProps {
  compact?: boolean;
  variant?: 'default' | 'navbar';
}

export function BrandLogo({ compact = false, variant = 'default' }: BrandLogoProps) {
  if (variant === 'navbar') {
    return (
      <div className="flex items-center justify-center h-[46px] px-4 sm:px-5 rounded-full bg-white shadow-[0_2px_12px_rgba(0,0,0,0.22)] ring-1 ring-white/25 group-hover:ring-[#FF6B00]/75 group-hover:shadow-[0_4px_18px_rgba(255,107,0,0.28)] transition-all duration-200 shrink-0">
        <img
          src="/assets/emertech-logo.png"
          alt="Emertech Electronics Systems"
          className="h-9 sm:h-[38px] w-auto object-contain shrink-0"
        />
      </div>
    );
  }

  return (
    <div className="flex items-center">
      <img
        src="/assets/emertech-logo.png"
        alt="Emertech Electronics Systems"
        className={`${compact ? 'h-8' : 'h-10 sm:h-12'} w-auto object-contain shrink-0`}
      />
    </div>
  );
}
