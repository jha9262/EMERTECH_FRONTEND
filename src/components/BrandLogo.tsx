import React from 'react';

interface BrandLogoProps {
  compact?: boolean;
}

export function BrandLogo({ compact = false }: BrandLogoProps) {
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
