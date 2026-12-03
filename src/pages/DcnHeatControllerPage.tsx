import React from 'react';
import { DcnControllerHero } from '../components/hardware/DcnControllerHero';
import { HardwareDetailTemplate } from '../components/hardware/HardwareDetailTemplate';
import { DCN_PROCESS_CONTROLLER_PAGE } from '../data/hardware-pages';

interface DcnHeatControllerPageProps {
  onNavigate: (path: string) => void;
}

export function DcnHeatControllerPage({ onNavigate }: DcnHeatControllerPageProps) {
  return (
    <HardwareDetailTemplate
      product={DCN_PROCESS_CONTROLLER_PAGE}
      onNavigate={onNavigate}
      customHero={<DcnControllerHero onNavigate={onNavigate} />}
    />
  );
}
