import React from 'react';
import { DCN_PROCESS_CONTROLLER_PAGE } from '../../data/hardware-pages';
import { HardwareProductHero } from './HardwareProductHero';

interface DcnControllerHeroProps {
  onNavigate: (path: string) => void;
}

export function DcnControllerHero({ onNavigate }: DcnControllerHeroProps) {
  return (
    <HardwareProductHero
      product={DCN_PROCESS_CONTROLLER_PAGE}
      onNavigate={onNavigate}
    />
  );
}
